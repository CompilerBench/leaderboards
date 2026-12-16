"""Append-only, checksum-bound archive for independently verified campaigns."""
from contextlib import contextmanager
import fcntl
import json
from pathlib import Path, PurePosixPath
import re
import subprocess

import history
from compilerbench import charts, ranking, runner, versions

INDEX=runner.ROOT/"docs/data/campaigns/index.json"
COHORT=re.compile(r"gcc-[a-f0-9]{16}")
COMMIT=re.compile(r"[a-f0-9]{40}")
FIELDS={"cohort","adapter","source_commit","raw_file","raw_sha256","snapshot_file","snapshot_sha256","previous"}
LIMIT=60_000_000


def digest(b):
    return runner.digest_bytes(b)


def decode(b):
    if not b or len(b)>LIMIT:
        raise ValueError("invalid archive JSON size")
    def no_duplicate(pairs):
        out={}
        for key,value in pairs:
            if key in out:
                raise ValueError(f"duplicate archive key: {key}")
            out[key]=value
        return out
    def bad_constant(s):
        raise ValueError(f"invalid archive number: {s}")
    return json.loads(b,object_pairs_hook=no_duplicate,parse_constant=bad_constant)


def directory(index):
    index=Path(index)
    if index.name!="index.json" or index.parent.name!="campaigns":
        raise ValueError("archive index must be named campaigns/index.json")
    return index.parent.parent


def component(base,name):
    rel=PurePosixPath(name)
    if rel.is_absolute() or ".." in rel.parts or str(rel)!=name:
        raise ValueError("archive path is not a normalized relative path")
    full=base.joinpath(*rel.parts)
    p=base
    for part in rel.parts:
        p=p/part
        if p.is_symlink():
            raise ValueError("archive paths may not contain symlinks")
    return full


def fetch(base,name,expected):
    contents=component(base,name).read_bytes()
    if digest(contents)!=expected:
        raise ValueError(f"archive SHA-256 mismatch: {name}")
    return decode(contents)


def require_record(e,previous,ids,raw_hashes):
    if set(e)!=FIELDS or not COHORT.fullmatch(e["cohort"]) or e["adapter"]!="gcc":
        raise ValueError("unknown archive entry or cohort")
    if not COMMIT.fullmatch(e["source_commit"]) or not all(ranking.sha(e[k]) for k in ("snapshot_sha256","raw_sha256")):
        raise ValueError("invalid source commit or archive checksum")
    if e["cohort"] in ids or e["raw_sha256"] in raw_hashes:
        raise ValueError("duplicate archive cohort or raw evidence")
    if e["previous"]!=previous:
        raise ValueError("archive append chain is broken")
    cohort=e["cohort"]
    if e["raw_file"] not in {f"campaigns/{cohort}.raw.json","gcc-versions.json"} \
            or e["snapshot_file"]!=f"campaigns/{cohort}.snapshot.json":
        raise ValueError("unexpected archive member name")
    if e["raw_file"]=="gcc-versions.json" and previous is not None:
        raise ValueError("only the first entry can use the legacy capture slot")


def verify_archive_identity(raw,snapshot,entry):
    fields=("cohort","adapter","method","started_utc","fingerprints","source_variants")
    if raw.get("schema")!=1 or snapshot.get("schema")!=1 or \
            any(raw[key]!=snapshot[key] for key in fields) or entry["cohort"]!=snapshot["cohort"] \
            or entry["adapter"]!=snapshot["adapter"] or entry["source_commit"]!=snapshot["source_commit"] \
            or entry["raw_sha256"]!=snapshot["raw_sha256"] or raw["round_count"]!=snapshot["rounds"]:
        raise ValueError("archive snapshot identity does not match its bound capture")
    slots=snapshot["version_slots"]
    if slots!=history.slots_for(raw) or snapshot["measured_versions"]!=sorted(raw["entries"],key=versions.version_identity_key):
        raise ValueError("archive version roster does not match raw evidence")
    if raw.get("campaign_fingerprints")!=snapshot.get("campaign_fingerprints"):
        raise ValueError("archive campaign-driver binding mismatch")
    if not snapshot["boards"]:
        raise ValueError("archive snapshot is missing boards")
    for ident,board in snapshot["boards"].items():
        panel=board["panel"]
        if board["contract"]["id"]!=ident or panel["id"]!=entry["cohort"]:
            raise ValueError("archive board belongs to another cohort")
        if sum(len(s["points"]) for s in panel["series"])!=len(slots):
            raise ValueError("archive board roster is incomplete")
        if any([point["version"] for point in series["points"]]!=slots for series in panel["series"]):
            raise ValueError("archive board uses different release slots")


