import copy
from pathlib import Path
import tempfile
import unittest

import admission
from compilerbench import ranking, runner, site
from workloads import project


class EvidenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = runner.read_json(runner.ROOT / "docs" / "data" / "c-native.json")
        cls.catalog = admission.catalog()

    def current_capture(self):
        if self.raw["fingerprints"] != runner.protocol_fingerprints():
            self.skipTest("historical proof is validated against its tagged protocol")
        return copy.deepcopy(self.raw)

    def test_capture_replays_all_observations(self):
        data = self.current_capture()
        info = ranking.verify_data(data)
        self.assertEqual(info, {"observations": 240, "passed": 240, "failures": 0})

    def test_corrupt_checker_output_cannot_pass(self):
        data = self.current_capture()
        data["runs"][0]["scenarios"]["run-mix"]["stdout"] = "00000000\n"
        with self.assertRaisesRegex(ValueError, "output disagrees"):
            ranking.verify_data(data)

    def test_stale_incremental_executable_cannot_pass(self):
        data = self.current_capture()
        s = data["runs"][0]["scenarios"]
        s["inc-private"]["artifact_sha256"] = s["clean-release"]["artifact_sha256"]
        with self.assertRaisesRegex(ValueError, "stale executable"):
            ranking.verify_data(data)

    def test_missing_conditions_are_not_scored(self):
        data = self.current_capture()
        del data["runs"][0]["scenarios"]["clean-debug"]
        with self.assertRaisesRegex(ValueError, "missing or unknown"):
            ranking.verify_data(data)

    def test_green_summary_cannot_turn_bad_or_zero_into_a_rank(self):
        data = self.current_capture()
        s = data["runs"][0]["scenarios"]["startup"]
        s.update(status="command_failed", exit=1)
        s["measurement"]["user_ns"] = 0
        output = ranking.board_results(data, self.catalog)
        b = next(b for b in output["boards"] if b["id"] == "command-startup")
        self.assertIsNone(b["leader"])
        self.assertEqual(b["status"], "no-comparison")
        self.assertIsNone(next(row for row in b["rows"] if not row["eligible"])["median"])
        s["measurement"]["wall_ns"] = 0
        with self.assertRaisesRegex(ValueError, "invalid measurements"):
            ranking.board_results(data, self.catalog)

    def test_timeout_is_not_fast(self):
        data = self.current_capture()
        row = data["runs"][0]["scenarios"]["run-mix"]
        row.update(status="timeout", measurement=None, exit=None, signal=None, stdout="", stderr="")
        output = ranking.board_results(data, self.catalog)
        b = next(b for b in output["boards"] if b["id"] == "integer-throughput")
        self.assertEqual(b["status"], "no-comparison")
        self.assertIsNone(b["leader"])

    def test_negative_control_disqualifies_wrong_compiler(self):
        data = self.current_capture()
        row = data["runs"][0]["scenarios"]["diagnostics"]
        row["status"] = "incorrect"
        row["tests"]["type"].update(status="ok", exit=0, stdout="", stderr="")
        report = ranking.board_results(data, self.catalog)
        b = next(b for b in report["boards"] if b["id"] == "clean-release-time")
        self.assertIsNone(b["leader"])

    def test_valid_raw_but_wrong_source_version_rejected(self):
        data = self.current_capture()
        data["fingerprints"]["workloads/bench.c"] = "a" * 64
        with self.assertRaisesRegex(ValueError, "captur.*protocol"):
            ranking.verify_data(data)

    def test_timeout_and_unsupported_are_visible_in_admission(self):
        data = self.current_capture()
        owner = data["runs"][0]["entry"]
        row = data["runs"][0]["scenarios"]["run-parse"]
        row.update(status="timeout", measurement=None, exit=None, signal=None, stdout="", stderr="")
        report = admission.full_coverage(admission.load_adapters()[owner], raw=data)
        self.assertEqual(report["case_count"], len(admission.case_registry()))
        self.assertEqual(report["cases"]["run-parse"]["status"], "timeout")
        self.assertEqual(report["cases"]["future.jit-duration"]["status"], "unsupported")
        self.assertFalse(report["eligible_for_preview"])

    def test_static_site_has_all_boards_without_running_javascript(self):
        data = self.current_capture()
        report = ranking.board_results(data, self.catalog)
        report["raw_sha256"] = "0" * 64
        page = site.build_index(report)
        self.assertEqual(page.count("<article "), len(self.catalog["boards"]))
        self.assertIn('href="data/c-native.json"', page)
        self.assertIn('id="mlf-frozen"', page)
        self.assertIn("Not yet measured", page)


