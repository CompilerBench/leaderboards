"""Writes the pages of the game, the results page and the ladder in the README. The numbers go in here, web/ shows them."""
from __future__ import annotations
from hashlib import sha256
from html import escape
import json
from math import exp, log
import re
import shutil
from statistics import fmean
from urllib.parse import urlsplit

from engine import bench, report, roster, share, snippets

DOCS = bench.ROOT / "docs"
SITE = bench.ROOT / "site"  # exactly what is published, and nothing in it is in git. Vite writes assets/, this file the rest.
SHARED = ("audio", "images/preview.jpg", "images/card.jpg", "images/icon.svg", "images/icon.png")  # from docs/
NUMBERS = "numbers.js"  # in assets/. A script, because a page from disk can't fetch a file.
TITLE = f"CompilerBench | {roster.WORDS['title.arena']}"
FONTS = ("chakra-petch-latin-500-normal", "saira-latin-wght-italic")

# What is on the screen until the script runs: the top bar as AppBar.vue draws it. Every page has it, in the colours() of the stage.
BAR = "@font-face{font-family:Saira;font-style:italic;font-weight:100 900;font-display:swap;src:url(assets/saira-latin-wght-italic.woff2) format(\"woff2\")}" \
     "html{background:#25232d;color-scheme:dark}body{margin:0}" \
     ".boot{min-height:100vh;background:radial-gradient(60rem 34rem at 62% -8rem,color-mix(in srgb,var(--glow) 24%,#0000),#0000 72%) no-repeat,var(--bg);color:var(--ink)}" \
    ".boot header{box-sizing:border-box;height:3.6rem;padding:1.044rem 1.3rem;background:linear-gradient(color-mix(in srgb,var(--card) 88%,#fff),var(--card));border-bottom:1px solid var(--border);" \
    "font:italic 900 1.45rem/1 Saira,\"Avenir Next\",\"Segoe UI\",system-ui,sans-serif;text-transform:uppercase}" \
    ".boot b{color:var(--teal);text-shadow:0 0 1.2rem color-mix(in srgb,var(--teal) 60%,#0000)}@media(max-width:42rem){.boot header{height:3.25rem;padding:.869rem .8rem}}.in-post .boot header{display:none}"


def colors():
    """What the top bar needs of every stage. early.js draws the stage before app.css is here."""
    stages = re.findall(r':root\[data-stage="(\d)"\] \{(.*?)\}', (bench.ROOT / "web/src/styles/arena.css").read_text(), re.S)
    return "".join(f':root[data-stage="{n}"]{{{";".join(re.findall(r"--(?:bg|card|ink|border|teal|glow): #[0-9a-f]+", rules))}}}' for n, rules in stages)


def stamp(name):
    """The file's own hash in its address, so nobody keeps an old copy. A star stands for all files like it, and they share one."""
    files = sorted((SITE / "assets").glob(name))
    if not files:
        raise ValueError(f"site/assets/{name} is missing, because the site is not built yet. In web/, run pnpm install and then pnpm build.")
    return f"assets/{name}?v={sha256(b''.join(f.read_bytes() for f in files)).hexdigest()[:10]}"


NO_SCRIPT = '<p>The arena needs JavaScript. <a href="../../rankings/">The results</a> do not.</p>'


def plain(data):
    """The ladder for anyone without JavaScript."""
    skins = {s["id"]: (f["name"], s) for f in data["fighters"] for s in f["skins"]}
    head = "".join(f"<th>{escape(roster.WORDS['axis.' + a['id']])}</th>" for a in data["axes"])
    rows = "".join(f"<tr><td>{n}</td><td>{escape(skins[r['skin']][0])}</td><td>{r['score']}</td>"
                   + "".join(f"<td>{escape(roster.headline(a['id'], p))}</td>" for p, a in zip(skins[r["skin"]][1]["parts"], data["axes"])) + "</tr>"
                   for n, r in enumerate(data["ladder"], 1))
    return f"<h1>The ladder</h1><p>The arena needs JavaScript. The results do not.</p><table><tr><th>#</th><th>Language</th><th>Score</th>{head}</tr>{rows}</table>"


