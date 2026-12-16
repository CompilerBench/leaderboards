"""Build and render portable, accessible trend panels from verified cohorts."""
from html import escape
import math
import statistics

import admission
import history
from compilerbench import ranking, runner, versions

CSS="""
:root{--trend:#8ee6bd;--other:#b6c8ff;--plot:#0d1923;--plot-axis:#9ab0bd}
body{background:radial-gradient(ellipse at top right,#193348 0,transparent 38rem),var(--bg)}
.hero .kicker{color:#b4ffdf}.hero h1{font-weight:820}
.context-stack{display:grid;gap:.85rem;margin:0 0 1.5rem}
.context-stack .cohort{margin:0}.context-stack .new-cohort{border-color:#457b68;
background:linear-gradient(135deg,#142e35,#111f2a)}
.card{border-radius:1.05rem;background:linear-gradient(188deg,#152734,#111f2a 42%)}
.card-head{display:flex;gap:.45rem;flex-wrap:wrap}.trend-label{color:var(--trend)}
.chart-stack{padding:.7rem 0 .25rem}.chart-stack label{font-size:.77rem}.chart-stack select{
font-size:.82rem;min-height:2.75rem}.chart-panel{margin:.65rem 0 .8rem;padding:.66rem;
background:var(--plot);border:1px solid #385264;border-radius:.77rem}
.chart-panel figcaption{margin-bottom:.25rem;font-size:.82rem;color:var(--muted)}
.chart-panel figcaption strong{color:var(--ink)}.chart-panel svg{width:100%;height:auto;display:block;
overflow:visible}.chart-panel svg text{fill:var(--plot-axis);font:14px system-ui,sans-serif}
.chart-panel svg .unit-label{fill:var(--ink);font-weight:650}
.axis-grid{stroke:#364e61;stroke-width:1}.axis-baseline{stroke:#61798b;stroke-width:1}
.trace-line{fill:none;stroke:var(--trend);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.trace-dot{fill:var(--trend);stroke:var(--plot);stroke-width:2.5}.trace-dot.other{fill:var(--other)}
.chart-point{outline:none;cursor:pointer}.chart-point:focus .trace-dot,.chart-point:hover .trace-dot{
stroke:white;stroke-width:3.5}.dot-hit{fill:transparent}.gap-label{fill:var(--amber)!important}
.chart-meta{font-size:.78rem;color:var(--muted);margin:.22rem 0 .35rem}
.chart-selected{font-variant-numeric:tabular-nums;font-size:.87rem;color:var(--ink);display:block;
min-height:2rem;margin:.24rem 0}.chart-panel details{font-size:.83rem}.chart-panel summary{padding:.18rem 0}
.chart-table{font-size:.83rem}.chart-table th,.chart-table td{padding:.3rem .18rem;vertical-align:top}
.chart-version{font-size:.78rem;color:var(--muted)}.entry-label{font-weight:750}
.trend-empty{font-size:.82rem;color:var(--muted);margin:.6rem 0 0}
@media(max-width:42rem){.chart-panel{padding:.5rem}.chart-panel svg text{font-size:16px}
.chart-table{font-size:.78rem}.chart-legend{font-size:.76rem}}
"""

JS="""
(function () {
  "use strict";
  for (const stack of document.querySelectorAll('.chart-stack')) {
    const cohort = stack.querySelector('[data-choose-cohort]');
    const panels = Array.from(stack.querySelectorAll('[data-chart-panel]'));
    if (cohort) {
      cohort.parentElement.hidden = false;
      const reveal = () => {
        for (const panel of panels) panel.hidden = panel.dataset.chartPanel !== cohort.value;
      };
      cohort.addEventListener('change', reveal);
      reveal();
    }
    for (const panel of panels) {
      const release = panel.querySelector('[data-choose-release]');
      const message = panel.querySelector('[data-chart-output]');
      const points = Array.from(panel.querySelectorAll('[data-chart-point]'));
      if (release) release.parentElement.hidden = false;
      function select(point) {
        if (!point) return;
        message.textContent = point.dataset.tip;
        if (release) release.value = point.dataset.chartPoint;
      }
      for (const point of points) {
        point.setAttribute('tabindex', '0');
        point.setAttribute('role', 'button');
        point.addEventListener('focus', () => select(point));
        point.addEventListener('click', () => select(point));
        point.addEventListener('pointerenter', () => select(point));
        point.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            select(point);
          }
        });
      }
      if (release) release.addEventListener('change', () => select(points.find(x => x.dataset.chartPoint === release.value)));
    }
  }
}());
"""

