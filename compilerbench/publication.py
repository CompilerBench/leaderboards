"""Build the date overlay without conflating measurements, publication, or protocols."""
from __future__ import annotations
from datetime import datetime, timedelta
from html import escape
import json
from pathlib import Path
import re
import statistics
import subprocess
import sys
from urllib.request import urlopen

import preview_compare
from compilerbench import ranking, runner

DATA=runner.ROOT/"docs/data/publications.json"
ASSETS=Path(__file__).resolve().with_name("assets")
REPO="CompilerBench/leaderboards"
UTC_ONLY=re.compile(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z")
REV=re.compile(r"[a-f0-9]{40}")
RAW_FILE=re.compile(r"(?:c-native|gcc-versions|campaigns/gcc-[a-f0-9]{16}\.raw)\.json")
FIELDS={"raw_sha256","raw_file","commit","published_at","deployment_id","status_id","run_id","job_id"}
DEFAULT="clean-release-time"


def parse(dt):
    result=datetime.fromisoformat(dt)
    if result.utcoffset()!=timedelta(0):
        raise ValueError("timeline dates must be in UTC")
    return result


def load(path=DATA):
    doc=runner.read_json(path)
    if doc["schema"]!=1 or doc["axis"]!="first-verified-pages-success":
        raise ValueError("unknown publication evidence format")
    found={}
    for receipt in doc["publications"]:
        if set(receipt)!=FIELDS or not UTC_ONLY.fullmatch(receipt["published_at"]) or \
                not RAW_FILE.fullmatch(receipt["raw_file"]) or not REV.fullmatch(receipt["commit"]) or \
                not ranking.sha(receipt["raw_sha256"]) or \
                not all(ranking.positive(receipt[k]) for k in ("deployment_id","status_id","run_id","job_id")):
            raise ValueError("invalid Pages publication receipt")
        parse(receipt["published_at"])
        if receipt["raw_sha256"] in found:
            raise ValueError("a raw capture may have only one first publication")
        found[receipt["raw_sha256"]]=receipt
    return found


def proof_url(receipt):
    return f'https://github.com/{REPO}/actions/runs/{receipt["run_id"]}/job/{receipt["job_id"]}'


def verify_sources(remote=False):
    rows=load()
    for sha,receipt in rows.items():
        ref=f'{receipt["commit"]}:docs/data/{receipt["raw_file"]}'
        confirmed=subprocess.check_output(["git","show",ref],cwd=runner.ROOT,timeout=15)
        if runner.digest_bytes(confirmed)!=sha:
            raise ValueError(f"public source commit does not match {receipt['raw_file']}")
        if remote:
            base=f'https://api.github.com/repos/{REPO}/deployments/{receipt["deployment_id"]}'
            with urlopen(base,timeout=18) as f:
                d=json.load(f)
            with urlopen(f'{base}/statuses/{receipt["status_id"]}',timeout=18) as f:
                s=json.load(f)
            if d["sha"]!=receipt["commit"] or d["environment"]!="github-pages" or s["state"]!="success" or \
                    s["created_at"]!=receipt["published_at"] or s["log_url"]!=proof_url(receipt):
                raise ValueError("public deployment receipt differs from its evidence")
        print(receipt["published_at"],receipt["raw_file"],proof_url(receipt))


def contender(language,compiler,version):
    # This ID is a filter/URL convenience, not a claim of cohort equivalence.
    stable="|".join((language,compiler,version))
    family=runner.digest_bytes("|".join((language,compiler)).encode())[:12]
    return {"id":runner.digest_bytes(stable.encode())[:12],"family_id":family,"language":language,"compiler":compiler,
            "version":version,"label":f"{compiler} {version}"}


def event_for(sha,measured,raw_file,receipts):
    p=receipts.get(sha)
    when=p["published_at"] if p else None
    if p and (p["raw_file"]!=raw_file or parse(when)<parse(measured)):
        raise ValueError("publication is for a different file or predates the measurement")
    return {"key":sha[:16],"date":when,"measured_at":measured,"raw":"data/"+raw_file,
            "proof":proof_url(p) if p else None}


def official(report,archived,receipts):
    # Independent capture -> independent lane. A CPU model string is not an
    # authenticated host identity, and does not certify inter-run ranking.
    meta={}
    if report["primary_raw_file"]=="c-native.json":
        sha=report["raw_sha256"]
        meta["pilot-"+sha[:12]]=event_for(sha,report["measurement_utc"],"c-native.json",receipts)
    for a in archived:
        entry=a["entry"]
        meta[entry["cohort"]]=event_for(entry["raw_sha256"],a["snapshot"]["started_utc"],entry["raw_file"],receipts)
    result=[]
    for board in report["boards"]:
        if board["status"]=="planned":
            continue
        source=report["version_charts"].get(board["id"])
        if not source:
            continue
        groups=[]
        for cohort in source["cohorts"]:
            event=meta.get(cohort["id"])
            if not event:
                continue  # Never project a local --data preview onto the official clock.
            declared=[]
            records=[]
            for series in cohort["series"]:
                for p in series["points"]:
                    # Both current ranked datasets are declared native C; future
                    # adapters must specify a real language on their own points.
                    entry=contender(p.get("language","C"),p["family"],p["version"])
                    declared.append(entry)
                    records.append({"series":entry["id"],"event":event["key"],
                                    "state":"measured" if p["value"] is not None else "gap","value":p["value"],
                                    "n":p["count"],"ci95":p["ci95"],"reason":p.get("reason")})
            groups.append({"id":cohort["id"],"title":cohort["label"],
                           "unit":cohort.get("unit",source["unit"]),"direction":cohort.get("direction",source["direction"]),
                           "events":[event],"series":declared,"observations":records})
        if groups:
            result.append({"id":board["id"],"title":board["title"],"description":board["description"],
                           "axis_events":list(meta.values()),"groups":groups})
    return result


def preview(data):
    preview_compare.qualify(data)
    events=[]
    observations=[]
    series={}
    for key,v in data["series"].items():
        series[key]=contender(v["language"],v["compiler"],v["version"])
    for i,raw in enumerate(data["events"]):
        when=parse(raw["recorded_utc"]).isoformat(timespec="milliseconds").replace("+00:00","Z")
        key="preview-"+str(i+1)
        events.append({"key":key,"date":when,"measured_at":raw["begun_utc"],"raw":"data/comparison-preview.json","proof":None})
        for ident,runs in raw["runs"].items():
            values=[ranking.metric_value(x,"wall_ms") for x in runs]
            observations.append({"series":series[ident]["id"],"event":key,"state":"measured","value":statistics.median(values),
                                 "n":len(values),"ci95":list(ranking.interval(values,key+ident,resamples=1000)),"reason":None})
    return [{"id":"preview-process-mix","title":"Same 8M-step integer mixer · process turnaround",
             "description":"C/GCC and JavaScript/Node.js on one pinned CPU. Fork through exit, including startup. "
                           "Two later captures each measured just one implementation to demonstrate honest carry-forward.",
             "groups":[{"id":"local-preview","title":"Matched single-host preview","unit":"ms","direction":"lower",
                        "events":events,"series":list(series.values()),"observations":observations}]}]


def prepare(report,archived,receipts,preview_data=None):
    stale=preview_data is not None and preview_data.get("fingerprints")!=preview_compare.fingerprints()
    return {"official":official(report,archived,receipts),
            "preview":preview(preview_data) if preview_data is not None and not stale else [],
            "preview_stale":stale,"default":DEFAULT}


def h(v):
    return escape(str(v),quote=True)


def static_table(title,groups,axis):
    lines=[]
    for group in groups:
        series={s["id"]:s for s in group["series"]}
        events={e["key"]:e for e in group["events"]}
        for row in group["observations"]:
            ev=events[row["event"]]
            s=series[row["series"]]
            sample=(f'{row["value"]:.3g} {group["unit"]}' if row["state"]=="measured"
                    else row["reason"] or "No qualified data")
            date=ev["date"] or "Unknown publication date"
            raw=h(ev["raw"])
            details=f'<a href="{raw}">Raw</a>'
            if ev["proof"]:
                details+=f' · <a href="{h(ev["proof"])}">Pages receipt</a>'
            lines.append(f'<tr><th scope="row">{h(s["language"])} · {h(s["label"])}</th>'
                         f'<td>{h(group["title"])}</td><td>{h(sample)}</td><td>{h(date)}</td>'
                         f'<td>{h(ev["measured_at"])}</td><td>{details}</td></tr>')
    return (f"<h3>{h(title)}</h3><div class=\"timeline-scroll\"><table><thead><tr>"
            f"<th scope=\"col\">Language / tool</th><th scope=\"col\">Cohort</th>"
            f"<th scope=\"col\">Measured value</th><th scope=\"col\">{h(axis)}</th>"
            f"<th scope=\"col\">Measurement began</th><th scope=\"col\">Evidence</th></tr></thead>"
            f"<tbody>{''.join(lines)}</tbody></table></div>")


def markup(model):
    if not model:
        return ""
    default=next((b for b in model["official"] if b["id"]==model["default"]),None)
    if default is None:
        default=next(iter(model["official"]),None)
    fallback=static_table(default["title"],default["groups"],"Published (UTC)") if default else ""
    if model["preview"]:
        b=model["preview"][0]
        fallback+=static_table("Preview only: "+b["title"],b["groups"],"Recorded locally (UTC)")
    preview_note = ('<p class="meta">The optional preview used an older fixture and is not plotted in this checkout.</p>'
                    if model["preview_stale"] else "")
    payload=json.dumps(model,ensure_ascii=False,separators=(",",":"),allow_nan=False).replace("<","\\u003c")
    return f"""<section id="compare" class="timeline" aria-labelledby="timeline-title">
  <div class="timeline-head">
    <p class="kicker">Trend explorer</p><h2 id="timeline-title">Compare over time</h2>
    <p>Pick several languages and toolchains. The official clock is the first verified public Pages deployment.
    Each panel keeps independent benchmark cohorts separate.</p>
    <p class="inline-links"><a href="#boards">Browse by compiler version instead</a>
      <a href="data/publications.json">Publication receipts</a></p>
  </div>
{preview_note}
  <div id="timeline-controls" hidden>
    <div class="timeline-controls">
      <label>Evidence source<select id="timeline-scope"><option value="official">Official publication timeline</option>
        <option value="preview">C + JavaScript preview (not ranked)</option></select></label>
      <label>Benchmark<select id="timeline-benchmark"></select></label>
      <label>Time tracks<select id="timeline-track-mode"><option value="family">Compiler families</option>
        <option value="version">Exact compiler versions</option></select></label>
    </div>
    <fieldset id="timeline-series"><legend>Languages and toolchains</legend>
      <div id="timeline-choices"></div>
    </fieldset>
    <p id="timeline-description" class="meta"></p>
    <div class="timeline-share"><button type="button" id="timeline-copy">Copy comparison link</button>
      <label class="timeline-link" hidden>Comparison link<input id="timeline-link" readonly type="url"></label>
      <span id="timeline-share-status" role="status"></span></div>
    <p class="timeline-legend"><span class="timeline-solid"></span> Measured
      <span class="timeline-dash"></span> Last measured value carried forward (not a new result)</p>
    <div id="timeline-display"></div>
  </div>
  <noscript><p>JavaScript enables filtering and plots. The measured tables and the version boards remain available.</p>
    {fallback}</noscript>
  <script id="timeline-payload" type="application/json">{payload}</script>
</section>"""


def assets():
    return ((ASSETS/"publication.css").read_text(),(ASSETS/"publication.js").read_text())


if __name__=="__main__":
    try:
        verify_sources("--github" in sys.argv)
    except (ValueError,OSError,KeyError,subprocess.SubprocessError) as e:
        print(f"publication receipts: {e}",file=sys.stderr)
        raise SystemExit(1)

