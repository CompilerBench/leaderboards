"""Deterministic renderer. The static HTML works even without JavaScript."""
from __future__ import annotations
from html import escape
import json
from pathlib import Path
import re

import admission
import preview_compare
from compilerbench import campaigns, charts, publication, ranking, runner, versions

CSS = """
:root{color-scheme:dark;--bg:#0a131b;--card:#111f2a;--ink:#edf5f8;--muted:#aec2ce;
--border:#324b59;--teal:#9ae8cf;--amber:#ffd8a5;--code:#c4d9f0;font:16px/1.55 system-ui,sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink)}
[hidden]{display:none!important}a{color:var(--teal);text-underline-offset:.22em}
a:hover{color:white}a:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible{
outline:3px solid var(--teal);outline-offset:4px}h1,h2,h3,h4,p{margin-top:0}
h1{font-size:clamp(2.7rem,8vw,5.4rem);line-height:1;letter-spacing:-.065em;margin-bottom:1.15rem}
h2{font-size:1.72rem;line-height:1.2;letter-spacing:-.025em}
h3{margin-bottom:.35rem}h4{font-size:1.12rem;line-height:1.3;margin:.35rem 0 .45rem}
code,.mono{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--code)}
.container{width:min(100% - 2.2rem,72rem);margin:auto}.top{display:flex;justify-content:space-between;
align-items:center;gap:.9rem;flex-wrap:wrap;padding:1rem 0;border-bottom:1px solid var(--border)}
.topnav{display:flex;gap:1.1rem;flex-wrap:wrap}.brand{font-weight:800;letter-spacing:.015em}
.hero{padding:3.5rem 0 1.5rem}.kicker{text-transform:uppercase;color:var(--teal);
letter-spacing:.13em;font-weight:800;font-size:.77rem}.lede{font-size:1.17rem;max-width:46rem;color:var(--muted)}
.stats{display:flex;flex-wrap:wrap;gap:.75rem;margin:1.4rem 0}
.stat,.pill{border:1px solid var(--border);border-radius:999px;padding:.3rem .75rem;color:var(--muted)}
.stat strong{color:var(--ink)}.cohort,.method{padding:1.1rem 1.2rem;border:1px solid var(--border);
border-radius:1rem;background:var(--card);margin-bottom:1.6rem;overflow-wrap:anywhere}
.cohort p:last-child,.method p:last-child{margin-bottom:0}
.filters{margin-bottom:1.1rem;display:grid;grid-template-columns:minmax(0,2fr) 1fr 1fr;gap:.7rem}
label{display:block;color:var(--muted);font-size:.9rem}input,select{width:100%;
margin-top:.2rem;background:var(--card);border:1px solid var(--border);color:var(--ink);
padding:.65rem;border-radius:.55rem;font:inherit;min-height:2.65rem}
#results-count{color:var(--muted);min-height:1.55rem;font-size:.9rem}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}
.group{margin:1.6rem 0}.card{background:var(--card);border:1px solid var(--border);border-radius:1rem;
padding:1rem 1.1rem;min-width:0;overflow-wrap:anywhere}.card:target{outline:2px solid var(--teal);outline-offset:3px}
.card h4 a{text-decoration:none;color:var(--ink)}.card h4 a:hover{text-decoration:underline}.pill{display:inline-block;
font-size:.72rem;text-transform:uppercase;font-weight:750;letter-spacing:.035em}
.pilot{color:var(--teal)}.planned{color:var(--amber)}.body,.meta{color:var(--muted);font-size:.91rem}.body{margin-bottom:.7rem}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;margin:.7rem 0}th,td{
text-align:left;padding:.44rem .3rem;border-bottom:1px solid var(--border)}
td.right,th.right{text-align:right}thead th{font-size:.78rem;color:var(--muted)}.decision{font-size:.91rem;margin:.8rem 0 .4rem}
.inline-links{display:flex;gap:.55rem 1.1rem;flex-wrap:wrap}.caps{font-size:.8rem;text-transform:uppercase;letter-spacing:.1em}
details summary{cursor:pointer;color:var(--teal)}details p{margin:.4rem 0}
footer{margin:2rem 0;padding:1rem 0;border-top:1px solid var(--border);color:var(--muted)}
@media(max-width:42rem){.container{width:calc(100% - 1.5rem)}.hero{padding:2.45rem 0 1rem}
.cards{grid-template-columns:1fr}.filters{grid-template-columns:repeat(2,minmax(0,1fr))}
.filters label:first-child{grid-column:1/-1}.topnav{gap:.7rem}.card{padding:.9rem}h2{font-size:1.45rem}}
"""
JS = """
(function () {
  "use strict";
  const form = document.querySelector('.filters');
  const search = document.getElementById('find-board');
  const scope = document.getElementById('coverage-filter');
  const group = document.getElementById('category-filter');
  const cards = Array.from(document.querySelectorAll('article[data-coverage]'));
  const groups = Array.from(document.querySelectorAll('.group'));
  const live = document.getElementById('results-count');
  form.hidden = false;
  function filter() {
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    for (const item of cards) {
      const show = (!q || item.textContent.toLowerCase().includes(q))
        && (scope.value === 'all' || item.dataset.coverage === scope.value)
        && (!group.value || item.dataset.group === group.value);
      item.hidden = !show;
      if (show) visible++;
    }
    for (const item of groups) item.hidden = !item.querySelector('article:not([hidden])');
    live.textContent = visible ? 'Showing ' + visible + ' of ' + cards.length + ' boards.'
      : 'No matching board. Try another query or reset the filters.';
  }
  form.addEventListener('input', filter);
  form.addEventListener('change', filter);
  form.addEventListener('submit', (event) => event.preventDefault());
  function revealAnchor() {
    const raw = window.location.hash.substring(1);
    const target = document.getElementById(raw);
    if (target && target.matches('article') && target.hidden) {
      search.value = '';
      group.value = '';
      scope.value = 'all';
      filter();
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealAnchor);
  filter();
  revealAnchor();
}());
"""


