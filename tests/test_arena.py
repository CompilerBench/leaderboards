import copy
from functools import lru_cache
from html import escape
import importlib.util
from itertools import combinations
import json
import math
import re
from pathlib import Path
import tempfile
import unittest
from unittest import mock

from engine import bench, ci, code, look, oracle, page, place, report, review, roster, score, share, numbers, snippets

spec = importlib.util.spec_from_file_location("pretend", Path(__file__).with_name("pretend.py"))
pretend = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pretend)

MEASURED = roster.published() if numbers.FILE.exists() else pretend.measured()
GO = bench.HOME / "go"


def card(folder=GO, skin=None, **change):
    """Go's card with something changed, checked."""
    data = json.loads((GO / "fighter.json").read_text())
    if skin:
        data["skins"]["gc"] |= skin
    return bench.check("go", {**data, **change}, folder)


class ScoreTests(unittest.TestCase):
    def test_points_are_split_in_proportion(self):
        for mine, theirs, points in ((1, 1, 50), (1, 2, 200 / 3), (2, 1, 100 / 3), (1, 8, 800 / 9), (300, 100, 25)):
            self.assertAlmostEqual(score.points(math.log(mine), math.log(theirs)), points)
        self.assertEqual([score.points(None, 1), score.points(1, None)], [50, 50])
        self.assertAlmostEqual(score.load([2, 8]), math.log(4))

    def test_five_times_faster_beats_a_slightly_slower_build(self):
        result = score.match([math.log(1.1), 0, 0, 0, 0, 0], [0, 0, 0, math.log(5), 0, 0])
        self.assertEqual(result["winner"], 0)
        self.assertGreater(result["score"], 54)

    def test_a_score_that_shows_as_even_is_a_draw(self):
        self.assertIsNone(score.match([0] * 6, [.05] + [0] * 5)["winner"])
        self.assertEqual(score.match([0] * 6, [.2] + [0] * 5)["winner"], 0)
        self.assertLess(score.match([0] * 6, [50] + [0] * 5)["score"], 59)  # one round is worth a sixth, whatever happens in it

    def test_only_the_same_number_is_a_dead_heat(self):
        self.assertEqual([score.verdict(.2, .2001), score.verdict(.2001, .2), score.verdict(.2, .2)], ["a", "b", "="])
        self.assertEqual([score.verdict(None, .2), score.verdict(.2, None), score.verdict(None, None)], ["="] * 3)

    def test_the_results_page_is_only_sure_of_a_clear_gap_over_enough_runs(self):
        near, far = [i % 3 / 100 for i in range(10)], [.2 + i % 3 / 100 for i in range(10)]
        self.assertTrue(score.sure(near, far))
        self.assertFalse(score.sure(far, near))
        self.assertFalse(score.sure(near, [v + .005 for v in near]))
        self.assertFalse(score.sure(near[:7], far[:7]))
        self.assertFalse(score.sure([0] * 10, [-.3, .3] * 5))

    def test_the_interval_really_is_95_percent(self):
        for n in range(8, 31):
            low, _ = score.interval(range(n))
            outside = 2 * sum(math.comb(n, k) for k in range(low + 1)) / 2**n
            self.assertLessEqual(outside, .05, n)

    def test_a_language_does_not_count_twice_because_it_has_two_skins(self):
        loads = {"c-a": [.5] * 6, "c-b": [.4] * 6, "x-x": [0] * 6, "y-y": [1] * 6}
        rows, scores = score.ladder(loads, {k: k[0] for k in loads})
        self.assertEqual([(r["id"], r["skin"]) for r in rows], [("x", "x-x"), ("c", "c-b"), ("y", "y-y")])
        against_c = (score.points(0, .5) + score.points(0, .4)) / 2
        self.assertAlmostEqual(scores["x-x"], (against_c + score.points(0, 1)) / 2, places=1)

    def test_a_bad_number_counts_for_more_and_a_usual_one_does_not(self):
        usual = [None, 36_000, None, None, None, None]
        row = lambda seconds: [0, math.log(seconds * 1000), 0, 0, 0, 0]
        weight = lambda a, b: score.weights(row(a), row(b), usual)[1]
        self.assertAlmostEqual(weight(2, 7), 1, delta=.03)
        self.assertAlmostEqual(weight(36, 1), math.sqrt(2))
        self.assertAlmostEqual(weight(1, 360), 10, delta=.1)
        self.assertEqual(weight(5, 90), weight(90, 5))
        steps = [weight(1, n) for n in range(1, 200)]
        self.assertLess(max(b - a for a, b in zip(steps, steps[1:])), 1 / 36 + 1e-9)  # no edge anywhere
        # The same ratio, so the same split. Only the wait is longer.
        self.assertLess(score.match(row(90), row(25), usual)["score"], score.match(row(7.2), row(2), usual)["score"] - 3)
        self.assertEqual(score.weights([None] * 6, row(90), usual), [1] * 6)
        # Bad enough, and being ten times better at everything else saves nobody.
        self.assertLess(score.match([-math.log(10), math.log(3.6e7), *[-math.log(10)] * 4], row(5), usual)["score"], 1)
        self.assertEqual(score.match(row(90), row(25)), score.match(row(90), row(25), None))

    def test_what_is_usual_counts_every_language_once(self):
        loads = {k: [0, math.log(v)] for k, v in {"a-slow": 90, "a-fast": 10, "b-x": 30}.items()}
        self.assertEqual(score.usual(loads, {k: k[0] for k in loads}, [1]), [None, 20])
        self.assertEqual(score.usual({}, {}, [1]), [])
        self.assertEqual(score.usual({"a": [None, None]}, {"a": "a"}, [1]), [None, None])
        self.assertEqual([a for a, u in zip(roster.AXES, roster.results(MEASURED)["usual"], strict=True) if u is not None], list(roster.FATAL))

    def test_others_change_a_fight_only_through_what_is_usual(self):
        found = roster.results(MEASURED)
        one, two, *others = [row["skin"] for row in found["ladder"]]
        gone = {**MEASURED, "fighters": {k: v for k, v in MEASURED["fighters"].items() if k in (one, two)}, "runs": [r for r in MEASURED["runs"] if r["fighter"] in (one, two)]}
        alone = roster.results(gone)
        self.assertTrue(others)
        fight = lambda which: score.match(which["loads"][one], which["loads"][two], found["usual"])
        self.assertEqual(fight(alone), fight(found))