def h(value):
    return escape(str(value),quote=True)

def value_fmt(x,unit):
    if x is None:
        return "—"
    if unit=="bytes":
        return f"{x:,.0f}"
    if unit=="%":
        return f"{x:g}"
    if abs(x)<1:
        return f"{x:.3f}"
    if abs(x)>=1000:
        return f"{x:,.1f}"
    return f"{x:.2f}"

def metric(board,row):
    return 100.0 if board["metric"]=="check" else ranking.metric_value(row,board["metric"])

def summarize(family,version,values,key):
    point={"family":family,"version":version,"value":None,"range":None,"ci95":None,"count":len(values)}
    if not values:
        return point
    point["value"]=statistics.median(values)
    point["range"]=[min(values),max(values)]
    if len(values)>=ranking.MIN_ROUNDS:
        point["ci95"]=list(ranking.interval(values,key,resamples=1000))
    return point

def prepare(report,raw,history_data=None,archives=None):
    by_id={b["id"]:b for b in report["boards"] if b["status"]!="planned"}
    answer={}
    old_entries=report["entries"]
    original_values={
        e:[row["scenarios"] for row in raw["runs"] if row["entry"]==e] for e in old_entries}
    old="pilot-"+report.get("raw_sha256","unknown")[:12]
    for key,board in by_id.items():
        unit="%" if board["unit"]=="checks" else board["unit"]
        by_entry={item["entry"]:item for item in board["rows"]}
        series=[]
        for e,tool in old_entries.items():
            ver=versions.observed_version(tool["version"]) or tool["version"]
            family=tool["label"]
            eligible=by_entry[e]["eligible"]
            values=[metric(board,item[board["scenario"]]) for item in original_values[e]] if eligible else []
            series.append({"id":e,"family":family,"points":[summarize(family,ver,values,f"{old}:{key}:{e}")]})
        answer[key]={"unit":unit,"direction":board["direction"],
                     "cohorts":[{"id":old,"label":"Original GCC / Clang cross-compiler pilot",
                                 "description":"Same-source C, independent capture. Different compilers never share a line.",
                                 "series":series,"pairs":[]}]}
    if history_data:
        frozen=freeze_campaign(history_data)
        archives=[{"snapshot":frozen,"verified_now":True,"entry":None},*(archives or [])]
    return merge_archives(answer,archives)


def merge_archives(answer,archives):
    for item in archives or []:
        frozen=item["snapshot"]
        for key,board in frozen["boards"].items():
            if key not in answer:
                continue
            panel=dict(board["panel"],unit=board["unit"],direction=board["direction"])
            if len(archives or [])>1:
                panel["label"]+=" · "+frozen["started_utc"][:10]+" · "+frozen["cohort"][4:12]
            if not item["verified_now"]:
                pin=item["entry"]["source_commit"][:12]
                panel["label"]+=" · archived protocol"
                panel["description"]+=f" Archived at source {pin}; current reader verifies hashes, not the old oracle."
                panel["description"]+=" Frozen fixture: "+board["contract"]["description"]
            answer[key]["cohorts"].insert(0,panel)
    return answer

