#!/usr/bin/env python3
"""Measure or verify a same-compiler version campaign without pooling captures."""
from __future__ import annotations
import argparse
from collections import Counter
import datetime
from itertools import permutations
import hashlib
import json
import os
from pathlib import Path
import platform
import random
import re
import subprocess
import sys
import tempfile

import admission
from compilerbench import ranking, runner as r, versions
from workloads import project as w

DATA=r.ROOT/"docs/data/gcc-versions.json"
ADAPTER="gcc"
METHOD="same-family-gcc-c-native-v1"
SEED=6231698
CAMPAIGN_FILES=("history.py","compilerbench/versions.py")


def driver_fingerprints():
    return {path:r.digest_bytes((r.ROOT/path).read_bytes()) for path in CAMPAIGN_FILES}


def protocol_matches(data):
    if data.get("fingerprints")!=r.protocol_fingerprints():
        return False
    if "version_slots" in data:
        return data.get("campaign_fingerprints")==driver_fingerprints()
    return "campaign_fingerprints" not in data

def schedule(names,rounds):
    names=sorted(names,key=versions.version_identity_key)
    if len(names)==2:
        blocks=[names,names[::-1]]
    elif len(names)==3:
        blocks=[list(x) for x in permutations(names)]
    elif 4<=len(names)<=12:
        blocks=[names[i:]+names[:i] for i in range(len(names))]
        blocks+= [block[::-1] for block in blocks]
    else:
        raise ValueError("select two to twelve GCC versions per campaign")
    rng=random.Random(SEED)
    order=[]
    while len(order)<rounds:
        step=blocks.copy()
        rng.shuffle(step)
        order.extend(step)
    return order[:rounds]

def slots_for(data):
    # v0.2 did not carry a planned roster. Its measured release identities are
    # the only supported way to recover the published slots.
    slots=data.get("version_slots")
    if slots is None:
        slots=sorted(data["entries"],key=versions.version_identity_key)
    if not isinstance(slots,list) or len(slots)!=len(set(slots)) or set(data["entries"])-set(slots):
        raise ValueError("invalid frozen release slots")
    if slots!=sorted(slots,key=versions.version_identity_key):
        raise ValueError("frozen release slots must be ordered by version")
    return slots

def write_once(path,data):
    """Never replace an existing capture, including an identical one."""
    path=Path(path)
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent,prefix=".capture-",delete=False) as f:
        tmp=Path(f.name)
        try:
            payload=data if isinstance(data,bytes) else encoded(data)
            f.write(payload)
            f.flush()
            os.fsync(f.fileno())
            os.link(tmp,path)  # Atomic no-overwrite publication, even with concurrent writers.
        finally:
            tmp.unlink()

def encoded(data):
    return (json.dumps(data,sort_keys=True,ensure_ascii=False,indent=2,allow_nan=False)+"\n").encode()

def key_for(data):
    binding={k:data[k] for k in ("method","fingerprints","source_variants","machine","started_utc","entries","order")}
    if "version_slots" in data:
        binding["version_slots"]=slots_for(data)
        binding["campaign_fingerprints"]=data["campaign_fingerprints"]
    b=json.dumps(binding,sort_keys=True,ensure_ascii=False,separators=(",",":")).encode()
    return "gcc-"+hashlib.sha256(b).hexdigest()[:16]

