from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import preview_compare
from compilerbench import campaigns, publication, runner


class TimelineEvidenceTests(unittest.TestCase):
    def setUp(self):
        self.report=runner.read_json(runner.ROOT/"docs/data/report.json")
        self.archive=campaigns.load()
        self.receipts=publication.load()

    def test_actual_publication_dates_and_separate_compiler_cohorts(self):
        boards=publication.official(self.report,self.archive,self.receipts)
        self.assertEqual(len(boards),18)
        cold=next(b for b in boards if b["id"]=="clean-release-time")
        self.assertEqual(len(cold["groups"]),2)
        g=sorted(cold["groups"],key=lambda x:x["events"][0]["date"])
        self.assertEqual([a["events"][0]["date"] for a in g],
                         ["2026-12-16T07:17:05Z","2026-12-16T07:48:06Z"])
        self.assertEqual([len(a["observations"]) for a in g],[2,3])
        self.assertEqual(len({a["id"] for a in g}),2)
        for group in g:
            event=group["events"][0]
            self.assertIn("/actions/runs/",event["proof"])
            self.assertNotEqual(event["date"],event["measured_at"])
            self.assertTrue(all(o["event"]==event["key"] for o in group["observations"]))

    def test_missing_receipt_stays_unknown(self):
        boards=publication.official(self.report,self.archive,{})
        cold=next(b for b in boards if b["id"]=="clean-release-time")
        self.assertTrue(all(g["events"][0]["date"] is None for g in cold["groups"]))
        self.assertIn("Unknown publication date",publication.markup({"official":boards,"preview":[],"preview_stale":False,"default":cold["id"]}))

    def test_bad_receipt_refused_before_display(self):
        old=next(iter(self.receipts.values()))
        for replacement in [{"raw_file":"../c-native.json"},{"commit":"main"},{"published_at":"2026-12-16"}]:
            with TemporaryDirectory() as t:
                path=Path(t)/"bad.json"
                runner.write_json(path,{"schema":1,"axis":"first-verified-pages-success",
                                        "publications":[dict(old,**replacement)]})
                with self.assertRaisesRegex(ValueError,"receipt"):
                    publication.load(path)

    def test_old_preview_does_not_block_historical_publication_display(self):
        data=runner.read_json(preview_compare.DATA)
        data["fingerprints"]["workloads/portable.mjs"]="0"*64
        result=publication.prepare(self.report,self.archive,self.receipts,data)
        self.assertTrue(result["preview_stale"])
        self.assertEqual(result["preview"],[])
        self.assertEqual(len(result["official"]),18)
        self.assertIn("older fixture",publication.markup(result))

    def test_actual_preview_evidence_is_never_an_official_cohort(self):
        data=preview_compare.qualify(runner.read_json(preview_compare.DATA))
        result=publication.prepare(self.report,self.archive,self.receipts,data)
        preview=result["preview"][0]["groups"]
        self.assertEqual(len(preview),1)
        self.assertEqual({s["language"] for s in preview[0]["series"]},{"C","JavaScript"})
        self.assertEqual(len(preview[0]["events"]),3)
        self.assertEqual(sum(o["n"] for o in preview[0]["observations"]),32)
        self.assertTrue(all(e["proof"] is None for e in preview[0]["events"]))
        self.assertTrue(all(g["id"]!="local-preview" for b in result["official"] for g in b["groups"]))

if __name__=="__main__":
    unittest.main()

