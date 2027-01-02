# CompilerBench repository guidance

The arena is engine/ (Python 3.11+, standard library), fighters/ (one folder per
language, one or more skins each) and web/ (Vue and TypeScript). Read docs/ARENA.md before changing a job,
a round or the scoring. bench.py, compilerbench/, workloads/ and adapters/ are the
older C pilot: leave them alone unless asked, and never let them write into site/.

Run python3 -m unittest discover -s tests -v and python3 arena.py verify.
Never edit scores or docs/data/numbers.json by hand. Changing engine/bench.py, place.py,
clock.c, oracle.py or code.py means everybody is measured again, so avoid it. A fighter's source or commands
only mean that fighter is. CI does both after a merge: see engine/numbers.py.
Fighters use the standard library first, then the package people really use, and
handwritten code last. Manifests name version ranges and lock files stay out of git:
CI resolves the versions and records them with the numbers. Never run unreviewed fighters on a machine that matters, and never add
per-language shortcuts to a job.

In web/, pnpm dev shows the game at http://127.0.0.1:8765/ without a build. After changing web/, the engine, a look or the
numbers, run pnpm check and pnpm build there. pnpm build writes the whole site into site/, which is exactly what gets published
and stays out of git. pnpm preview serves it. CI does the same with .github/actions/site. The job that publishes never runs
code from npm, so Python writes the pages there on its own, with python3 arena.py render. Sound stays off until the visitor turns it on. Songs in docs/audio
come from pnpm music. Never commit a GarageBand sample, and build sound effects in code.
Python writes the numbers into the page; web/ only shows them. The page must work
from GitHub Pages and from disk with no request to another host.

Every visible word is a token in web/src/words/english.json. Other languages are files
named after their Steam code, and a missing token falls back to English. Trash talk is
rewritten for each language, never translated word for word.

## Voice

The site and README talk like a fight promoter: short, cocky, second person.
The hype has to be true. Count belts, vacancies and rounds from the evidence.
Every round in roster.AXES must be measurable in CI for every language, compiled or
not. The one bar to get in: types are checked before anything runs, by the compiler or the
checker people really use. Say so openly wherever joining is explained. Never add one that some language can't have, such as compile speed, GC time or LSP.
Never invent deadlines, view counts, scarcity or results for a real language.
Only real languages get in. No made-up fighters.
A new language is one folder in fighters/ (programs, fighter.json, logo.svg and look.json) and
the workflow file that python3 arena.py ci writes for it. Never edit .github/workflows/lang-*.yml
by hand: change engine/ci.py or measure.yml, the same for everybody. Keep it reviewable with python3 arena.py review <lang>: no shared file to edit,
no drawing, sound or move code, and every mistake named by engine/look.py.
Real languages wear their own marks from logo.svg in their folder, with the
source noted. Nobody measured them yet? List them with 0 bouts.
Tags in look.json come from the fixed list in engine/assets/tags.json, and every language answers the
four in look.MUST_TAG. The others are left out when none fits. They are facts about how it runs, never praise. Categories rank by the same score as the ladder.
Special moves in fighters/<lang>/look.json name real language features. A big win draws one
at random: never tie a move to a stat. They never touch a result. Fighters without numbers only spar. Reports and
receipts stay off the game. They live on results/index.html, written by engine/report.py:
plain words, no game styling, every sentence worked out from the numbers. Playing by hand
(web/src/play/) never touches a score, a belt or the ladder. docs/ARENA.md and error messages
stay plain, because people read those when something is broken.