class OracleTests(unittest.TestCase):
    def test_answers_are_eight_hex_digits(self):
        self.assertRegex(oracle.answer("mix 1 50"), r"^[0-9a-f]{8}$")

    def test_every_program_has_an_answer_that_depends_on_the_seed(self):
        for job, size in bench.TINY.items():
            with self.subTest(job):
                self.assertGreater(len({oracle.answer(f"{job} {seed} {size}") for seed in (1, 200, 3000)}), 1)

    def test_the_edited_number_changes_the_answer(self):
        self.assertEqual(len({oracle.answer("mix 1 50", bench.salt(n, 0)) for n in range(20)}), 20)

    def test_every_change_request_changes_something(self):
        for question in oracle.CHANGE_QUESTIONS:
            if question.split()[0] in oracle.CHANGES:
                with self.subTest(question):
                    self.assertRegex(oracle.changed(question), r"^[0-9a-f]{8}$")
        for job in oracle.CHANGES:
            asked = [q for q in oracle.CHANGE_QUESTIONS if q.startswith(job + " ")]
            self.assertTrue(any(oracle.changed(q) != oracle.answer(q) for q in asked), job)


class CodeTests(unittest.TestCase):
    def test_tokens_match_the_published_tokenizer(self):
        for text, want in (("hello world", 2), ("", 0), ("tiktoken is great!", 6)):
            self.assertEqual(len(code.tokens(text)), want, text)

    def test_distance_counts_added_and_removed_tokens(self):
        self.assertEqual(code.distance([1, 2, 3], [1, 2, 3]), 0)
        self.assertEqual(code.distance([1, 2, 3], [1, 4, 3]), 2)
        self.assertEqual(code.distance([], [1, 2]), 2)


class CardTests(unittest.TestCase):
    def test_every_fighter_in_the_repo_is_valid(self):
        cards = bench.load()
        self.assertGreaterEqual(len({c["lang"] for c in cards.values()}), 9)
        self.assertIn("c-gcc", cards)
        self.assertEqual(bench.pick(cards, ["c"]), ["c-clang", "c-ftlc", "c-gcc"])

    def test_bad_cards_are_refused_with_a_reason(self):
        card()
        for change, words in (({"extra": 1}, "needs exactly"), ({"url": "http://x"}, "https"), ({"skins": {}}, "at least one"),
                              ({"skin": {"tools": ["/bin/sh"]}}, "bare command"), ({"skin": {"ships": ["../x"]}}, "inside"),
                              ({"skin": {"release": {"run": "x"}}}, "needs exactly build, run"), ({"skin": {"says": ""}}, "short text")):
            with self.subTest(change), self.assertRaisesRegex(ValueError, words):
                card(**change)

    def test_the_salt_must_be_there_once(self):
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "main.go").write_text("package main")
            with self.assertRaisesRegex(ValueError, "exactly once"):
                card(tmp)

    def test_every_job_has_its_own_unit_test(self):
        for card in sorted(bench.HOME.glob("*/fighter.json")):
            homes = bench.check_tests(card.parent.name, card.parent)
            self.assertEqual(len({home for home, _ in homes.values()}), 24, card.parent.name)
        with tempfile.TemporaryDirectory() as tmp:
            for test in code.tests(GO):
                into = Path(tmp) / test.relative_to(GO)
                into.parent.mkdir(parents=True, exist_ok=True)
                text = test.read_text()
                into.write_text(text.replace("0x", "0y", 1) if test.name.startswith("vm") else text)
            with self.assertRaisesRegex(ValueError, "unit test of vm must expect"):
                bench.check_tests("go", Path(tmp))

    def test_unit_tests_are_not_counted_as_source(self):
        self.assertTrue(code.tests(GO))
        self.assertFalse(set(code.tests(GO)) & set(code.sources(GO)))

    def test_disk_counts_what_was_added_and_nothing_twice(self):
        empty = place.listing("1 10 /etc/a\0002 50 /var/log\000")
        self.assertEqual(empty, {"/etc/a": 10, "/var/log": 50})
        full = place.listing("1 12 /etc/a\0002 5 /var/log\0003 100 /app/x\0003 100 /app/same file\000")
        self.assertEqual(place.extra(full, empty), {"/etc/a": 2, "/app/x": 100})

    def test_nobody_always_goes_first(self):
        cards = bench.order(list("abcdef"), 10)
        self.assertEqual(cards[0], cards[1][::-1])
        self.assertGreater(len({c[0] for c in cards}), 3)


class ClockTests(unittest.TestCase):
    """The clock against programs that behave, stall and crash."""

    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.root = Path(tmp.name)
        place.compile_clock(cls.root, False)
        (cls.root / "questions").write_text("one\ntwo\n")

    def ask(self, script, seconds=0, limit=5):
        said = place.must([self.root / "clock", self.root / "questions", seconds, 5, limit, self.root / "errors", "--", "sh", "-c", script])
        *lines, end = said.splitlines()
        return [line.split(" ", 2) for line in lines], end.split()

    def test_every_answer_is_timed(self):
        lines, end = self.ask("while read x; do sleep .02; echo $x; done")
        self.assertEqual([line[2] for line in lines], ["one", "two"])
        self.assertTrue(all(int(line[1]) >= 20_000_000 for line in lines))
        self.assertEqual(end[0], "end")
        self.assertGreater(int(end[3]), 0)
        self.assertEqual(end[5:], ["0", "0"])

    def test_it_asks_again_until_there_are_enough_answers(self):
        lines, _ = self.ask("while read x; do echo $x; done", seconds=.05)
        self.assertGreaterEqual(len(lines), 5)
        self.assertEqual([line[2] for line in lines[:4]], ["one", "two", "one", "two"])

    def test_a_crash_and_a_stall_are_both_noticed(self):
        lines, end = self.ask("read x; echo $x; exit 3")
        self.assertEqual((len(lines), end[5]), (1, "3"))
        lines, end = self.ask("sleep 30", limit=1)
        self.assertEqual(lines, [])
        self.assertNotEqual(end[5:], ["0", "0"])
        self.assertLess(int(end[1]), 10_000_000_000)