def html(value):
    return escape(str(value), quote=True)


def format_value(value, unit):
    if value is None:
        return "—"
    if unit == "bytes":
        return f"{value:,.0f}"
    if value < 1:
        return f"{value:.3f}"
    if value >= 1000:
        return f"{value:,.1f}"
    return f"{value:.2f}"


def comparison_label(board, report):
    if board["status"] == "checks":
        return "Verified check; not a performance ranking."
    if board.get("leader"):
        return report["entries"][board["leader"]]["label"] + " leads in this pilot."
    evidence = [p["status"] for p in board.get("pairwise", [])]
    if evidence and all(x == "practically-equivalent" for x in evidence):
        return "Practically equivalent within 2%."
    if evidence and all(x == "insufficient" for x in evidence):
        return "Too few paired samples to rank."
    if not evidence:
        return "No eligible paired comparison."
    return "No separated leader: evidence is inconclusive."


def board_card(board, report):
    planned = board["status"] == "planned"
    ident, group = (html(board[k]) for k in ("id", "group"))
    coverage = "planned" if planned else "evidence"
    pill = "Not yet measured" if planned else ("Verified fixture" if board["status"] == "checks" else "Same-host pilot")
    out = [f'<article class="card" id="{ident}" data-coverage="{coverage}" data-group="{group}">',
           f'<span class="pill {"planned" if planned else "pilot"}">{pill}</span>',
           f'<h4><a href="#{ident}">{html(board["title"])}</a></h4>',
           f'<p class="body">{html(board["description"])}</p>']
    if board["id"] in {b["id"] for b in report.get("publication_timeline",{}).get("official",[])}:
        out.append(f'<p class="timeline-board-link"><a href="?ct=official&amp;cb={ident}#compare">Compare by publication time</a></p>')
    out.append(charts.render(board, report.get("version_charts", {}).get(board["id"])))
    if planned:
        return "\n".join([*out, "</article>"])
    unit = board["unit"]
    label = "Validation" if unit == "checks" else f"Median ({html(unit)})"
    out += [f'<table aria-label="{html(board["title"])}"><thead><tr><th scope="col">Toolchain</th>'
            + f'<th scope="col" class="right">{label}</th><th scope="col" class="right">Valid</th>'
            + '</tr></thead><tbody>']
    for row in board["rows"]:
        name = report["entries"][row["entry"]]["label"]
        value = ("Pass" if row["eligible"] else "Not qualified") if unit == "checks" else format_value(row["median"], unit)
        msg = f'<div class="meta">{html(row["reason"])}</div>' if row["reason"] else ""
        out.append(f'<tr><th scope="row">{html(name)}{msg}</th><td class="mono right">{value}</td>'
                   + f'<td class="right">{row["verified"]}/{row["attempted"]}</td></tr>')
    out += ["</tbody></table>", f'<p class="decision"><strong>{html(comparison_label(board, report))}</strong></p>']
    pairs = board.get("pairwise", [])
    if any(pair["ci95"] for pair in pairs):
        out += ["<details><summary>Paired evidence</summary>"]
        for pair in pairs:
            if not pair["ci95"]:
                continue
            lo, hi = pair["ci95"]
            a = report["entries"][pair["a"]]["label"]
            b = report["entries"][pair["b"]]["label"]
            text = f"{a} ÷ {b}: {pair['median_ratio']:.3f}×, paired 95% interval {lo:.3f}–{hi:.3f}× ({pair['pairs']} rounds)."
            out.append(f"<p class=\"meta\">{html(text)}</p>")
        out.append("</details>")
    out.append("</article>")
    return "\n".join(out)


