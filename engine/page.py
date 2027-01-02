"""Writes the game page, the results page and the ladder in the README. The numbers go in here, web/ shows them."""
from __future__ import annotations
from hashlib import sha256
from html import escape
import json
import shutil

from engine import bench, report, roster, share, snippets

DOCS = bench.ROOT / "docs"
TITLE = "CompilerBench | The programming language arena"
FONTS = ("chakra-petch-latin-500-normal", "saira-latin-wght-italic")

# What is on the screen until the script runs: the top bar as AppBar.vue draws it, on the first stage's colours. Every page has it.
BAR = "@font-face{font-family:Saira;font-style:italic;font-weight:100 900;font-display:swap;src:url(assets/saira-latin-wght-italic.woff2) format(\"woff2\")}" \
     "html{background:#25232d;color-scheme:dark}body{margin:0}" \
     ".boot{min-height:100vh;background:radial-gradient(60rem 34rem at 62% -8rem,#8443ee3d,#0000 72%) no-repeat,#0f0e16;color:#e4e1ee}" \
    ".boot header{box-sizing:border-box;height:3.6rem;padding:1.044rem 1.3rem;background:linear-gradient(#363440,#1b1926);border-bottom:1px solid #393450;" \
    "font:italic 900 1.45rem/1 Saira,\"Avenir Next\",\"Segoe UI\",system-ui,sans-serif;text-transform:uppercase}" \
    ".boot b{color:#b794ff;text-shadow:0 0 1.2rem #b794ff99}@media(max-width:42rem){.boot header{height:3.25rem;padding:.869rem .8rem}}.in-post .boot header{display:none}"


def stamp(name):
    """The file's own hash in its address, so nobody keeps an old copy. A star stands for all files like it, and they share one."""
    files = sorted((DOCS / "assets").glob(name))
    if not files:
        raise ValueError(f"docs/assets/{name} is missing, because the site is not built yet. In web/, run pnpm install and then pnpm build.")
    return f"assets/{name}?v={sha256(b''.join(f.read_bytes() for f in files)).hexdigest()[:10]}"


def plain(data):
    """The ladder for anyone without JavaScript."""
    skins = {s["id"]: (f["name"], s) for f in data["fighters"] for s in f["skins"]}
    head = "".join(f"<th>{escape(roster.WORDS['axis.' + a['id']])}</th>" for a in data["axes"])
    rows = "".join(f"<tr><td>{n}</td><td>{escape(skins[r['skin']][0])}</td><td>{r['score']}</td>"
                   + "".join(f"<td>{escape(roster.headline(a['id'], p))}</td>" for p, a in zip(skins[r["skin"]][1]["parts"], data["axes"])) + "</tr>"
                   for n, r in enumerate(data["ladder"], 1))
    return f"<h1>The ladder</h1><p>The arena needs JavaScript. The results do not.</p><table><tr><th>#</th><th>Language</th><th>Score</th>{head}</tr>{rows}</table>"


def build(measured):
    data = roster.data(measured)
    blob = json.dumps(data, separators=(",", ":"), ensure_ascii=False).replace("<", "\\u003c")
    held = sum(h is not None for h in data["holders"])
    fonts = "\n".join(f'<link rel="preload" href="assets/{f}.woff2" as="font" type="font/woff2" crossorigin>' for f in FONTS)
    css = stamp("app.css")
    return f"""<!doctype html>
<html lang="en" data-stage="0">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{TITLE}</title>
{share.tags(TITLE, f"{len(data['ladder'])} languages, six rounds, {held} belts taken. Pick your fighter.", kind=share.GAME)}
<style>{BAR}</style>
<link rel="preload" href="{css}" as="style">
{fonts}
<script defer src="{stamp('app.js')}" data-ring="{stamp('ring.js')}" data-sound="{stamp('sound.js')}" data-words="{stamp('words/*.js')}" data-code="{snippets.address()}"></script>
<script>{(DOCS / "assets/early.js").read_text().strip()}</script>
</head>
<body>
<div id="app"><div class="boot"><header>Compiler<b>Bench</b></header><noscript>{plain(data)}</noscript></div></div>
<link rel="stylesheet" href="{css}">
<script type="application/json" id="arena-data">{blob}</script>
</body>
</html>
"""


def readme(measured):
    path = bench.ROOT / "README.md"
    text = path.read_text()
    start, end = "<!-- LADDER: START -->\n", "<!-- LADDER: END -->"
    at, to = text.index(start) + len(start), text.index(end)
    host = measured["machine"]
    where = f"[Public CI run]({host['ci_run']})" if host["ci_run"] else "Fought on a contributor's own computer, not CI"
    note = f"{where}: {host['cpu']}, {host['system']}, {measured['rounds']} rounds, {measured['finished'][:10]}."
    board = f"{roster.table(measured)}\n\n{note}" if measured["rounds"] else "No numbers yet. The ladder is empty and every belt is up for grabs."
    return path, f"{text[:at]}{board}\n{text[to:]}"


def preview(path, to=bench.ROOT / ".work" / "local"):
    """The whole site with the numbers from one file, in a folder git ignores. Nothing in docs/ changes."""
    measured = json.loads(path.read_text())
    pages = {"index.html": build(measured), "results/index.html": report.build(measured)}
    for folder in ("assets", "audio", "images"):
        shutil.copytree(DOCS / folder, to / folder, dirs_exist_ok=True)
    snippets.write(to)
    for name, text in pages.items():
        (to / name).parent.mkdir(parents=True, exist_ok=True)
        (to / name).write_text(text)
    print(f"Open {to / 'index.html'}")
    return 0


def render(check=False):
    measured = roster.published()
    stale = [(path, text) for path, text in ((DOCS / "index.html", build(measured)), (DOCS / "results/index.html", report.build(measured)), readme(measured))
             if not path.exists() or path.read_text() != text]
    for path, text in stale:
        name = path.relative_to(bench.ROOT)
        if check:
            print(f"{name} is out of date. Run python3 arena.py render.")
        else:
            path.parent.mkdir(exist_ok=True)
            path.write_text(text)
            print(f"Wrote {name}.")
    if not check:
        snippets.write(DOCS)
    if not stale:
        print("The pages and the README are up to date.")
    return int(check and bool(stale))
