import copy
import json
from pathlib import Path
import unittest

import admission
import contribute
import history
from compilerbench import charts, ranking, runner, stage, versions


class VersionTests(unittest.TestCase):
    def setUp(self):
        self.adapters = admission.load_adapters()
        self.registry = versions.read_versions(runner.ROOT, self.adapters)

    def test_semver_comparison_and_identity(self):
        seq = ["1.2.0", "1.2.0-rc.10", "1.2.0-beta", "1.2.0-rc.2", "1.10.0"]
        self.assertEqual(sorted(seq,key=versions.version_identity_key),
                         ["1.2.0-beta","1.2.0-rc.2","1.2.0-rc.10","1.2.0","1.10.0"])
        self.assertEqual(versions.version_key("1.0.0+deb.1"),versions.version_key("1.0.0+deb.2"))
        self.assertNotEqual(versions.version_identity_key("1.0.0+deb.1"),versions.version_identity_key("1.0.0+deb.2"))
        for bad in ["v1.2.3","1.02.3","1.2","1.2.3-rc.01","2026-12-16","../../evil"]:
            with self.assertRaises(ValueError):
                versions.version_key(bad)

    def test_probe_distinguishes_release_and_package_build(self):
        row=self.registry[("gcc","13.3.0+debian.16")]
        self.assertTrue(versions.matches(row,"gcc-13 (Debian 13.3.0-16) 13.3.0"))
        self.assertFalse(versions.matches(row,"gcc-13 (Ubuntu 13.3.0-6ubuntu2) 13.3.0"))
        self.assertFalse(versions.matches(row,"gcc-14 (Debian 14.2.0-19) 14.2.0"))
        self.assertEqual(versions.observed_version("Python 3.14.0rc2"),"3.14.0-rc.2")

    def test_native_version_pr_only_selects_its_case_matrix(self):
        tasks=contribute.select(self.adapters,self.registry,changed=["versions/gcc/12.4.0+debian.5.json"])
        self.assertEqual([(t["adapter"],t["version"]) for t in tasks],[("gcc","12.4.0+debian.5")])
        self.assertEqual(len(contribute.select(self.adapters,self.registry,specific="gcc",version="all")),3)
        self.assertFalse(contribute.select(self.adapters,self.registry,changed=["README.md"]))

    def test_manifest_rejects_unknown_package_or_arbitrary_executable(self):
        base=copy.deepcopy(self.registry[("gcc","13.3.0+debian.16")])
        for illegal in ["../gcc","bash","gcc -march=native"]:
            base["tool"]=illegal
            with self.assertRaises(ValueError):
                versions.validate_version(base,base["version"],self.adapters["gcc"])
        self.assertEqual(len(stage.load(self.registry)),3)

    def test_unavailable_runtime_never_becomes_a_case_pass(self):
        node={"version":"9.9.9","lane":"portable-semantics-v1"}
        d=contribute.unavailable(self.adapters["node"],node,"not installed")
        self.assertFalse(d["eligible_for_preview"])
        self.assertEqual(d["counts"]["pass"],0)
        self.assertEqual(d["cases"]["portable.mix"]["status"],"unsupported")
        self.assertEqual(d["cases"]["future.cross-lang"]["status"],"not-implemented")
        self.assertEqual(sum(d["counts"].values()),65)

    def test_workflow_preserves_head_rounds_validation(self):
        source=(runner.ROOT/".github/workflows/admission.yml").read_text()
        self.assertIn('case "$ROUNDS" in',source)
        self.assertIn("2|10)",source)
        self.assertIn('persist-credentials: false',source)
        self.assertIn("contents: read",source)
        self.assertNotIn("pull_request_target",source)
        self.assertNotIn("self-hosted",source)

    def test_sidra_portable_aot_manifest_lock_and_matrix(self):
        self.assertIn("sidra",self.adapters)
        self.assertEqual(self.adapters["sidra"]["pipeline"],"portable-aot-v1")
        row=self.registry[("sidra","0.10.0")]
        self.assertTrue(versions.matches(row,"sidra 0.10.0"))
        self.assertFalse(versions.matches(row,"sidra 0.9.0"))
        sidra_locks=stage.load_sidra(self.registry)
        self.assertIn("0.10.0",sidra_locks)
        tasks=contribute.select(self.adapters,self.registry,changed=["versions/sidra/0.10.0.json"])
        self.assertEqual([(t["adapter"],t["version"]) for t in tasks],[("sidra","0.10.0")])
        lock_tasks=contribute.select(self.adapters,self.registry,changed=["toolchains/sidra.json"])
        self.assertEqual([(t["adapter"],t["version"]) for t in lock_tasks],[("sidra","0.10.0")])
        unavail=contribute.unavailable(self.adapters["sidra"],row,"not installed")
        self.assertFalse(unavail["eligible_for_preview"])
        self.assertEqual(unavail["cases"]["portable.mix"]["status"],"unsupported")
        self.assertEqual(unavail["cases"]["clean-release"]["status"],"unsupported")
        self.assertEqual(unavail["cases"]["future.jit-duration"]["status"],"unsupported")
        self.assertEqual(sum(unavail["counts"].values()),len(admission.case_registry()))