def card(fighter, data):
    """The same for one language."""
    rows = "".join(f"<tr><th>{escape(s['name'])}</th>" + "".join(f"<td>{escape(roster.headline(a['id'], p))}</td>" for p, a in zip(s["parts"], data["axes"])) + "</tr>"
                   for s in fighter["skins"] if s["id"] in data["real"])
    head = "".join(f"<th>{escape(roster.WORDS['axis.' + a['id']])}</th>" for a in data["axes"])
    return f"<h1>{escape(fighter['name'])}</h1><p>{escape(pitch(fighter, data))}</p>" + (f"<table><tr><th>Skin</th>{head}</tr>{rows}</table>" if rows else "")


def pitch(fighter, data):
    """One line about a language, for whoever sees the link."""
    place = next((n for n, r in enumerate(data["ladder"], 1) if r["id"] == fighter["id"]), None)
    if not place:
        return f"{fighter['name']} is in the building. No numbers until it fights."
    mine = {s["id"] for s in fighter["skins"]}
    belts = sum(h in mine for h in data["holders"])
    return f"Number {place} of {len(data['ladder'])}, {data['ladder'][place - 1]['score']} points{f', {belts} belt' + 's' * (belts > 1) if belts else ''}. Six rounds, every hit a measured number. Think yours hits harder?"


def league(data, tag):
    """Everybody with a tag, best first, in their best skin that has it. Whoever has no numbers comes last, without a score."""
    rows = []
    for f in data["fighters"]:
        mine = [s.get("score", -1) for s in f["skins"] if tag in s["tags"]]
        if mine:
            rows.append((f, max(mine)))
    return sorted(rows, key=lambda row: -row[1])


def corner(data, tag):
    """One category for anyone without JavaScript."""
    rows = "".join(f'<tr><td>{n if score >= 0 else "-"}</td><td><a href="../../fighter/{f["id"]}/">{escape(f["name"])}</a></td><td>{score if score >= 0 else "-"}</td></tr>' for n, (f, score) in enumerate(league(data, tag), 1))
    return f"<h1>{escape(roster.WORDS[f'tag.{tag}'])}</h1><p>{escape(roster.WORDS[f'tag.{tag}.about'])}</p><table><tr><th>#</th><th>Language</th><th>Score</th></tr>{rows}</table>"


def compared(data, question):
    """The tags of one category for anyone without JavaScript: how far the geometric mean of each one is behind the best, round by round. The same mean as typical() in web/src/lib/arena.ts."""
    rows = {}
    for tag in data["tags"][question]:
        row = []
        for i in range(len(data["axes"])):
            best = [min(pack, key=lambda s: s["loads"][i])["parts"][i] for f in data["fighters"]
                    if (pack := [s for s in f["skins"] if tag in s["tags"] and s.get("loads") and s["loads"][i] is not None])]
            row.append(fmean(log(value) for parts in best for value in parts) if best else None)
        if any(n is not None for n in row):
            rows[tag] = row
    tops = [min((row[i] for row in rows.values() if row[i] is not None), default=0) for i in range(len(data["axes"]))]
    words = roster.WORDS
    head = "".join(f"<th>{escape(words[f'axis.{a['id']}'])}</th>" for a in data["axes"])
    body = "".join(f'<tr><td><a href="../../category/{tag}/">{escape(words[f"tag.{tag}"])}</a></td>' + "".join(f"<td>{'-' if n is None else f'{exp(n - top):.2f}×'}</td>" for n, top in zip(row, tops, strict=True)) + "</tr>" for tag, row in rows.items())
    return f"<h1>{escape(words[f'cat.{question}'])}</h1><p>How many times behind the best approach each one is, as the geometric mean of its languages.</p><table><tr><th></th>{head}</tr>{body}</table>"


def workout(data, job):
    """One program for anyone without JavaScript: everybody in their best skin, best first. Nobody times a chore, so there the code counts."""
    timed = job not in data["chores"]
    done = [(f, (skin["more"]["jobs"][job][0] if timed else f["source"]["programs"].get(job)) if (skin := f["skins"][0]).get("more") else None) for f in data["fighters"]]
    rows = "".join(f'<tr><td>{n}</td><td><a href="../../fighter/{f["id"]}/">{escape(f["name"])}</a></td><td>{best:.2f} ms</td></tr>' if timed else f'<tr><td>{n}</td><td><a href="../../fighter/{f["id"]}/">{escape(f["name"])}</a></td><td>{best}</td></tr>'
                   for n, (f, best) in enumerate(sorted((r for r in done if r[1] is not None), key=lambda r: r[1]), 1))
    return f"<h1>{job}</h1><p>{escape(roster.WORDS[f'job.{job}'])}</p><table><tr><th>#</th><th>Language</th><th>{roster.WORDS['page.job.warm' if timed else 'page.job.tokens']}</th></tr>{rows}</table>"