class ProtocolTests(unittest.TestCase):
    def test_pair_evidence_requires_meaningful_signal(self):
        p = ranking.pair_evidence("a", "b", [100] * 10, [120] * 10, "steady", "lower")
        self.assertEqual(p["status"], "a-leads")
        p = ranking.pair_evidence("a", "b", [100] * 10, [101] * 10, "equiv", "lower")
        self.assertEqual(p["status"], "practically-equivalent")
        p = ranking.pair_evidence("a", "b", [81, 121] * 5, [100] * 10, "noise", "lower")
        self.assertEqual(p["status"], "inconclusive")
        p = ranking.pair_evidence("a", "b", [20] * 2, [200] * 2, "few", "lower")
        self.assertEqual(p["status"], "insufficient")

    def test_no_cross_lane_cache_attribution(self):
        source = (runner.ROOT / "docs" / "PROTOCOL.md").read_text()
        self.assertIn("same\ncompiler flags and archive members/layout", source)
        data = runner.read_json(runner.ROOT / "docs" / "data" / "c-native.json")
        if data["fingerprints"] == runner.protocol_fingerprints():
            data["entries"]["clang"]["components_sha256"]["ld.bfd"] = "0" * 64
            with self.assertRaisesRegex(ValueError, "different ld.bfd"):
                ranking.verify_data(data)

    def test_sources_pinned_and_edits_observable(self):
        base = project.project_sources()
        private = project.project_sources("private")
        interface = project.project_sources("interface")
        self.assertEqual(sum(p.endswith(".c") for p in base), 64)
        self.assertEqual([k for k in base if base[k] != private[k]], ["leaf_00.c"])
        self.assertEqual([k for k in base if base[k] != interface[k]], ["api.h"])
        answers = [project.project_answer(123, name) for name in ("base", "private", "interface")]
        self.assertEqual(len(set(answers)), 3)

    def test_matrix_selects_single_adapter_or_every_affected_adapter(self):
        adapters = admission.load_adapters()
        self.assertEqual(admission.selected(adapters, changed=["adapters/node.json"]), ["node"])
        self.assertEqual(admission.selected(adapters, changed=["workloads/bench.c"]), sorted(adapters))
        self.assertEqual(admission.selected(adapters, changed=["adapters/no-longer-present.json"]), sorted(adapters))
        self.assertEqual(admission.selected(adapters, specific="gcc"), ["gcc"])
        self.assertEqual(admission.selected(adapters, changed=["README.md"]), [])
        self.assertEqual(admission.selected(adapters), sorted(adapters))

    def test_registry_accounts_for_every_board(self):
        index = admission.case_registry()
        self.assertEqual({b for board_ids in index.values() for b in board_ids},
                         {b["id"] for b in admission.catalog()["boards"]})
        self.assertIn("diagnostics.syntax", index)
        self.assertIn("diagnostics.type", index)
        cov = admission.full_coverage({"id": "future-lang", "label": "Future", "pipeline": None})
        self.assertEqual(cov["counts"]["not-implemented"], len(index))
        self.assertFalse(cov["eligible_for_preview"])

    def test_json_cannot_accept_nan_or_duplicate_keys(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "bad.json"
            for text in ('{"x":NaN}', '{"x":1,"x":2}'):
                p.write_text(text)
                with self.assertRaises(ValueError):
                    runner.read_json(p)

if __name__ == "__main__":
    unittest.main()

