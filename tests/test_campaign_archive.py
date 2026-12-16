import contextlib
import copy
import datetime
import hashlib
import io
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import admission
import history
from compilerbench import campaigns, charts, ranking, runner, site, versions


class ArchiveTests(unittest.TestCase):
    def setUp(self):
        self.original=runner.ROOT/"docs/data"
        self.raw=self.original/"c-native.json"
        self.archived=runner.read_json(history.DATA)
        if self.archived["fingerprints"]!=runner.protocol_fingerprints():
            self.skipTest("fixtures are intentionally pinned to a prior protocol")

    def local_archive(self,t):
        dest=Path(t)/"data"
        shutil.copytree(self.original,dest,ignore=shutil.ignore_patterns(".append.lock"))
        return dest/"campaigns/index.json"

    def test_new_registry_version_is_pending_without_rewriting_closest_pair(self):
        before=campaigns.load()
        key="clean-release-time"
        frozen=before[0]["snapshot"]["boards"][key]["panel"]
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            shutil.copytree(runner.ROOT/"versions",root/"versions")
            parent=root/"versions/gcc"
            template=runner.read_json(parent/"13.3.0+debian.16.json")
            template["version"]="13.2.0"
            template["build_contains"]=""
            template["source"]={"url":"https://gcc.gnu.org/gcc-13/","revision":"gcc-13.2.0"}
            runner.write_json(parent/"13.2.0.json",template)
            registry=versions.read_versions(root,admission.load_adapters())
            self.assertIn(("gcc","13.2.0"),registry)
            with patch.object(versions,"read_versions",return_value=registry):
                site.render_site(self.raw,root/"site",False,True)
            report=runner.read_json(root/"site/data/report.json")
            panel=report["version_charts"][key]["cohorts"][0]
            self.assertEqual(panel["series"],frozen["series"])
            self.assertEqual(panel["pairs"],frozen["pairs"])
            self.assertEqual(len(list(charts.connected_segments(panel["series"][0]["points"]))),1)
            self.assertIn({"adapter":"gcc","version":"13.2.0"},report["registered_pending"])
        self.assertEqual(campaigns.load(),before)

    def test_second_campaign_retains_two_selectable_histories_and_planned_gap(self):
        with tempfile.TemporaryDirectory() as t:
            source=Path(t)/"test-source-commits"
            source.mkdir()
            def git(*args):
                return subprocess.check_output(
                    ["git","-c","core.hooksPath=/dev/null","-c","user.name=CompilerBench tests",
                     "-c","user.email=tests@example.invalid",*args],cwd=source,stderr=subprocess.DEVNULL)
            def copy_files(paths):
                for rel in paths:
                    dest=source/rel
                    dest.parent.mkdir(parents=True,exist_ok=True)
                    shutil.copyfile(runner.ROOT/rel,dest)
            git("init","--quiet")
            copy_files(runner.SCRIPT_FILES)
            git("add",".")
            git("commit","--quiet","-m","Benchmark protocol only")
            missing_driver=git("rev-parse","HEAD").decode().strip()
            copy_files(history.CAMPAIGN_FILES)
            git("add",".")
            git("commit","--quiet","-m","Exact replay driver")
            source_pin=git("rev-parse","HEAD").decode().strip()
            index=self.local_archive(t)
            before=campaigns.load(index)
            synthetic=copy.deepcopy(self.archived)
            synthetic["started_utc"]=(datetime.datetime.fromisoformat(synthetic["started_utc"])+
                                       datetime.timedelta(seconds=1)).isoformat()
            slots=[*history.slots_for(synthetic),"13.2.0"]
            synthetic["version_slots"]=sorted(slots,key=versions.version_identity_key)
            synthetic["campaign_fingerprints"]=history.driver_fingerprints()
            synthetic["cohort"]=history.key_for(synthetic)
            verify=campaigns.verify_source_pin
            with self.assertRaisesRegex(ValueError,"source commit does not bind the evidence: history.py"):
                verify(synthetic,missing_driver,source)
            verify(synthetic,source_pin,source)
            tmp=Path(t)/"synthetic-test-only.json"
            history.write_once(tmp,synthetic)
            def verified_append(path):
                with patch.object(campaigns,"verify_source_pin",side_effect=lambda data,pin:verify(data,pin,source)):
                    return campaigns.append(path,source_pin,index)
            entry=verified_append(tmp)
            after=campaigns.load(index)
            with patch.object(history,"driver_fingerprints",return_value={"history.py":"0"*64}):
                archived_view=campaigns.load(index)
                self.assertTrue(archived_view[0]["verified_now"])
                self.assertFalse(archived_view[1]["verified_now"])
            self.assertEqual(after[0],before[0])
            self.assertEqual(len(after),2)
            self.assertEqual(after[1]["entry"],entry)
            with self.assertRaisesRegex(ValueError,"duplicate"):
                verified_append(tmp)
            conflict=copy.deepcopy(synthetic)
            conflict["runs"][0]["scenarios"]["clean-debug"]["measurement"]["wall_ns"]+=1
            conflict_path=Path(t)/"conflict.json"
            history.write_once(conflict_path,conflict)
            with self.assertRaisesRegex(ValueError,"duplicate"):
                verified_append(conflict_path)
            with patch.object(campaigns,"INDEX",index):
                site.render_site(self.raw,Path(t)/"site",False,True)
            report=runner.read_json(Path(t)/"site/data/report.json")
            key="clean-release-time"
            panels=report["version_charts"][key]["cohorts"]
            self.assertEqual([x["id"] for x in panels[:2]],[entry["cohort"],before[0]["entry"]["cohort"]])
            self.assertNotEqual(panels[0]["label"],panels[1]["label"])
            self.assertEqual(panels[1]["pairs"],before[0]["snapshot"]["boards"][key]["panel"]["pairs"])
            self.assertTrue(all(series["id"].startswith(p["id"]+":") for p in panels[:2] for series in p["series"]))
            new_points=panels[0]["series"][0]["points"]
            self.assertIsNone(next(point["value"] for point in new_points if point["version"]=="13.2.0"))
            self.assertFalse(any("12.4" in p["a"] and "13.3" in p["b"] for p in panels[0]["pairs"]))
            rendered=(Path(t)/"site/index.html").read_text()
            for panel in panels[:2]:
                self.assertIn(f'<option value="{panel["id"]}"',rendered)
                self.assertIn(f'data-chart-panel="{panel["id"]}"',rendered)
            self.assertEqual(len(campaigns.load(Path(t)/"site/data/campaigns/index.json")),2)
            index.unlink()
            with self.assertRaisesRegex(FileNotFoundError,"restore it"):
                verified_append(tmp)
            self.assertFalse(index.exists())
        self.assertEqual(len(campaigns.load()),1)

    def test_older_oracle_protocol_is_labeled_and_never_run_by_current_renderer(self):
        alternate=dict(runner.protocol_fingerprints())
        alternate["catalog.json"]="a"*64
        with tempfile.TemporaryDirectory() as t,patch.object(runner,"protocol_fingerprints",return_value=alternate), \
                patch.object(charts,"freeze_campaign",side_effect=AssertionError("used the wrong oracle")), \
                patch.object(ranking,"board_results",side_effect=AssertionError("used the wrong original oracle")):
            site.render_site(self.raw,Path(t),False,True)
            report=runner.read_json(Path(t)/"data/report.json")
            self.assertFalse(report["original_pilot_verified_now"])
            self.assertFalse(report["version_campaigns"][0]["verified_now"])
            self.assertEqual(report["version_campaigns"][0]["source_commit"],
                             "18036dbbb335e350994aac82b86379325cdccc19")
            html=(Path(t)/"index.html").read_text()
            self.assertIn("archived protocol",html)
            self.assertIn("current reader verifies hashes, not the old oracle",html)

    def test_bit_level_tampering_is_refused_even_if_json_is_unchanged(self):
        with tempfile.TemporaryDirectory() as t:
            index=self.local_archive(t)
            raw=campaigns.directory(index)/"gcc-versions.json"
            raw.write_bytes(raw.read_bytes()+b"\n")
            with self.assertRaisesRegex(ValueError,"SHA-256 mismatch"):
                campaigns.load(index)

    def test_frozen_original_matches_the_existing_public_raw_bytes(self):
        a=campaigns.load_original()
        self.assertTrue(a["verified_now"])
        self.assertEqual(a["entry"]["raw_sha256"],hashlib.sha256(self.raw.read_bytes()).hexdigest())
        self.assertEqual(a["snapshot"]["report"]["checks"]["passed"],240)

    def test_capture_requires_unused_explicit_output_before_running_work(self):
        with contextlib.redirect_stderr(io.StringIO()),self.assertRaises(SystemExit) as err:
            history.main(["run","--tool","unused"])
        self.assertEqual(err.exception.code,2)
        with tempfile.TemporaryDirectory() as t:
            p=Path(t)/"protected.json"
            p.write_bytes(b"unchanged")
            with self.assertRaises(FileExistsError):
                history.capture(["never=used"],2,None,p)
            with self.assertRaises(FileExistsError):
                history.write_once(p,b"another run")
            self.assertEqual(p.read_bytes(),b"unchanged")

if __name__=="__main__":
    unittest.main()