def build_index(report):
    boards = report["boards"]
    group_order = list(dict.fromkeys(x["group"] for x in boards))
    measured = [b for b in boards if b["status"] != "planned"]
    groups = []
    for i, group in enumerate(group_order):
        cards = "\n".join(board_card(b, report) for b in boards if b["group"] == group)
        groups.append(f'<section class="group" aria-labelledby="group-{i}"><h3 id="group-{i}">{html(group)}</h3>'
                      + f'<div class="cards">\n{cards}\n</div></section>')
    options = "".join(f'<option value="{html(group)}">{html(group)}</option>' for group in group_order)
    machine = report["machine"]
    revs = " · ".join(html(x["version"]) for x in report["entries"].values())
    timeline = report.get("version_campaigns", [])
    history_panel = ""
    if timeline:
        entries=[]
        for hist in reversed(timeline):
            labels=" · ".join(html(v.split("+",1)[0]) for v in hist["versions"])
            verification=("current oracle replay verified" if hist["verified_now"] else
                          "archived protocol; hash verified")
            source="https://github.com/CompilerBench/leaderboards/tree/"+hist["source_commit"]
            evidence="data/"+hist["raw_file"]
            entries.append(f'<li><strong>GCC {labels}</strong> · {hist["rounds"]} rounds · '
                           f'{html(hist["cohort"])}<br><span class="meta">{verification}</span> · '
                           f'<a href="{html(evidence)}">Raw data</a> · '
                           f'<a href="{html(source)}">Pinned source</a></li>')
        pending=report.get("registered_pending",[])
        pending_html=""
        if pending:
            listing=" · ".join(html(p["adapter"]+" "+p["version"]) for p in pending)
            pending_html=('<p class="meta"><strong>Registered; not in a measured cohort:</strong> '
                          +listing+'. These do not change historical lines.</p>')
        history_panel=('<aside class="cohort new-cohort" aria-label="Compiler version campaigns">'
                       '<p class="kicker">Verified compiler version history</p><ul>'
                       +"".join(entries)+'</ul>'+pending_html
                       +'<p class="inline-links"><a href="#clean-release-time">Explore a trend</a>'
                       '<a href="data/campaigns/index.json">Campaign hash index</a>'
                       '<a href="https://github.com/CompilerBench/leaderboards/blob/main/CONTRIBUTING.md">'
                       'Add a release or language</a></p></aside>')
    pilot_note = ""
    if report.get("original_pilot_verified_now") is False:
        pin=report["original_pilot_source"]
        pilot_note=('<p class="meta">Archived protocol. Hashes verified; the current oracle was not used. '
                    '<a href="https://github.com/CompilerBench/leaderboards/tree/'+html(pin)+'">Pinned original source</a></p>')
    pub=report.get("publication_timeline")
    pub_css,pub_js=publication.assets() if pub else ("","")
    timeline_ui=publication.markup(pub)
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CompilerBench | Independent compiler leaderboards</title>
<meta name="description" content="A catalog of independent, reproducible compiler leaderboards. No universal score.">
<style>{CSS}{charts.CSS}{pub_css}</style>
</head>
<body>
<header class="container top">
  <a class="brand" href="index.html">CompilerBench</a>
  <nav class="topnav" aria-label="Primary navigation">{'<a href="#compare">Compare by date</a>' if pub else ""}<a href="#boards">Version boards</a>
  <a href="#method">Method</a><a href="https://github.com/CompilerBench/leaderboards">Repository</a></nav>