def make_snapshot(raw,source_commit,raw_sha):
    return dict(charts.freeze_campaign(raw),source_commit=source_commit,raw_sha256=raw_sha)


def read_index(index):
    doc=decode(component(directory(index),"campaigns/index.json").read_bytes())
    if set(doc)-{"schema","campaigns","baseline"} or doc.get("schema")!=1 or not isinstance(doc.get("campaigns"),list) or not doc["campaigns"]:
        raise ValueError("invalid campaign archive index")
    return doc


def load(index=INDEX):
    index=Path(index)
    base=directory(index)
    doc=read_index(index)
    out=[]
    ids=set()
    raw_hashes=set()
    previous=None
    for e in doc["campaigns"]:
        require_record(e,previous,ids,raw_hashes)
        raw=fetch(base,e["raw_file"],e["raw_sha256"])
        snapshot=fetch(base,e["snapshot_file"],e["snapshot_sha256"])
        verify_archive_identity(raw,snapshot,e)
        current=history.protocol_matches(raw)
        if current and make_snapshot(raw,e["source_commit"],e["raw_sha256"])!=snapshot:
            raise ValueError("frozen chart differs from replay of its matching source")
        # Historical protocol snapshots are already hash/lineage checked. They
        # remain displayable without running a verifier for a different source.
        out.append({"entry":e,"snapshot":snapshot,"verified_now":current})
        ids.add(e["cohort"])
        raw_hashes.add(e["raw_sha256"])
        previous=digest(history.encoded(e))
    return out


def source_command(e):
    # The path of a separately saved raw JSON survives switching the checkout.
    return (f"git switch --detach {e['source_commit']} && "
            "python3 history.py verify --data /path/to/saved-campaign.json")


def verify_source_pin(raw,source_commit,checkout=runner.ROOT):
    if not COMMIT.fullmatch(source_commit):
        raise ValueError("provide an exact 40-character source commit")
    flags=raw["fingerprints"]
    if set(flags)!=set(runner.SCRIPT_FILES):
        raise ValueError("incomplete source commit binding")
    extras=raw.get("campaign_fingerprints",{})
    if set(extras)!=(set(history.CAMPAIGN_FILES) if "version_slots" in raw else set()):
        raise ValueError("incomplete campaign-driver source binding")
    for path,want in {**flags,**extras}.items():
        if not ranking.sha(want):
            raise ValueError("invalid source fingerprint")
        result=subprocess.run(["git","show",f"{source_commit}:{path}"],cwd=checkout,
                              capture_output=True,check=False,timeout=15)
        if result.returncode!=0 or digest(result.stdout)!=want:
            raise ValueError(f"source commit does not bind the evidence: {path}")