def freeze_campaign(history_data):
    """Derive a standalone snapshot from the pinned source protocol and roster."""
    checks=history.validate(history_data)
    sid=history_data["cohort"]
    version_slots=history.slots_for(history_data)
    catalog=admission.catalog()
    active=[b for b in catalog["boards"] if b.get("status")!="planned"]
    campaigns={v:[run["scenarios"] for run in history_data["runs"] if run["entry"]==v] for v in version_slots}
    boards={}
    for board in active:
        key=board["id"]
        values={}
        points=[]
        for ver,runs in campaigns.items():
            rows=[item[board["scenario"]] for item in runs]
            if rows and len(rows)==history_data["round_count"] and all(
                item["diagnostics"]["status"]=="ok" and row["status"]=="ok" for item,row in zip(runs,rows)):
                measured=[metric(board,item) for item in rows]
                if all(x>0 for x in measured):
                    values[ver]=measured
            p=summarize("GCC",ver,values.get(ver,[]),f"{sid}:{key}:{ver}")
            p["reason"]=None if ver in values else "No qualified data" if runs else "Not measured in this cohort"
            points.append(p)
        pairs=[]
        if board["direction"]!="check":
            for a,b in zip(version_slots,version_slots[1:]):
                if a in values and b in values and versions.version_key(a)!=versions.version_key(b):
                    pairs.append(ranking.pair_evidence(a,b,values[a],values[b],f"{sid}:{key}",board["direction"]))
        panel={"id":sid,"label":"GCC version history · same-host campaign",
               "description":f'{history_data["round_count"]} interleaved rounds on one pinned logical CPU; '
                             "same source, optimization flags, linker and target runtime.",
               "series":[{"id":sid+":gcc","family":"GCC","points":points}],"pairs":pairs}
        unit="%" if board["unit"]=="checks" else board["unit"]
        boards[key]={"contract":board,"unit":unit,"direction":board["direction"],"panel":panel}
    receipt={"schema":1,"cohort":sid,"method":history_data["method"],"adapter":history_data["adapter"],
            "version_slots":version_slots,"measured_versions":sorted(history_data["entries"],key=versions.version_identity_key),
            "rounds":history_data["round_count"],"started_utc":history_data["started_utc"],"checks":checks,
            "fingerprints":history_data["fingerprints"],"source_variants":history_data["source_variants"],
            "boards":boards}
    if "campaign_fingerprints" in history_data:
        receipt["campaign_fingerprints"]=history_data["campaign_fingerprints"]
    return receipt


def connected_segments(points):
    # A missing point, a duplicate precedence level (different package builds),
    # or a new comparison contract breaks the path.
    current=[]
    for p in points:
        if p["value"] is None:
            if len(current)>1:
                yield current
            current=[]
            continue
        if current and (p.get("comparison")!=current[-1].get("comparison") or
                        versions.version_key(p["version"])==versions.version_key(current[-1]["version"])):
            if len(current)>1:
                yield current
            current=[]
        current.append(p)
    if len(current)>1:
        yield current

