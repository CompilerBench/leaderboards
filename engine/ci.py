"""One small workflow file per language. They all say the same, so nobody writes them by hand and nobody has to review them."""
from engine import bench

FOLDER = bench.ROOT / ".github/workflows"
# A change to one of these can change what a fight does, so every language fights again. filetypes.py isn't here: a new
# language adds its own file type there, and that is nobody else's business.
FIGHT = ("Dockerfile", "bench.py", "clock.c", "code.py", "oracle.py", "place.py")
TEXT = """# Written by `python3 arena.py ci`. Don't edit: every language gets the same.
name: '{name}'
on:
  pull_request:
    paths:
      # Only what decides how a program is built, run and judged. The site has its own tests.
      - 'fighters/{lang}/**'
      - '!fighters/{lang}/look.json'
      - '!fighters/{lang}/*.svg'
{engine}
      - '.github/workflows/attempt.yml'
  workflow_dispatch:
permissions:
  contents: read
concurrency:
  group: {lang}-${{{{ github.ref }}}}
  cancel-in-progress: true
jobs:
  fight:
    uses: ./.github/workflows/attempt.yml
    with:
      lang: {lang}
      # Here every answer has to be right, on any machine. Numbers for the page come from the Measure workflow.
      rounds: '1'
"""


def files():
    """{path: text} for every folder in fighters/."""
    names = {card["lang"]: card["name"] for card in bench.load().values()}
    return {FOLDER / f"lang-{lang}.yml": TEXT.format(engine="\n".join(f"      - 'engine/{f}'" for f in FIGHT), lang=lang, name=name.replace("'", "''")) for lang, name in sorted(names.items())}


def write(check=False):
    want, there = files(), set(FOLDER.glob("lang-*.yml"))
    wrong = [p for p, text in want.items() if p not in there or p.read_text() != text] + sorted(there - set(want))
    if check:
        print("\n".join(f"{p.relative_to(bench.ROOT)} is out of date. Run python3 arena.py ci" for p in wrong) or "Every language has its workflow.")
        return bool(wrong)
    for path in wrong:
        if path in want:
            path.write_text(want[path])
        else:
            path.unlink()
        print(f"{'Wrote' if path in want else 'Removed'} {path.relative_to(bench.ROOT)}.")
    return False