def shell(path, title, about, text, scripts, up=None, **tags):
    """One page of the game. They differ in what other sites read and in what is there without JavaScript. The script draws the rest."""
    up = "../" * path.count("/") if up is None else up
    fonts = "\n".join(f'<link rel="preload" href="{up}assets/{f}.woff2" as="font" type="font/woff2" crossorigin>' for f in FONTS)
    css, app, early, data = scripts
    return f"""<!doctype html>
<html lang="en" data-stage="0">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)}</title>
{share.tags(title, about, path, **tags)}
{share.ICON.format(up)}
<style>{colors()}{BAR.replace("url(", f"url({up}")}</style>
<link rel="preload" href="{up}{css}" as="style">
{fonts}
<script defer src="{up}{data}"></script>
<script defer src="{up}{app}</script>
<script>{early}</script>
</head>
<body>
<div id="app"><div class="boot"><header>Compiler<b>Bench</b></header><noscript>{text}</noscript></div></div>
<link rel="stylesheet" href="{up}{css}">
</body>
</html>
"""


def script(data):
    """The numbers every page shares."""
    return "window.CompilerBenchData=" + json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n"


def game(measured):
    """{path: what is in it} for every address web/src/lib/address.ts knows, and the numbers they share."""
    data, words = roster.data(measured), roster.WORDS
    numbers = script(data)
    # These addresses start at the site, not at the page: web/src/lib/files.ts.
    app = f"""{stamp('app.js')}" data-ring="{stamp('ring.js')}" data-sound="{stamp('sound.js')}" data-colours="{stamp('colours.js')}" data-words="{stamp('words/*.js')}" data-code="{snippets.address()}">"""
    scripts = stamp("app.css"), app, (SITE / "assets/early.js").read_text().strip(), f"assets/{NUMBERS}?v={sha256(numbers.encode()).hexdigest()[:10]}"
    ladder, count = plain(data), len(data["ladder"])
    names = {s["id"]: f["name"] for f in data["fighters"] for s in f["skins"]}
    first = f"{names[data['ladder'][0]['skin']]} leads with {data['ladder'][0]['score']}." if count else words["rank.empty"]
    out = {f"assets/{NUMBERS}": numbers}

    def add(path, name, about, text=ladder, **tags):
        out[f"{path}index.html"] = shell(path, f"{name} | CompilerBench" if name else TITLE, about, text, scripts, **tags)

    add("", "", f"{count} languages, six rounds, {sum(h is not None for h in data['holders'])} belts taken. Pick your fighter.", kind=share.GAME)
    add("rankings/", words["rank.title"], f"{count} languages fought each other over six rounds. {first}" if count else first)
    for axis, holder in zip(data["axes"], data["holders"], strict=True):
        about = words[f"axis.{axis['id']}.about"]
        add(f"rankings/{axis['id']}/", words[f"axis.{axis['id']}"], f"{names[holder]} holds this belt. {about}" if holder else f"Nobody holds this belt. {about}")
    used = {tag: league(data, tag) for tags in data["tags"].values() for tag in tags if any(tag in s["tags"] for f in data["fighters"] for s in f["skins"])}
    add("category/", words["cat.title"], words["cat.pitch"], "<h1>Categories</h1><ul>" + "".join(f'<li><a href="{tag}/">{escape(words[f"tag.{tag}"])}</a>: {len(rows)}</li>' for tag, rows in used.items()) + "</ul>")
    for tag, rows in used.items():
        top, score = rows[0]
        who = f"{top['name']} leads {len(rows)} languages." if score >= 0 and len(rows) > 1 else f"{top['name']} has this one to itself." if len(rows) == 1 else f"{len(rows)} languages, no numbers yet."
        add(f"category/{tag}/", words[f"tag.{tag}"], f"{words[f'tag.{tag}.about']} {who}", corner(data, tag))
    jobs = [*(job for group in data["groups"].values() for job in group), *data["chores"]]
    add("program/", words["page.jobs"], words["prog.pitch"], f"<h1>{escape(words['page.jobs'])}</h1><ul>" + "".join(f'<li><a href="{job}/">{job}</a>: {escape(words[f"job.{job}"])}</li>' for job in jobs) + "</ul>")
    for job in jobs:
        add(f"program/{job}/", job, f"{words[f'job.{job}'].capitalize()}. Who did it best, and how did they write it?", workout(data, job))
    for question in data["tags"]:
        add(f"compare/{question}/", words[f"cat.{question}"], f"{words[f'cat.{question}.about']} Every answer against the others, over six rounds.", compared(data, question))
    add("rules/", words["rules.title"], words["rules.pitch"])
    for f in data["fighters"]:
        home = f"fighter/{f['id']}/"
        for ident in dict.fromkeys((f["id"], *(s["id"] for s in f["skins"]))):
            # A skin has an address of its own, and it is the same page with that skin on.
            add(f"fighter/{ident}/", f["name"], pitch(f, data), card(f, data), home=home, star=(f["id"], f["name"], any("loads" in s for s in f["skins"])))
    # Who fights is part of the address too. Search engines only need the arena itself.
    fight = {"kind": share.GAME, "home": ""}
    bell = "Six rounds, and every hit is a measured number. Who goes down?"
    for a in data["fighters"]:
        add(f"fight/{a['id']}/", words["title.fight"].format(one=a["name"], two="?"), f"{a['name']} is in the ring and takes on anybody. {bell}", NO_SCRIPT, card=f"fight/{a['id']}/?card", star=(a["id"], a["name"]), **fight)
        for b in data["fighters"]:
            if a is not b:
                path = f"fight/{a['id']}-vs-{b['id']}/"
                add(path, words["title.fight"].format(one=a["name"], two=b["name"]), bell, NO_SCRIPT, card=f"{path}?card", **fight)
    # GitHub Pages shows this one for every other address, at any depth: two skins in the ring, or a language that left.
    out["404.html"] = shell("", TITLE, first, ladder, scripts, up=urlsplit(share.address()).path)
    return out