def capture(specifications,rounds,cpu,output,planned=()):
    output=Path(output)
    if output.exists() or output.is_symlink():
        raise FileExistsError(f"capture already exists: {output}")
    if platform.system()!="Linux" or platform.machine()!="x86_64" or not 1<=rounds<=24:
        raise ValueError("history requires Linux x86-64 and 1–24 rounds")
    raw=versions.read_versions(r.ROOT,admission.load_adapters())
    configured={}
    for value in specifications:
        v,sep,p=value.partition("=")
        if not sep or v in configured or (ADAPTER,v) not in raw:
            raise ValueError(f"unregistered or duplicate version: {v}")
        configured[v]=(raw[(ADAPTER,v)],r.Tool("gcc",r.trusted_binary(p),None,None))
    if len(set(planned))!=len(planned) or set(configured)&set(planned):
        raise ValueError("planned slots must be unique and not duplicate a measured release")
    for v in planned:
        if (ADAPTER,v) not in raw:
            raise ValueError(f"unregistered planned release: {v}")
    slots=sorted([*configured,*planned],key=versions.version_identity_key)
    order=schedule(configured,rounds)
    available=os.sched_getaffinity(0)
    cpu=min(available) if cpu is None else cpu
    if cpu not in available:
        raise ValueError("requested logical CPU is unavailable")
    os.sched_setaffinity(0,{cpu})
    for rnd in range(min(rounds,2)):
        for scenario in ("run-mix","run-graph","run-parse"):
            w.expected(w.args_for(scenario,rnd),"base")
    with tempfile.TemporaryDirectory(prefix="compilerbench-history-") as tmp:
        base=Path(tmp)
        probe=base/"probe"
        r.call([r.trusted_binary("gcc"),"-std=c11","-O2","-Wall","-Werror",
                str(w.WORKLOAD/"probe.c"),"-o",str(probe)],cwd=base,env=r.base_env(base))
        controls,roots,metadata={},{},{}
        for i,(v,(manifest,tool)) in enumerate(configured.items()):
            folder=base/f"v{i}"
            folder.mkdir()
            roots[v]=folder
            record=tool.disclose(folder)
            if not versions.matches(manifest,record["version"]):
                raise ValueError(f"wrong executable for {v}: {record['version']}")
            metadata[v]={"manifest":manifest,"tool":record}
            controls[v]=r.initialization(tool,probe,folder)
        data={"schema":1,"method":METHOD,"adapter":ADAPTER,"grade":"trusted same-host pilot",
              "started_utc":datetime.datetime.now(datetime.timezone.utc).isoformat(),
              "machine":r.machine(cpu),"fingerprints":r.protocol_fingerprints(),
              "source_variants":{k:w.build_source_digest(k) for k in ("base","private","interface")},
              "round_count":rounds,"order":order,"entries":metadata,"version_slots":slots,
              "campaign_fingerprints":driver_fingerprints(),
              "controls":{v:{edit:result[1] for edit,result in cases.items()} for v,cases in controls.items()},
              "runs":[]}
        data["cohort"]=key_for(data)
        for rnd,block in enumerate(order):
            for v in block:
                print(f"round {rnd+1}/{rounds}: GCC {v}",flush=True)
                arms=r.run_arm(configured[v][1],probe,roots[v],rnd,controls[v])
                data["runs"].append(dict(arms,entry=v))
        validate(data)
        write_once(output,data)
        return data

def verify_observation(case,row,prereq,context,rnd,variants):
    status=row["status"]
    ranking.require(status in ranking.STATUS,f"{context}: invalid status")
    requires_release=set(r.SCENARIOS)-{"front-end","clean-release","clean-debug","diagnostics"}
    if status=="blocked" or case in requires_release and prereq["status"]!="ok":
        ranking.require(status=="blocked" and case in requires_release and prereq["status"]!="ok"
                        and row["reason"]=="release build failed",f"{context}: invalid dependency outcome")
        return
    if case not in {"artifact","diagnostics"}:
        ranking.transcript(row,context)
    if case=="diagnostics":
        ranking.require(set(row["tests"])==set(w.NEGATIVES),"missing diagnosis")
        for kind,e in row["tests"].items():
            ranking.transcript(e,context)
            if status=="ok":
                ranking.require(e["status"]=="command_failed" and e["exit"]==1 and e["signal"]==0
                                 and f"negative-{kind}.c:" in e["stderr"] and "error:" in e["stderr"],
                                 f"{context}: invalid program was not rejected")
        return
    if status!="ok":
        return
    if case=="front-end":
        ranking.require(row["argv"][-2:]==["-fsyntax-only","bench.c"] and row["stderr"]=="",
                         f"{context}: front-end contract")
    elif case in r.COUNTS:
        edit=r.EDIT.get(case,"base")
        counts=[sum(line.startswith("<gcc> ") and " -c " in line for line in row["stdout"].splitlines()),
                sum(line.startswith("<gcc> ") and line.endswith(" -o program") for line in row["stdout"].splitlines())]
        ranking.require(row["actions"]==counts==list(r.COUNTS[case]),f"{context}: wrong build graph actions")
        ranking.require(row["edit"]==edit and row["source_sha256"]==variants[edit]
                        and ranking.sha(row["artifact_sha256"]),f"{context}: wrong release or edit identity")
        args=w.args_for(case,rnd)
        ranking.verified_program(row["oracle"],args,edit,context)
        if case.startswith("inc-"):
            want=(0,w.expected(args,edit))
            oracle=row["oracle"]
            ranking.require((oracle["reference_exit"],oracle["reference_stdout"])==want,
                             f"{context}: edited independent rebuild disagrees")
            same=row["artifact_sha256"]==prereq["artifact_sha256"]
            ranking.require(same==(edit=="base") and
                            (edit=="base" or want[1]!=w.expected(args,"base")),f"{context}: stale output")
    elif case=="artifact":
        m=re.search(r"(?m)^[.]text\s+(\d+)\s+\d+\s*$",row["size_stdout"])
        ranking.require(ranking.positive(row["bytes"]) and ranking.positive(row["text_bytes"],row["bytes"])
                        and m and int(m[1])==row["text_bytes"]
                        and row["artifact_sha256"]==prereq["artifact_sha256"],f"{context}: wrong size evidence")
    else:
        args=w.args_for(case,rnd)
        ranking.verified_program(row,args,"base",context)
        ranking.require(row["work"]==w.expected_work(args) and row["artifact_sha256"]==prereq["artifact_sha256"],
                         f"{context}: wrong runtime evidence")