</header>
<main class="container">
  <section class="hero" aria-labelledby="title">
    <p class="kicker">v0.2 · Evidence before rank</p><h1 id="title">CompilerBench</h1>
    <p class="lede">Separate leaderboards for how compilers build, what they produce, and how the result runs.
    Find the trade-offs that fit your work. There is no overall winner.</p>
    <div class="stats"><span class="stat"><strong>{len(boards)}</strong> boards</span>
      <span class="stat"><strong>{len(measured)}</strong> with evidence</span>
      <span class="stat"><strong>{len(boards) - len(measured)}</strong> planned</span></div>
  </section>
  <div class="context-stack">{history_panel}
  <aside class="cohort" aria-label="Original head-to-head cohort">
    <p class="kicker">Original head-to-head cohort · {report['rounds']} paired rounds</p>
    <p><strong>{revs}</strong><br>
      {html(machine["cpu_model"])} · Linux x86-64 · 1 pinned logical CPU · {report["checks"]["passed"]} verified observations</p>
    <p class="meta">Same-source C, same host. Shared cloud host, not an isolated reference machine. This pilot does not generalize to all programs.</p>
    <p class="inline-links"><a href="data/{html(report.get('primary_raw_file','c-native.json'))}">Raw observations</a><a href="data/report.json">Computed results</a>
      <a href="https://github.com/CompilerBench/leaderboards/blob/main/docs/PROTOCOL.md">Reproduction protocol</a></p>
{pilot_note}
  </aside></div>
  {timeline_ui}
  <section id="boards" aria-labelledby="boards-title">
    <h2 id="boards-title">Browse leaderboards</h2>
    <form class="filters" role="search" hidden>
      <label>Search boards<input id="find-board" type="search" placeholder="Try: edit, startup, Wasm"></label>
      <label>Coverage<select id="coverage-filter"><option value="all">All boards</option>
        <option value="evidence">With evidence</option><option value="planned">Planned</option></select></label>
      <label>Category<select id="category-filter"><option value="">All categories</option>{options}</select></label>
    </form>
    <p id="results-count" role="status" aria-live="polite"></p>
    {"".join(groups)}
  </section>
  <section id="method" class="method">
    <h2>Read the evidence</h2>
    <p><strong>Correctness gates every comparison.</strong> Valid inputs are checked independently;
    edited builds must match an independent fresh build. Wrong results, failures and gaps do not get a score.</p>
    <p>Cards display median measurements in a stable order. A leader needs at least {report["minimum_paired_rounds"]}
    paired rounds and a confidence interval beyond the 2% practical band. Inconclusive and practically equivalent are distinct.</p>
    <p>Version curves use absolute units. Each line connects only releases from the same comparison cohort.
    A missing or failed intermediate release breaks the line. A single result is one point.</p>
    <p>Raw capture SHA-256: <span class="mono">{html(report["raw_sha256"])}</span></p>
  </section>