@unittest.skipUnless(numbers.FILE.exists(), "no numbers here")
class PublishedTests(unittest.TestCase):
    def test_the_published_numbers_check_out(self):
        self.assertEqual(numbers.verify(MEASURED), len(bench.JOBS) * len(bench.SEEDS))

    def test_touched_numbers_are_refused(self):
        def wrong(d): d["answers"]["mix"][0] = "00000000"
        def short(d): d["runs"].pop()
        def swap(d): d["order"][0].reverse()
        def rules(d): d["rules"]["engine/bench.py"] = "0" * 64
        def source(d): next(iter(d["fighters"].values()))["pins"]["commands"] = "0" * 64
        def empty(d): next(r for r in d["runs"] if "jobs" in r)["loop"][3] = 0
        def size(d): next(iter(d["code"].values()))["tokens"] -= 1
        def slow(d): next(iter(d["parts"].values()))["yardstick"] = [[2 * n for n in row] for row in next(iter(d["parts"].values()))["yardstick"]]
        for act, words in ((wrong, "answers are wrong"), (short, "missing"), (swap, "order"), (rules, "other rules"), (source, "changed since"), (empty, "empty reading"), (size, "counted differently"), (slow, "yardstick")):
            data = copy.deepcopy(MEASURED)
            act(data)
            with self.subTest(act.__name__), self.assertRaisesRegex(ValueError, words):
                numbers.verify(data)

    def test_no_local_paths_or_names_are_published(self):
        self.assertNotIn(str(Path.home()), numbers.FILE.read_text())

    def test_one_failure_means_no_numbers_at_all(self):
        data = copy.deepcopy(MEASURED)
        run = next(r for r in data["runs"] if "jobs" in r)
        run["error"] = "wrong answer"
        self.assertNotIn(run["fighter"], roster.results(data)["parts"])


class MergeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.whole = pretend.measured()

    def alone(self, *langs, day=1):
        """The pretend numbers as CI makes it: every language by itself."""
        whole, cards, out = self.whole, bench.load(), []
        for lang in langs:
            mine = {k: v for k, v in whole["fighters"].items() if cards[k]["lang"] == lang}
            order = bench.order(mine, whole["rounds"])
            runs = {(r["round"], r["fighter"]): r for r in whole["runs"]}
            when = f"2000-01-0{day}T00:00:00+00:00"
            out.append(copy.deepcopy({**whole, "schema": 2, "rules": numbers.rules(), "answers": {}, "fighters": mine, "order": order, "started": when, "finished": when,
                                      "machine": {**whole["machine"], "ci_run": f"run/{lang}/{day}"},
                                      "code": {lang: whole["code"][lang]}, "runs": [runs[n, i] for n, card in enumerate(order) for i in card]}))
        return out

    def merge(self, *args):
        self.said = []
        return numbers.merge(*args, log=self.said.append)

    def test_languages_measured_apart_join(self):
        measured = self.merge(self.alone("go", "c", "python"))
        self.assertEqual(list(measured["parts"]), ["c", "go", "python"])
        self.assertEqual([(r["round"], r["fighter"]) for r in measured["runs"]], [(n, i) for n, card in enumerate(measured["order"]) for i in card])
        self.assertIn("machines of the same kind", report.build(measured))
        roster.table(measured)
        with mock.patch.object(bench, "answers", dict), mock.patch.object(bench, "JOBS", []):
            measured["runs"] = [{"round": r["round"], "fighter": r["fighter"], "error": "not looked at here"} for r in measured["runs"]]
            self.assertEqual(numbers.verify(measured), 0)

    def test_a_new_language_joins_without_touching_the_others(self):
        old = self.merge(self.alone("go", "c", "python"))
        self.assertNotIn("go", numbers.due([old], self.said.append))
        self.assertIn("zig", numbers.due([old], self.said.append))
        both = self.merge(self.alone("zig", day=2), [old])
        self.assertEqual(list(both["parts"]), ["c", "go", "python", "zig"])
        self.assertEqual(both["parts"]["go"], old["parts"]["go"])
        self.assertEqual([r for r in both["runs"] if r["fighter"] != "zig-zig"], old["runs"])
        self.assertEqual((both["finished"][:10], both["parts"]["zig"]["ci_run"]), ("2000-01-02", "run/zig/2"))
        self.assertEqual(self.merge(self.alone("go", "c", "python") + self.alone("zig", day=2)), both, "all at once or one by one, it's the same")
        self.assertEqual(self.merge([], [both]), both)

    def test_the_newest_numbers_of_a_language_count(self):
        old, newer = self.merge(self.alone("go", "c")), self.merge(self.alone("go", day=3), [self.merge(self.alone("c", "zig", day=2))])
        for given in ([old, newer], [newer, old]):
            parts = self.merge([], given)["parts"]
            self.assertEqual({lang: part["finished"][9] for lang, part in parts.items()}, {"c": "2", "go": "3", "zig": "2"})

    def test_a_changed_language_leaves_alone(self):
        def source(d): d["fighters"]["go-gc"]["pins"]["commands"] = "0" * 64
        def size(d): d["code"]["go"]["tokens"] += 1
        def skin(d): d["fighters"]["go-other"] = d["fighters"].pop("go-gc"); d["parts"]["go"]["fighters"] = ["go-other"]
        for act, words in ((source, "source or commands changed"), (size, "counted differently"), (skin, "skins changed")):
            old = self.merge(self.alone("go", "c"))
            act(old)
            with self.subTest(act.__name__):
                self.assertEqual(list(self.merge([], [old])["parts"]), ["c"])
                self.assertRegex(self.said[0], f"numbers of go: .*{words}")
                self.assertIn("go", numbers.due([old], self.said.append))
                self.assertEqual(self.merge(self.alone("go", day=2), [old])["parts"]["go"]["ci_run"], "run/go/2")

    def test_other_rules_mean_everybody_again(self):
        old = self.merge(self.alone("go", "c"))
        old["rules"]["engine/clock.c"] = "0" * 64
        self.assertEqual(numbers.due([old], lambda line: None), sorted({card["lang"] for card in bench.load().values()}))
        self.assertEqual(list(self.merge(self.alone("zig"), [old])["parts"]), ["zig"])

    def test_gzip_versions_differ_and_nobody_is_measured_again_for_that(self):
        old = self.merge(self.alone("go", "c"))
        old["code"]["go"]["gzip"] += 3
        self.assertNotIn("go", numbers.due([old]))

    def test_machines_must_be_alike_and_nobody_comes_twice(self):
        one, two = self.alone("go", "c")
        two["machine"]["cpu"] = "something else"
        with self.assertRaisesRegex(ValueError, "c ran on another machine.*: cpu is something else"):
            self.merge([one, two])
        with self.assertRaisesRegex(ValueError, "c ran on another machine.*: cpu is something else"):
            self.merge([two], [one])
        self.assertEqual(list(self.merge([], [self.merge(self.alone("go", "zig")), two])["parts"]), ["go", "zig"], "one odd machine doesn't push the others out")
        with self.assertRaisesRegex(ValueError, "go is in there twice"):
            self.merge([one, one])
        one["machine"]["system"], three = "Ubuntu 24.04.5 LTS", self.alone("zig")[0]
        three["machine"]["system"] = "Ubuntu 24.04.6 LTS"
        self.assertEqual(len(self.merge([one, three])["parts"]), 2)

    def test_a_slow_machine_is_noticed(self):
        files = self.alone("go", "c", "python", "zig")
        files[3]["yardstick"] = [[2 * a, b] for a, b in files[3]["yardstick"]]
        with self.assertRaisesRegex(ValueError, "zig: its machine did the yardstick 100% slower"):
            self.merge(files[3:], [self.merge(files[:3])])
        with self.assertRaisesRegex(ValueError, "zig: .*slower"):
            self.merge(files)

        files = self.alone("go", "c", "python", "zig")
        files[3]["yardstick"] = [[a, b // 2] for a, b in files[3]["yardstick"]]
        self.assertEqual(len(self.merge(files)["parts"]), 4, "memory goes up and down by itself")

    def test_a_language_that_lost_a_round_is_measured_again(self):
        go, c = self.alone("go", "c")
        self.assertNotIn("go", numbers.due([go, c], lambda line: None))
        go["runs"][0] = {"round": 0, "fighter": "go-gc", "error": "wrong answer"}
        self.assertEqual(list(self.merge([], [go, c])["parts"]), ["c"])

    def test_the_page_stays_until_there_are_numbers_for_everybody_on_it(self):
        page = self.merge(self.alone("go", "c"))
        page["rules"]["engine/clock.c"] = "0" * 64
        for part in page["parts"].values():
            del part["yardstick"]  # from before the yardstick
        said = []
        with mock.patch.object(numbers, "verify"):
            self.assertIs(numbers.show([page], page, said.append), page)
            self.assertIn("Waiting for c, go", said[-1])
            self.assertIs(numbers.show([page, *self.alone("go", "zig", day=2)], page, said.append), page)
            self.assertIn("Waiting for c.", said[-1])
            self.assertEqual(list(numbers.show([page, *self.alone("go", "c", "zig", day=2)], page, said.append)["parts"]), ["c", "go", "zig"])
            self.assertEqual(list(numbers.show(self.alone("go"), None, said.append)["parts"]), ["go"])
        self.assertIn("machines of the same kind", report.build(page))
        with self.assertRaisesRegex(ValueError, "nothing to show"):
            numbers.show([], None, said.append)

    def test_every_language_has_its_workflow(self):
        self.assertFalse(ci.write(check=True))
        # Everything a fight loads starts the checks of every language, and nothing else does. Only file types are left out.
        loads = {"bench.py"}
        while more := {f"{n}.py" for f in loads for line in re.findall(r"^from engine import (.+)$|^from engine\.(\w+) import", (bench.ROOT / "engine" / f).read_text(), re.M) for part in line for n in re.findall(r"\w+", part)} - loads:
            loads |= more
        self.assertEqual({f for f in ci.FIGHT if f.endswith(".py")}, loads - {"filetypes.py"}, "a new file type is only about the language that brings it")


# The site is built from web/ and is not in git. arena.yml builds it before these tests, and stops when that fails.
built = unittest.skipUnless((page.SITE / "assets/app.js").exists(), "the site is not built: run pnpm install and pnpm build in web/")


@lru_cache
def game():
    """Every page of the game, with the invented numbers."""
    return page.game(MEASURED)


class PageTests(unittest.TestCase):
    def test_the_code_on_a_page_is_the_code_in_the_folder(self):
        for lang in sorted({card["lang"] for card in bench.load().values()}):
            with self.subTest(lang):
                text = snippets.scripts()[f"{lang}.js"]
                jobs = json.loads(text[text.index("]=") + 2:])
                self.assertLessEqual(set(jobs), {*bench.JOBS, *bench.CHORES})
                for job in jobs.values():
                    self.assertEqual("".join(words for _, words in job["code"]).strip("\n"), (bench.HOME / lang / job["path"]).read_text().strip("\n"))
        self.assertIn("base64", snippets.scripts()["java.js"])

    def test_a_program_is_counted_the_way_the_language_is(self):
        files = code.sources(bench.HOME / "go")
        counts = snippets.counts("go")
        self.assertEqual(set(counts), {*bench.JOBS, *bench.CHORES})
        self.assertEqual(counts["mix"], len(code.tokens(code.bare(snippets.program("go", "mix")))))
        self.assertLess(sum(counts.values()), code.measure(bench.HOME / "go")["tokens"])
        self.assertGreater(len(files), len(counts))

    def test_every_measured_stat_has_all_its_parts(self):
        for ident, six in roster.results(MEASURED)["parts"].items():
            for row, (axis, parts) in zip(six, roster.AXES.items(), strict=True):
                if row is None:  # only a container can tell how much disk a language needs
                    self.assertEqual((axis, MEASURED["machine"]["image"]), ("disk", None))
                    continue
                self.assertEqual(len(row), len(parts), (ident, axis))
                self.assertTrue(all(v > 0 for v in row), (ident, axis))

    def test_a_belt_holder_beats_every_other_language(self):
        found, cards = roster.results(MEASURED), bench.load()
        for i, holder in enumerate(found["holders"]):
            for rival in found["parts"] if holder else ():
                if cards[rival]["lang"] != cards[holder]["lang"]:
                    self.assertEqual(found["call"](holder, rival)[i], "a")

    def test_only_measured_skins_have_numbers(self):
        data = roster.data(MEASURED)
        for fighter in data["fighters"]:
            for skin in fighter["skins"]:
                self.assertEqual("loads" in skin, skin["id"] in data["real"])

    @built
    def test_without_numbers_everybody_is_listed(self):
        empty = {**MEASURED, "rounds": 0, "fighters": {}, "runs": [], "order": [], "absent": {}}
        data = roster.data(empty)
        self.assertEqual((data["ladder"], data["real"], set(data["holders"])), ([], [], {None}))
        self.assertEqual(sum(len(f["skins"]) for f in data["fighters"]), len(bench.load()))
        files = page.game(empty)
        self.assertEqual(set(files), set(game()))
        self.assertIn("No numbers until it fights", files["fighter/rust/index.html"])

    def test_a_third_of_the_results_are_big(self):
        shares = [50 + n / 2 for n in range(1, 91)]
        self.assertEqual(sum(s >= score.cutoff(shares, 90) for s in shares), 30)
        self.assertEqual(sum(s >= score.cutoff(shares[:20], 90) for s in shares[:20]), 10)  # mostly draws: half of the wins at most
        self.assertIsNone(score.cutoff([], 90))

    def test_big_wins_and_knockouts_come_from_the_numbers(self):
        found = roster.results(MEASURED)
        best = [found["loads"][row["skin"]] for row in found["ladder"]]
        shares = [max(p, 100 - p) for a, b in combinations(best, 2) for x, y in zip(a, b) for p in [score.points(x, y)]]
        self.assertAlmostEqual(sum(s >= found["big"] for s in shares) / len(shares), score.BIG, delta=.02)
        ends = [max(s, 100 - s) for a, b in combinations(best, 2) for s in [score.match(a, b, found["usual"])["score"]]]
        self.assertAlmostEqual(sum(s >= found["knockout"] for s in ends) / len(ends), score.BIG, delta=.05)

    @built
    def test_a_preview_leaves_the_published_pages_alone(self):
        mine = page.SITE / "index.html"
        before = mine.exists() and mine.read_bytes()
        with tempfile.TemporaryDirectory() as folder:
            numbers = Path(folder) / "numbers.json"
            numbers.write_text(json.dumps(pretend.measured()))
            page.preview(numbers, Path(folder) / "site")
            self.assertIn("INVENTED TEST DATA", (Path(folder) / "site/assets" / page.NUMBERS).read_text())
            self.assertTrue((Path(folder) / "site/fighter/rust/index.html").exists())
            self.assertTrue((Path(folder) / "site/assets/app.js").exists())
        self.assertEqual(before, mine.exists() and mine.read_bytes())

    def test_development_needs_no_build(self):
        with tempfile.TemporaryDirectory() as folder, mock.patch.object(page, "SITE", Path(folder) / "never built"):
            there, numbers = Path(folder) / "dev", Path(folder) / "numbers.json"
            numbers.write_text(json.dumps(MEASURED))
            page.live(numbers, there)
            self.assertEqual(json.loads((there / "assets" / page.NUMBERS).read_text().removeprefix("window.CompilerBenchData=")), json.loads(json.dumps(roster.data(MEASURED))))
            for name in ("assets/code/rust.js", "results/index.html", "data/numbers.json", *page.SHARED):
                self.assertTrue((there / name).exists(), name)

    @built
    def test_no_page_asks_another_host_for_anything(self):
        for path, html in game().items():
            if path.endswith(".html"):
                shell = re.sub(r'<meta [^>]*>|<link rel="canonical"[^>]*>', "", html)  # a browser loads nothing from these
                self.assertNotIn("http", shell, path)
                self.assertEqual(html.count("</script>"), 3, path)  # the numbers, the app, and what runs before it

    @built
    def test_every_page_has_the_icon(self):
        for path, html in page.site(MEASURED).items():
            if path.endswith(".html"):
                up = "/leaderboards/" if path == "404.html" else "../" * path.count("/")
                for name in re.findall(r'<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"', html) or self.fail(path):
                    self.assertTrue(name.startswith(f"{up}images/"), (path, name))
                    self.assertTrue((page.DOCS / name.removeprefix(up)).exists(), name)

    def test_a_category_ranks_the_best_skin_that_belongs_there(self):
        def skin(ident, tags, **more):
            return {"id": ident, "tags": tags, **more}
        data = {"fighters": [{"id": "a", "skins": [skin("a-fast", ["jit"], score=70), skin("a-slow", ["jit", "gc"], score=30)]},
                             {"id": "b", "skins": [skin("b-one", ["gc"], score=50)]}, {"id": "new", "skins": [skin("new-one", ["gc"])]}]}
        self.assertEqual([(f["id"], score) for f, score in page.league(data, "gc")], [("b", 50), ("a", 30), ("new", -1)])
        self.assertEqual([(f["id"], score) for f, score in page.league(data, "jit")], [("a", 70)])

    def test_a_comparison_takes_the_middle_language_of_each_tag(self):
        def fighter(tag, n):
            return {"skins": [{"tags": [tag], "loads": [math.log(n)], "parts": [[n]]}, {"tags": [tag], "loads": [math.log(n * 9)], "parts": [[n * 9]]}, {"tags": [tag]}]}
        data = {"axes": [{"id": "peak"}], "tags": {"runs": ["native", "jit", "bytecode"]}, "fighters": [fighter("native", n) for n in (1, 2, 50)] + [fighter("jit", 5), {"skins": [{"tags": ["bytecode"]}]}]}
        text = page.compared(data, "runs")
        self.assertEqual(re.findall(r"<td>([\d.]+)×</td>", text), ["1.00", "2.50"])
        self.assertNotIn("bytecode", text)

    def test_a_program_ranks_by_speed_and_a_chore_by_its_code(self):
        def fighter(ident, ms, tokens):
            return {"id": ident, "name": ident.upper(), "skins": [{"more": {"jobs": {"sort": [ms, 1, 2]}}}], "source": {"programs": {"csv": tokens} if tokens else {}}}
        data = {"chores": ["csv"], "fighters": [fighter("a", 2, 50), fighter("b", 1, 90), fighter("c", 3, None), {"id": "new", "name": "NEW", "skins": [{}]}]}
        order = lambda job: re.findall(r"fighter/(\w+)/", page.workout(data, job))
        self.assertEqual((order("sort"), order("csv")), (["b", "a", "c"], ["a", "b"]))

    @built
    def test_every_page_finds_its_files_from_its_own_folder(self):
        for path, html in game().items():
            if not path.endswith(".html"):
                continue
            up = "/leaderboards/" if path == "404.html" else "../" * path.count("/")  # that one is shown at any depth
            asked = re.findall(r'(?:href|src)="([^"]*assets/[^"]*)"|url\((.*?)\)', html)
            self.assertEqual(len(asked), 7, path)
            for name in ("".join(pair) for pair in asked):
                self.assertTrue(name.startswith(f"{up}assets/"), (path, name))
                there = name.removeprefix(up).split("?")[0]
                self.assertTrue(there in game() or (page.SITE / there).exists(), (path, name))

    @built
    def test_a_language_that_left_takes_its_page_along(self):
        with tempfile.TemporaryDirectory() as folder, mock.patch.object(page, "site", lambda _: {"fighter/c/index.html": "c"}), mock.patch.object(page, "readme", lambda _: (Path(folder) / "README.md", "")), \
                mock.patch.object(page, "SITE", Path(folder)), mock.patch.object(bench, "ROOT", Path(folder)), mock.patch.object(page, "share_files"), mock.patch.object(roster, "published"):
            old = Path(folder) / "fighter/gone/index.html"
            old.parent.mkdir(parents=True)
            old.write_text("gone")
            self.assertEqual((page.render(check=True), old.exists()), (1, True))
            page.render()
            self.assertEqual((old.parent.exists(), (Path(folder) / "fighter/c/index.html").read_text()), (False, "c"))

    @built
    def test_the_page_names_every_built_file_by_its_hash(self):
        html = game()["index.html"]
        for name in ("app.css", "app.js", "ring.js", "sound.js", "colours.js", "words/*.js"):
            self.assertIn(f'"{page.stamp(name)}"', html)
        self.assertIn((page.SITE / "assets/early.js").read_text().strip(), html)
        built = {f.stem for f in (page.SITE / "assets/words").glob("*.js")}
        self.assertEqual(built | {"english"}, {f.stem for f in (bench.ROOT / "web/src/words").glob("*.json")})
        with self.assertRaisesRegex(ValueError, "pnpm build"):
            page.stamp("gone.js")

    @built
    def test_the_top_bar_is_there_before_the_script(self):
        shell = game()["index.html"].split('<div id="app">')[1].split("<script")[0]
        self.assertIn("Compiler<b>Bench</b>", shell)
        self.assertIn("<noscript><h1>", shell)
        self.assertLess(len(page.BAR), 1024)
        self.assertEqual(re.findall(r"url\((.*?)\)", page.BAR), [f"assets/{page.FONTS[1]}.woff2"])
        # It wears the colours of whichever stage was drawn, so the real bar takes over without a flash.
        css, early = (bench.ROOT / "web/src/styles/arena.css").read_text(), page.colors()
        stages = re.findall(r':root\[data-stage="(\d)"\]', css)
        self.assertEqual(len(stages), 5)
        for n in stages:
            stage, mine = css.split(f':root[data-stage="{n}"] {{')[1].split("}")[0], early.split(f'[data-stage="{n}"]{{')[1].split("}")[0]
            for color in set(re.findall(r"var\(--(\w+)\)", page.BAR)):
                self.assertIn(re.search(rf"--{color}: #\w+", stage)[0], mine.split(";"))
        self.assertLess(len(early), 128 * len(stages))  # every page carries it, so a stage may not take more

    @built
    def test_a_shared_link_has_a_preview(self):
        """Other sites read these tags, and they need whole addresses. A fork previews its own page."""
        with mock.patch.dict("os.environ", {"GITHUB_REPOSITORY": "SomeBody/leaderboards"}), mock.patch.object(share, "FIGHTER", "images/nobody/{}-{}.jpg"):
            pages = {path.removesuffix("index.html"): html for path, html in page.site(MEASURED).items() if path.endswith(".html")}
        site = "https://somebody.github.io/leaderboards/"
        homes = {path: "" for path in pages if path.startswith("fight/")} | {f"fighter/{ident}/": f"fighter/{card['lang']}/" for ident, card in bench.load().items()}
        said = {}
        for path, html in pages.items():
            tags = dict(re.findall(r'<meta (?:name|property)="([^"]+)" content="([^"]*)">', html))
            if path == "404.html":
                continue
            game = not path or path.startswith("fight/")  # a language's own page shows the language
            self.assertEqual(site + path, tags["og:url"])
            # Every skin is the same page as its language, so search engines only list that one.
            self.assertIn(f'<link rel="canonical" href="{site}{homes.get(path, path)}">', html)
            for name in ("description", "twitter:title", "twitter:description", "twitter:image:alt", "og:title", "og:image:alt"):
                self.assertTrue(tags[name], name)
            self.assertEqual(site + share.WIDE, tags["og:image"])
            self.assertEqual("player" if game else "summary_large_image", tags["twitter:card"])
            self.assertEqual(site + (share.SQUARE if game else share.WIDE), tags["twitter:image"])
            self.assertEqual(game, "twitter:player" in tags)
            said.setdefault(tags["og:title"], set()).add(homes.get(path, path))
        self.assertEqual({len(paths) for paths in said.values()}, {1}, "two pages have the same title")
        self.assertIn(f'<meta name="twitter:player" content="{site}?card">', pages[""])
        self.assertIn(f'<meta name="twitter:player" content="{site}fight/rust/?card">', pages["fight/rust/"])
        self.assertIn(f'<meta name="twitter:player" content="{site}fight/rust-vs-go/?card">', pages["fight/rust-vs-go/"])

    def test_a_language_is_shared_with_its_own_picture(self):
        """web/pictures.mjs takes them. Until it did, the picture of the game has to do."""
        self.assertEqual((share.WIDE, share.SQUARE, share.PICTURE), share.pictures())
        with mock.patch.object(share, "FIGHTER", "images/nobody/{}-{}.jpg"):
            self.assertEqual((share.WIDE, share.SQUARE, share.PICTURE), share.pictures("rust", "Rust"))
        with tempfile.TemporaryDirectory() as folder, mock.patch.object(bench, "ROOT", Path(folder)):
            (Path(folder) / "site/images/fighters").mkdir(parents=True)
            for shape in ("wide", "square"):
                (Path(folder) / f"site/images/fighters/rust-{shape}.jpg").touch()
            wide, square, said = share.pictures("rust", "Rust")
            self.assertEqual(("images/fighters/rust-wide.jpg", "images/fighters/rust-square.jpg"), (wide, square))
            self.assertIn("Rust", said)
            self.assertNotIn("grades", said)
            self.assertIn("grades", share.pictures("rust", "Rust", True)[2])
            self.assertIn(f'name="twitter:image" content="{share.address()}{wide}"', share.tags("Rust", "", star=("rust", "Rust", True)))
            self.assertIn(f'content="{share.address()}{square}"', share.tags("Rust", "", kind="player", star=("rust", "Rust")))

    def test_the_preview_pictures_have_the_size_the_tags_promise(self):
        for name, size in ((share.WIDE, (1200, 630)), (share.SQUARE, (800, 800))):
            jpeg = (bench.ROOT / "docs" / name).read_bytes()
            self.assertEqual(b"\xff\xd8", jpeg[:2])
            self.assertLess(len(jpeg), 1_000_000)
            at = 2
            while jpeg[at + 1] not in (0xC0, 0xC2):  # the part of a JPEG that holds its size
                at += 2 + int.from_bytes(jpeg[at + 2:at + 4], "big")
            self.assertEqual(size, (int.from_bytes(jpeg[at + 7:at + 9], "big"), int.from_bytes(jpeg[at + 5:at + 7], "big")))


class ReportTests(unittest.TestCase):
    def test_everybody_measured_is_in_every_table(self):
        html, facts = report.build(MEASURED), report.Facts(MEASURED)
        self.assertEqual(html.count('<table class="heat '), 3)
        for ident in facts.ids:
            self.assertGreaterEqual(html.count(f'<th scope="row">{escape(facts.name[ident])}</th>'), 7, ident)

    def test_scores_lie_inside_their_intervals(self):
        facts = report.Facts(MEASURED)
        for ident, (low, high) in facts.range.items():
            self.assertLessEqual(low, facts.score[ident])
            self.assertLessEqual(facts.score[ident], high)

    def test_links_to_other_sites_open_in_a_new_tab(self):
        links = re.findall(r'<a [^>]*href="http[^>]*>', report.build(MEASURED))
        self.assertTrue(links)
        for link in links:
            self.assertIn('target="_blank" rel="noopener"', link)

    def test_the_readme_and_the_page_link_to_the_same_group_chat(self):
        self.assertIn(f"]({roster.CHAT})", (bench.ROOT / "README.md").read_text())
        self.assertEqual(roster.CHAT, roster.data(MEASURED)["chat"])

    def test_the_same_numbers_give_the_same_page(self):
        self.assertEqual(report.build(MEASURED), report.build(MEASURED))

    def test_without_numbers_it_says_so_and_shows_no_numbers(self):
        html = report.build({**MEASURED, "rounds": 0, "fighters": {}, "runs": [], "order": [], "absent": {}})
        self.assertIn("No results yet", html)
        self.assertNotIn("<svg", html)

    def test_a_failure_is_named_and_has_no_numbers(self):
        broken = json.loads(json.dumps(MEASURED))
        ident = broken["runs"][0]["fighter"]
        broken["runs"][0] = {"round": 0, "fighter": ident, "error": "wrong <answer>"}
        html = report.build(broken)
        self.assertNotIn(ident, report.Facts(broken).ids)
        self.assertIn("round 1: wrong &lt;answer&gt;", html)

    def test_the_page_loads_nothing(self):
        html = re.sub(r'<link rel="canonical"[^>]*>', "", report.build(MEASURED))  # an address, which no browser loads
        icon = share.ICON.format("../")  # our own file, next to the page
        self.assertEqual(html.count(icon), 1)
        html = html.replace(icon, "")
        self.assertNotRegex(html, r'<(?:script|img|iframe|link)[^>]*(?:src|href)=|@import|url\(')

    def test_axes_have_a_few_round_ticks(self):
        for low, high in ((1, 1.5), (1, 3), (1, 60), (2, 170), (300, 90000), (5000, 13000)):
            self.assertTrue(2 <= len(report.ticks(low, high)) <= 9, (low, high, report.ticks(low, high)))


class LookTests(unittest.TestCase):
    """Two files of data, written by strangers. Every mistake gets a sentence of its own."""
    SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>A dot</title><path fill="#ff0000" d="M0 0h1z"/></svg>'
    MOVE = {"name": "Jab", "feature": "Fists", "icon": "bolt", "script": "jab", "fx": ["blast"]}

    def read(self, given=None, svg=SVG, **files):
        with tempfile.TemporaryDirectory() as home:
            folder = Path(home) / "x"
            folder.mkdir()
            (folder / "fighter.json").write_text('{"skins": {"one": {}}}')
            (folder / "look.json").write_text(given if isinstance(given, str) else json.dumps({"color": "#123456", "tile": "#000000", **(given or {})}))
            for name, text in {"logo.svg": svg, **{k.replace("_", "-") + ".svg": v for k, v in files.items()}}.items():
                if text:
                    (folder / name).write_text(text)
            return look.read(folder, ["x", "go"])

    def refuse(self, words, *args, **more):
        with self.subTest(words), self.assertRaisesRegex(ValueError, words):
            self.read(*args, **more)

    def test_everybody_in_the_repo_looks_fine(self):
        looks = look.load()
        for lang, its in looks.items():
            self.assertTrue(its["logo"] and its["color"] and its["moves"]["moves"] and its["show"] and its["tags"], f"{lang} needs a logo, a colour, a move, a line and tags: docs/FIGHTER.md")

    def test_both_files_are_optional(self):
        its = self.read("{}", svg=None)
        self.assertEqual((its["color"], its["logo"], its["moves"], its["show"]), (None, None, {"moves": {}}, {}))

    def test_logos_are_checked(self):
        self.assertEqual(self.read()["logo"], {"tile": "#000000", "ink": "#ff0000", "path": "M0 0h1z", "paint": "tile"})
        two = self.read(svg=self.SVG.replace("<path", '<path fill="#00ff00" d="m1 1h1z"/><path', 1))["logo"]
        self.assertEqual((two["path"], len(two["parts"])), ("M0 0m1 1h1zM0 0h1z", 2))
        for words, old, new in (("viewBox", "0 0 24 24", "0 0 9 9"), ("colour", "#ff0000", "url(#a)"), ("whose mark", "A dot", ""), ("not a drawing", "M0 0h1z", "M0 0 javascript:"),
                                ("only <title>", "<path", "<script/><path"), ("only <title>", "<path", '<path onload="x"'), ("no comments", "<title>", "<!-- hi --><title>"),
                                ("nothing more", "viewBox", 'onload="x" viewBox'), ("not valid", "</svg>", ""), ("no path", '<path fill="#ff0000" d="M0 0h1z"/>', "")):
            self.refuse(words, svg=self.SVG.replace(old, new, 1))
        self.refuse("tile is missing", '{"color": "#123456"}')
        self.refuse("nobody uses logo-two.svg", logo_two=self.SVG)

    def test_skins_and_gear_are_checked(self):
        part = {"part": "ball", "at": [100, 8], "wide": 40, "tall": 30}
        def dressed(**skin):
            return {"skins": {"one": {"color": "#ffffff", **skin}}}
        self.assertEqual(self.read(dressed(gear=[part]))["skins"]["one"]["wears"], [part])
        self.assertEqual(self.read(dressed(tile="#ffffff"), logo_one=self.SVG)["skins"]["one"]["badge"]["ink"], "#ff0000")
        self.refuse("no skin called two", {"skins": {"two": {"color": "#ffffff"}}})
        for gear, words in (("cap", "not in engine/assets/gear.json"), ([{"part": "laser"}], "unknown part"), ([{"part": "cone", "at": [1, 2]}], "needs tall, wide"),
                            ([{**part, "sparkle": 1}], "has no sparkle"), ([{**part, "move": "dance"}], "move must be one of")):
            self.refuse(words, dressed(gear=gear))

    def test_tags_are_checked(self):
        every = {"runs": ["native"], "built": ["c", "llvm dev"], "memory": ["rc"], "style": ["functional"]}
        self.assertEqual(self.read({"tags": every})["tags"], {"one": {"tags": ["native", "c", "llvm", "rc", "functional"], "dev": ["llvm"]}})
        its = self.read({"tags": every, "skins": {"one": {"tags": {"runs": ["jit"]}}}})
        self.assertEqual((its["tags"]["one"]["tags"][0], its["skins"]), ("jit", {}))
        self.assertEqual(self.read()["tags"], {})
        its = self.read({"tags": {**every, "compiler": ["hosted go"]}})["tags"]["one"]
        self.assertEqual((its["made"], "hosted" in its["tags"]), ("go", True))
        for tags, words in (({**every, "speed": ["fast"]}, "and nothing else"), ({**every, "built": ["LLVM"]}, "there is no tag 'LLVM' for built"), ({**every, "style": []}, "1 to 3 tags"), ({**every, "compiler": ["hosted"]}, "say what the compiler is written in"), ({**every, "compiler": ["hosted nobody"]}, "nobody is not a fighter"),
                            ({**every, "built": ["llvm", "llvm dev"]}, "same tag twice"), ({"runs": ["native"]}, "don't answer built, memory, style")):
            self.refuse(words, {"tags": tags})

    def test_every_tag_has_its_words(self):
        for question, tags in look.TAGS.items():
            for key in (f"cat.{question}", f"cat.{question}.about", *(f"tag.{tag}" for tag in tags), *(f"tag.{tag}.about" for tag in tags)):
                self.assertIn(key, roster.WORDS)

    def test_moves_are_checked(self):
        self.assertEqual(self.read({"moves": {"jab": self.MOVE}})["moves"]["moves"]["jab"]["icon"], look.EFFECTS["icons"]["bolt"])
        for moves, words in (({f"m{n}": self.MOVE for n in range(7)}, "the most anybody gets"), ({"jab": {"name": "Jab"}}, "needs exactly"), ({"jab": {**self.MOVE, "damage": 9}}, "needs exactly"),
                             ({"jab": {**self.MOVE, "name": "Ten 10"}}, "digit"), ({"jab": {**self.MOVE, "icon": "duck"}}, "uses the icon"), ({"jab": {**self.MOVE, "fx": []}}, "at least one line")):
            self.refuse(words, {"moves": moves})

    def test_lines_are_checked(self):
        for lines, words in (({"win": ["Ten times 10"]}, "digit"), ({"win": ["{you}"]}, "may only use"), ({"dance": ["x"]}, "unknown mood"), ({"win": ["x" * 65]}, "1 to 64")):
            self.refuse(words, {"lines": lines})
        self.refuse("unknown victory", {"victory": "nope"})
        self.refuse("has no slogan", {"slogan": "x"})

    def test_rivals_are_checked(self):
        its = self.read({"rivals": {"go": {"meet": ["Hi.", "No."], "them": {"win": ["Ha."]}}}})
        self.assertEqual(its["rivals"], {"go+x": {"x": {"meet": ["Hi."]}, "go": {"meet": ["No."], "win": ["Ha."]}}})
        self.read({"rivals": {look.SHOWTIME["soon"][0]: {"meet": ["Hi.", "No."]}}})
        for rivals, words in (({"gone": {}}, "not a fighter"), ({"x": {}}, "not a fighter"), ({"go": {"meet": ["Hi."]}}, "needs an answer"), ({"go": {"me": {"win": ["You are 9."]}}}, "digit")):
            self.refuse(words, {"rivals": rivals})

    def test_a_new_look_needs_no_new_numbers(self):
        names = {p.name for lang in look.everybody() for p in code.sources(bench.HOME / lang)}
        self.assertFalse(names & {"look.json", "logo.svg"})


class ReviewTests(unittest.TestCase):
    def test_the_sheet_shows_what_matters(self):
        page = review.sheet("java")
        for words in ("mvn -q -B", "FROM maven", "HotSpot", "Three billion devices", "lines of source"):
            self.assertIn(words, page)
        with self.assertRaisesRegex(ValueError, "there is no fighters/nobody"):
            review.sheet("nobody")
        bare = {"java": {**look.load()["java"], "logo": None, "color": None}}
        with mock.patch.object(look, "load", return_value={**look.load(), **bare}):
            self.assertIn("Still missing: a logo, a colour. ", review.sheet("java"))
        self.assertNotIn("Still missing", page)

    def test_odd_lines_are_pointed_out(self):
        with tempfile.TemporaryDirectory() as home:
            path = Path(home) / "main.py"
            for line, kind in (("import socket", "a network connection"), ("subprocess.run(['ls'])", "starting another program"), ("x = '\u202e'", "characters you can't see"),
                               ("t = time.time()", "the clock"), ("T = [" + "123, " * 20 + "1]", "a pile of numbers"), ("get('https://example.com')", "a web address"), ("K = '" + "Qk" * 80 + "'", "packed data")):
                path.write_text(line + "\n")
                with self.subTest(kind):
                    self.assertIn(kind, review.odd(Path(home), [path]))
            path.write_text("words = text.split()\nprint(len(words) * 31)\n")
            self.assertEqual(review.odd(Path(home), [path]), {})


if __name__ == "__main__":
    unittest.main()