class TrendTests(unittest.TestCase):
    def load(self):
        data=runner.read_json(history.DATA)
        if data["fingerprints"]!=runner.protocol_fingerprints():
            self.skipTest("test data pins prior source protocol")
        return data

    def test_campaign_all_versions_and_observations(self):
        data=self.load()
        self.assertEqual(history.validate(data),{"ok":432})
        self.assertEqual(len({tuple(x) for x in data["order"]}),6)
        self.assertEqual(len({val["tool"]["components_sha256"]["cc1"] for val in data["entries"].values()}),3)

    def test_guard_for_mixed_optimization_even_with_valid_identity(self):
        data=self.load()
        e=data["entries"]["13.3.0+debian.16"]["tool"]
        e["compile_flags"]["release"].append("-funroll-loops")
        data["cohort"]=history.key_for(data)
        with self.assertRaisesRegex(ValueError,"identical flags"):
            history.validate(data)

    def test_single_point_gap_and_parallel_builds(self):
        a={"version":"1.1.0","value":1.75,"comparison":"one"}
        b={"version":"1.2.0","value":1.55,"comparison":"one"}
        c={"version":"1.3.0","value":1.4,"comparison":"one"}
        self.assertEqual(list(charts.connected_segments([a,b,c])),[[a,b,c]])
        self.assertEqual(list(charts.connected_segments([a,dict(b,value=None),c])),[])
        self.assertEqual(list(charts.connected_segments([a])),[])
        self.assertEqual(list(charts.connected_segments([a,dict(b,comparison="another")])),[])
        self.assertEqual(list(charts.connected_segments([b,dict(b,version="1.2.0+other.build")])),[])

    def test_real_series_gap_preserves_neighbor_points(self):
        data=self.load()
        candidate=next(s for s in data["runs"] if s["entry"]=="13.3.0+debian.16")
        row=candidate["scenarios"]["run-mix"]
        row.update(status="timeout",measurement=None,exit=None,signal=None,stdout="",stderr="")
        baseline=runner.read_json(runner.ROOT/"docs/data/c-native.json")
        report=ranking.board_results(baseline,admission.catalog())
        computed=charts.prepare(report,baseline,data)
        pcb=computed["integer-throughput"]["cohorts"][0]
        points=pcb["series"][0]["points"]
        self.assertIsNotNone(points[0]["value"])
        self.assertIsNone(points[1]["value"])
        self.assertIsNotNone(points[2]["value"])
        self.assertEqual(list(charts.connected_segments(points)),[])
        markup=charts.render_panel(pcb,"M steps/s","higher")
        self.assertEqual(markup.count("class=\"chart-point\""),2)
        self.assertNotIn("<polyline",markup)

if __name__=="__main__":
    unittest.main()