@contextmanager
def archive_lock(index):
    lock=component(directory(index),"campaigns/.append.lock")
    lock.parent.mkdir(parents=True,exist_ok=True)
    with lock.open("a") as f:
        fcntl.flock(f,fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(f,fcntl.LOCK_UN)


def publish(raw_contents,source_commit,index,raw_file,existing=False):
    index=Path(index)
    base=directory(index)
    raw=decode(raw_contents)
    history.validate(raw)
    verify_source_pin(raw,source_commit)
    raw_sha=digest(raw_contents)
    snapshot=make_snapshot(raw,source_commit,raw_sha)
    snap_contents=history.encoded(snapshot)
    cohort=raw["cohort"]
    snapshot_file=f"campaigns/{cohort}.snapshot.json"
    with archive_lock(index):
        if not existing and not index.is_file():
            raise FileNotFoundError("archive index is missing; restore it before appending")
        archive=load(index) if index.exists() else []
        if existing and archive:
            raise FileExistsError("the legacy cohort can only initialize an empty archive")
        entries=[x["entry"] for x in archive]
        record={"cohort":cohort,"adapter":raw["adapter"],"source_commit":source_commit,
                "raw_file":raw_file,"raw_sha256":raw_sha,"snapshot_file":snapshot_file,
                "snapshot_sha256":digest(snap_contents),
                "previous":digest(history.encoded(entries[-1])) if entries else None}
        require_record(record,record["previous"],{e["cohort"] for e in entries},{e["raw_sha256"] for e in entries})
        raw_target=component(base,raw_file)
        snap_target=component(base,snapshot_file)
        if snap_target.exists() or (raw_target.exists() and not existing):
            raise FileExistsError("archive members already exist; refusing overwrite")
        added=[]
        try:
            if existing:
                if raw_target.read_bytes()!=raw_contents:
                    raise ValueError("legacy raw bytes changed during import")
            else:
                history.write_once(raw_target,raw_contents)
                added.append(raw_target)
            history.write_once(snap_target,snap_contents)
            added.append(snap_target)
            if index.exists():
                updated=read_index(index)
                updated["campaigns"]=[*entries,record]
                runner.write_json(index,updated)
            else:
                history.write_once(index,{"schema":1,"campaigns":[record]})
        except Exception:
            for target in reversed(added):
                target.unlink()
            raise
        return record


def append(path,source_commit,index=INDEX):
    b=Path(path).read_bytes()
    raw=decode(b)
    cohort=raw["cohort"]
    if not COHORT.fullmatch(cohort):
        raise ValueError("invalid new cohort identifier")
    return publish(b,source_commit,index,f"campaigns/{cohort}.raw.json")


def bootstrap_legacy(source_commit,index=INDEX):
    raw_file="gcc-versions.json"
    payload=component(directory(index),raw_file).read_bytes()
    return publish(payload,source_commit,index,raw_file,existing=True)


def make_original(raw,source_commit,raw_sha):
    import admission
    report=ranking.board_results(raw,admission.catalog())
    report["raw_sha256"]=raw_sha
    return {"schema":1,"source_commit":source_commit,"raw_sha256":raw_sha,
            "fingerprints":raw["fingerprints"],"report":report,"charts":charts.prepare(report,raw)}


def load_original(index=INDEX):
    base=directory(index)
    entry=read_index(index)["baseline"]
    if set(entry)!={"source_commit","raw_file","raw_sha256","snapshot_file","snapshot_sha256"} \
            or not COMMIT.fullmatch(entry["source_commit"]) or entry["raw_file"]!="c-native.json" \
            or entry["snapshot_file"]!="campaigns/original-pilot.snapshot.json" \
            or not all(ranking.sha(entry[k]) for k in ("raw_sha256","snapshot_sha256")):
        raise ValueError("invalid original pilot source pin")
    raw=fetch(base,entry["raw_file"],entry["raw_sha256"])
    snap=fetch(base,entry["snapshot_file"],entry["snapshot_sha256"])
    if snap["schema"]!=1 or snap["source_commit"]!=entry["source_commit"] or snap["raw_sha256"]!=entry["raw_sha256"] \
            or snap["fingerprints"]!=raw["fingerprints"] or snap["report"]["raw_sha256"]!=entry["raw_sha256"]:
        raise ValueError("original pilot source and snapshot binding mismatch")
    current=raw["fingerprints"]==runner.protocol_fingerprints()
    if current and make_original(raw,entry["source_commit"],entry["raw_sha256"])!=snap:
        raise ValueError("original plot differs from replay of its matching source")
    return {"entry":entry,"snapshot":snap,"verified_now":current}


def bootstrap_baseline(source_commit,index=INDEX):
    base=directory(index)
    raw_file="c-native.json"
    snapshot_file="campaigns/original-pilot.snapshot.json"
    raw_bytes=component(base,raw_file).read_bytes()
    raw=decode(raw_bytes)
    verify_source_pin(raw,source_commit)
    raw_sha=digest(raw_bytes)
    snapshot=history.encoded(make_original(raw,source_commit,raw_sha))
    entry={"source_commit":source_commit,"raw_file":raw_file,"raw_sha256":raw_sha,
           "snapshot_file":snapshot_file,"snapshot_sha256":digest(snapshot)}
    target=component(base,snapshot_file)
    with archive_lock(index):
        doc=read_index(index)
        if "baseline" in doc or target.exists():
            raise FileExistsError("a pinned original pilot already exists")
        history.write_once(target,snapshot)
        try:
            doc["baseline"]=entry
            runner.write_json(index,doc)
        except Exception:
            target.unlink()
            raise
    return entry