def render_panel(panel,unit,direction):
    points=[dict(p,series=series["id"],comparison=panel["id"]+":"+series["id"])
            for series in panel["series"] for p in series["points"]]
    values=[p for p in points if p["value"] is not None]
    desc=f"{panel['description']} "
    desc+=f"Vertical axis: {unit}. "
    desc+=("Lower is better." if direction=="lower" else "Higher is better." if direction=="higher"
           else "Independent check coverage, not a speed rank.")
    svg=""
    if values:
        width,height=480,190
        left,right,top,bottom=75,454,20,151
        plot_values=[x for p in values for x in (p["ci95"] or [p["value"]])]
        lo,hi=min(plot_values),max(plot_values)
        pad=max((hi-lo)*.13,abs(hi)*.018,.0001)
        lo=max(0,lo-pad)
        hi=min(100,hi+pad) if unit=="%" else hi+pad
        for k,p in enumerate(points):
            p["x"]=left+(right-left)*(k/(len(points)-1) if len(points)>1 else .5)
            if p["value"] is not None:
                p["y"]=bottom-(bottom-top)*(p["value"]-lo)/(hi-lo)
            p["point_id"]=str(k)
        out=[f'<svg viewBox="0 0 {width} {height}" role="group" aria-label="{h(panel["label"])}">',
             f'<title>{h(panel["label"])}</title>']
        for i in range(4):
            y=top+(bottom-top)*i/3
            v=hi-(hi-lo)*i/3
            out.append(f'<line class="axis-grid" x1="{left}" x2="{right}" y1="{y:.2f}" y2="{y:.2f}"/>'
                       f'<text x="{left-7}" y="{y+4:.2f}" text-anchor="end">{h(value_fmt(v,unit))}</text>')
        out.append(f'<line class="axis-baseline" x1="{left}" x2="{right}" y1="{bottom}" y2="{bottom}"/>')
        for series in panel["series"]:
            ps=[p for p in points if p["series"]==series["id"]]
            if len(ps)>1:
                for segment in connected_segments(ps):
                    coords=" ".join(f'{p["x"]:.2f},{p["y"]:.2f}' for p in segment)
                    out.append(f'<polyline class="trace-line" points="{coords}"/>')
        for i,p in enumerate(points):
            ver=p["version"].split("+",1)[0]
            axis=p["family"]+" "+ver if len(panel["series"])>1 else ver
            # The full release identity is always in focus text and the table.
            if len(points)<=6 or i in (0,len(points)-1) or not i%max(1,math.ceil(len(points)/6)):
                out.append(f'<text x="{p["x"]:.2f}" y="{bottom+23}" text-anchor="middle">{h(axis)}</text>')
            if p["value"] is None:
                out.append(f'<text class="gap-label" x="{p["x"]:.2f}" y="{bottom-8}" text-anchor="middle">gap</text>')
                continue
            tip=f'{p["family"]} {p["version"]}: {value_fmt(p["value"],unit)} {unit} ({p["count"]} verified).'
            if p["ci95"]:
                tip+=f' 95% interval {value_fmt(p["ci95"][0],unit)}–{value_fmt(p["ci95"][1],unit)} {unit}.'
                y1=bottom-(bottom-top)*(p["ci95"][0]-lo)/(hi-lo)
                y2=bottom-(bottom-top)*(p["ci95"][1]-lo)/(hi-lo)
                out.append(f'<line stroke="var(--trend)" opacity=".6" x1="{p["x"]:.2f}" x2="{p["x"]:.2f}" y1="{y1:.2f}" y2="{y2:.2f}"/>')
            other=" other" if p["family"]!="GCC" else ""
            out.append(f'<g class="chart-point" data-chart-point="{p["point_id"]}" data-tip="{h(tip)}" aria-label="{h(tip)}">'
                       f'<title>{h(tip)}</title><circle class="dot-hit" cx="{p["x"]:.2f}" cy="{p["y"]:.2f}" r="19"/>'
                       f'<circle class="trace-dot{other}" cx="{p["x"]:.2f}" cy="{p["y"]:.2f}" r="6"/></g>')
        svg="\n".join([*out,"</svg>"])
    picker=""
    if values:
        opts="".join(f'<option value="{p["point_id"]}">{h(p["family"]+" "+p["version"])}</option>' for p in values)
        picker='<label hidden>Inspect a release<select data-choose-release><option value="">Select a measured release</option>'+opts+'</select></label>'
    table=['<details><summary>Values and evidence</summary><table class="chart-table">'
           '<thead><tr><th scope="col">Release</th><th scope="col">Median</th><th scope="col">Verified</th></tr></thead><tbody>']
    for p in points:
        ver=f'<span class="entry-label">{h(p["family"])}</span><br><span class="chart-version">{h(p["version"])}</span>'
        val=h(value_fmt(p["value"],unit)+" "+unit) if p["value"] is not None else h(p.get("reason") or "No qualified data")
        if p["ci95"]:
            val+=f'<br><span class="chart-version">95%: {h(value_fmt(p["ci95"][0],unit))}–{h(value_fmt(p["ci95"][1],unit))}</span>'
        table.append(f'<tr><th scope="row">{ver}</th><td>{val}</td><td>{p["count"]}</td></tr>')
    table+=["</tbody></table>"]
    for p in panel["pairs"]:
        if p["ci95"]:
            status={"a-leads":"older release leads","b-leads":"newer release leads",
                    "practically-equivalent":"practically equivalent","inconclusive":"inconclusive"}[p["status"]]
            text=(f'{p["a"]} ÷ {p["b"]}: {p["median_ratio"]:.3f}× '
                  f'(paired 95% {p["ci95"][0]:.3f}–{p["ci95"][1]:.3f}×); {status}.')
            table.append(f'<p class="chart-meta">{h(text)}</p>')
    table.append("</details>")
    body=svg or '<p class="trend-empty">No qualified observations in this cohort.</p>'
    return (f'<figure class="chart-panel" data-chart-panel="{h(panel["id"])}">'
            f'<figcaption><strong>{h(panel["label"])}</strong><br>{h(desc)}</figcaption>{body}{picker}'
            f'<output class="chart-selected" data-chart-output aria-live="polite"></output>{"".join(table)}</figure>')

def render(board,charts):
    if not charts:
        if board.get("status")=="planned":
            return '<p class="trend-empty">No version history. This benchmark has not been run.</p>'
        return ""
    panels=charts["cohorts"]
    options="".join(f'<option value="{h(p["id"])}">{h(p["label"])}</option>' for p in panels)
    switch=(f'<label hidden>Evidence cohort<select data-choose-cohort>{options}</select></label>'
            if len(panels)>1 else "")
    return '<section class="chart-stack" aria-label="Version history">'+switch+"".join(
        render_panel(p,p.get("unit",charts["unit"]),p.get("direction",charts["direction"])) for p in panels)+"</section>"