def site(measured):
    """Every file that is written from the numbers."""
    return {**game(measured), "results/index.html": report.build(measured)}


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


def share_files(to, measured):
    """Songs, pictures, programs and the raw numbers: what a page loads or links to and Vite doesn't build."""
    for name in SHARED:
        (to / name).parent.mkdir(parents=True, exist_ok=True)
        if (DOCS / name).is_dir():
            shutil.copytree(DOCS / name, to / name, dirs_exist_ok=True)
        else:
            shutil.copy2(DOCS / name, to / name)
    snippets.write(to)
    (to / "data").mkdir(exist_ok=True)
    (to / "data/numbers.json").write_text(json.dumps(measured, separators=(",", ":")) + "\n")


def live(path=None, to=bench.ROOT / ".work" / "dev"):
    """What pnpm dev needs from here. Vite has the rest, so this works without a build."""
    measured = json.loads(path.read_text()) if path else roster.published()
    numbers, results = script(roster.data(measured)), report.build(measured)
    share_files(to, measured)
    for name, text in ((f"assets/{NUMBERS}", numbers), ("results/index.html", results)):
        (to / name).parent.mkdir(parents=True, exist_ok=True)
        (to / name).write_text(text)
    return 0


def preview(path, to=bench.ROOT / ".work" / "local"):
    """The whole site with the numbers from one file, in a folder of its own. Nothing in site/ changes."""
    measured = json.loads(path.read_text())
    pages = site(measured)
    shutil.copytree(SITE / "assets", to / "assets", dirs_exist_ok=True)
    share_files(to, measured)
    for name, text in pages.items():
        (to / name).parent.mkdir(parents=True, exist_ok=True)
        (to / name).write_text(text)
    print(f"Open {to / 'index.html'}")
    return 0


def render(check=False):
    measured = roster.published()
    files = {SITE / name: text for name, text in site(measured).items()}
    stale = [(path, text) for path, text in (*files.items(), readme(measured)) if not path.exists() or path.read_text() != text]
    gone = [path for folder in ("category", "compare", "fight", "fighter", "program", "rankings", "rules") for path in (SITE / folder).rglob("index.html") if path not in files]
    names = [str(path.relative_to(bench.ROOT)) for path, _ in stale] + [f"{path.relative_to(bench.ROOT)} (nobody needs it any more)" for path in gone]
    some = ", ".join(names[:3]) + (f" and {len(names) - 3} more" if len(names) > 3 else "")
    if not check:
        for path, text in stale:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text)
        for path in gone:  # its language left
            path.unlink()
            path.parent.rmdir()
        share_files(SITE, measured)
    print("The pages and the README are up to date." if not names else f"Out of date: {some}. Run python3 arena.py render." if check else f"Brought up to date: {some}.")
    return int(check and bool(names))