</main>
<footer class="container">CompilerBench v0.2 · GitHub Pages static output · Captured {html(report["measurement_utc"][:10])} UTC</footer>
<script>{JS}{charts.JS}{pub_js}</script>
</body>
</html>
"""


def readme_summary(report):
    live = [x for x in report["boards"] if x["status"] != "planned"]
    lines = ["<!-- GENERATED: START -->",
             f"**{len(live)} boards with evidence · {len(report['boards']) - len(live)} planned · {report['rounds']} paired rounds.**",
             "", f"{report['checks']['passed']}/{report['checks']['observations']} observations passed; "
                 "same-source C, Linux x86-64, same host and one pinned logical CPU.", "",
             "| Board | GCC | Clang | Pilot decision |", "|---|---:|---:|---|"]
    for b in live:
        rows = {row["entry"]: row for row in b["rows"]}
        unit = b["unit"]
        cells = []
        for e in ("gcc", "clang"):
            value = rows[e]["median"]
            cells.append(("Pass" if rows[e]["eligible"] else "Not qualified") if unit == "checks"
                         else ("—" if value is None else f"{format_value(value, unit)} {unit}"))
        lines.append(f"| {b['title']} | {cells[0]} | {cells[1]} | {comparison_label(b, report)} |")
    if report.get("version_campaigns"):
        lines += ["", "**Version history** (each campaign is separate from the GCC/Clang table):"]
        for job in reversed(report["version_campaigns"]):
            release=" / ".join(job["versions"])
            lines += [f"- GCC {release}; {job['rounds']} interleaved rounds per release. "
                      f"[Raw campaign](docs/data/{job['raw_file']})."]
        lines += ["", "[Campaign index](docs/data/campaigns/index.json)"]
    lines += ["", "Raw observations: [c-native.json](docs/data/c-native.json) · "
              "Computed results: [report.json](docs/data/report.json)", "<!-- GENERATED: END -->"]
    return "\n".join(lines)


def render_site(input_data, site, check, no_readme):
    catalog = runner.read_json(runner.ROOT / "catalog.json")
    base=campaigns.directory(campaigns.INDEX)
    loaded=campaigns.load(campaigns.INDEX)
    published_pilot=campaigns.load_original(campaigns.INDEX)
    if Path(input_data).resolve()==(runner.ROOT/"docs/data/c-native.json").resolve() or Path(input_data).resolve()==(base/"c-native.json").resolve():
        baseline=published_pilot
        root=baseline["snapshot"]
        report=root["report"]
        report["original_pilot_source"]=baseline["entry"]["source_commit"]
        report["original_pilot_verified_now"]=baseline["verified_now"]
        original=root["charts"]
        if not baseline["verified_now"]:
            for board in original.values():
                for panel in board["cohorts"]:
                    panel["label"]+=" · archived protocol"
                    panel["description"]+=" Archive hashes verified; replay from the pinned source."
        raw_path=base/baseline["entry"]["raw_file"]
        primary="c-native.json"
    else:
        raw=runner.read_json(input_data)
        report=ranking.board_results(raw,catalog)
        report["raw_sha256"]=runner.digest_bytes(Path(input_data).read_bytes())
        original=charts.prepare(report,raw)
        raw_path=Path(input_data)
        primary="c-preview.json"
    report["primary_raw_file"]=primary
    report["version_charts"]=charts.merge_archives(original,loaded)
    timeline = []
    mentioned = set()
    for item in loaded:
        frozen,entry = item["snapshot"],item["entry"]
        mentioned.update((frozen["adapter"],v) for v in frozen["version_slots"])
        timeline.append({
            "cohort":entry["cohort"],"versions":frozen["measured_versions"],"version_slots":frozen["version_slots"],
            "rounds":frozen["rounds"],"observations":sum(frozen["checks"].values()),
            "raw_sha256":entry["raw_sha256"],"raw_file":entry["raw_file"],"source_commit":entry["source_commit"],
            "verified_now":item["verified_now"],
        })
    report["version_campaigns"] = timeline
    if timeline:
        recent = timeline[-1]
        report["version_campaign"] = {k:recent[k] for k in ("cohort","versions","rounds","observations","raw_sha256")}
    registered = versions.read_versions(runner.ROOT,admission.load_adapters())
    report["registered_pending"] = [{"adapter":a,"version":v} for a,v in
        sorted(set(registered)-mentioned,key=lambda item:(item[0],versions.version_identity_key(item[1])))]
    publications=publication.load()
    preview_capture=runner.read_json(preview_compare.DATA) if preview_compare.DATA.is_file() else None
    report["publication_timeline"]=publication.prepare(report,loaded,publications,preview_capture)
    site = Path(site)
    outputs = {site / "index.html": build_index(report),
               site / "data" / "report.json": json.dumps(report, sort_keys=True, indent=2, allow_nan=False) + "\n",
               site / ".nojekyll": ""}
    if raw_path.resolve() != (site / "data" / primary).resolve():
        outputs[site / "data" / primary] = raw_path.read_text()
    files={"campaigns/index.json",published_pilot["entry"]["raw_file"],published_pilot["entry"]["snapshot_file"]}
    for item in loaded:
        files.update((item["entry"]["raw_file"],item["entry"]["snapshot_file"]))
    files.add("publications.json")
    if preview_capture is not None:
        files.add("comparison-preview.json")
    for name in files:
        source=base/name
        dest=site/"data"/name
        if source.resolve()!=dest.resolve():
            outputs[dest]=source.read_text()
    if not no_readme:
        README = runner.ROOT / "README.md"
        old = README.read_text()
        marker = r"<!-- GENERATED: START -->[\s\S]*?<!-- GENERATED: END -->"
        if len(re.findall(marker, old)) != 1:
            raise ValueError("README generated summary marker must occur exactly once")
        outputs[README] = re.sub(marker, lambda _: readme_summary(report), old)
    for path, contents in outputs.items():
        if check:
            if not path.is_file() or path.read_text() != contents:
                raise ValueError(f"generated file out of date: {path}")
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(contents)
    print(f"{'Checked' if check else 'Rendered'} {len(report['boards'])} leaderboards ({site / 'index.html'})")