def validate(data):
    req=ranking.require
    frozen_adapter={"id":ADAPTER,"pipeline":"c-native-v1","native_entry":"gcc"}
    entries=data["entries"]
    variants={k:w.build_source_digest(k) for k in ("base","private","interface")}
    req(data["schema"]==1 and data["method"]==METHOD and data["adapter"]==ADAPTER
        and data["grade"]=="trusted same-host pilot","wrong history type")
    req(protocol_matches(data) and data["source_variants"]==variants,
        "history does not match the current benchmark")
    req(data["machine"]["architecture"]=="x86_64" and data["machine"]["concurrency"]==1,"history host or resource mismatch")
    rounds=data["round_count"]
    req(ranking.positive(rounds,24) and data["order"]==schedule(entries,rounds),"history schedule mismatch")
    slots_for(data)
    req(data["cohort"]==key_for(data),"history cohort identity mismatch")
    req(set(entries)==set(data["controls"]),"missing version controls")
    equal=[]
    binaries=set()
    for ver,e in entries.items():
        versions.validate_version(e["manifest"],ver,frozen_adapter)
        req(versions.matches(e["manifest"],e["tool"]["version"]),"wrong version provenance")
        t=e["tool"]
        req(t["label"]=="GCC" and t["target"]=="x86_64-linux-gnu","wrong tool family or compilation target")
        req(all(ranking.sha(h) for h in t["components_sha256"].values()),"invalid compiler checksum")
        common=("ld.bfd","make","assembler")
        equal.append(({k:t["components_sha256"][k] for k in common},t["compile_flags"],t["link_flags"]))
        binaries.add(t["components_sha256"]["cc1"])
        controls=data["controls"][ver]
        req(set(controls)==set(variants),"missing version control variant")
        for edit,receipts in controls.items():
            args=ranking.control_arguments(edit)
            req(len(receipts)==len(args),"missing version independent control")
            for row,argv in zip(receipts,args):
                ranking.verified_program(row,argv,edit,f"{ver}/{edit}")
    req(len(binaries)==len(entries) and all(e==equal[0] for e in equal),
        "distinct compiler binaries with identical flags, assembler, build driver and linker are required")
    expected=[(rnd,v) for rnd,group in enumerate(data["order"]) for v in group]
    req(len(expected)==len(data["runs"]),"history samples are missing")
    totals=Counter()
    for item,(rnd,v) in zip(data["runs"],expected):
        req((item["round"],item["entry"])==(rnd,v),"history sample order or version mismatch")
        req(set(item["scenarios"])==set(r.SCENARIOS),"history scenario missing")
        for case,obs in item["scenarios"].items():
            verify_observation(case,obs,item["scenarios"]["clean-release"],f"{v}/{rnd}/{case}",rnd,variants)
            totals[obs["status"]]+=1
    return dict(totals)

def main(argv=None):
    p=argparse.ArgumentParser(description=__doc__)
    sub=p.add_subparsers(dest="kind",required=True)
    a=sub.add_parser("run")
    a.add_argument("--tool",action="append",required=True,metavar="VERSION=GCC")
    a.add_argument("--rounds",type=int,default=12)
    a.add_argument("--cpu",type=int)
    a.add_argument("--out",type=Path,required=True,help="new capture path; existing files are never replaced")
    a.add_argument("--planned-version",action="append",default=[],help="freeze a known release slot without measuring it")
    v=sub.add_parser("verify")
    v.add_argument("--data",type=Path,help="verify a single capture against the checked-out source")
    ap=sub.add_parser("append",help="review and add a new measured capture to the public archive index")
    ap.add_argument("--data",type=Path,required=True)
    ap.add_argument("--source-commit",required=True,help="source commit containing this capture's exact workload")
    args=p.parse_args(argv)
    try:
        if args.kind=="run":
            d=capture(args.tool,args.rounds,args.cpu,args.out,args.planned_version)
        elif args.kind=="append":
            from compilerbench import campaigns
            archived=campaigns.append(args.data,args.source_commit)
            print("Appended",archived["cohort"],"(existing campaigns retained).")
            return 0
        elif args.data is None:
            from compilerbench import campaigns
            for loaded in campaigns.load():
                label="oracle replay passed" if loaded["verified_now"] else "archive hash verified; use pinned source for oracle replay"
                print(loaded["entry"]["cohort"],label,campaigns.source_command(loaded["entry"]))
            return 0
        else:
            d=r.read_json(args.data)
        if not protocol_matches(d):
            raise ValueError("capture protocol differs; check the archive index for the exact source commit")
        print(d["cohort"],d["round_count"],validate(d))
    except (KeyError,ValueError,RuntimeError,OSError,subprocess.SubprocessError) as error:
        print(f"history: {error}",file=sys.stderr)
        return 1
    return 0

if __name__=="__main__":
    raise SystemExit(main())

