"""Bounded illustrative process experiment, never official benchmark scores."""
from __future__ import annotations
import argparse
import datetime as dt
import os
from pathlib import Path
import re
import statistics
import subprocess
import sys
import tempfile

import history
from compilerbench import ranking, runner as r
from workloads import project as w

DATA=r.ROOT/"docs/data/comparison-preview.json"
FILES=("workloads/bench.c","workloads/portable.mjs","workloads/project.py","workloads/probe.c")
CANDIDATES={"c-gcc":"C","js-node":"JavaScript"}
SCHEDULE=(("c-gcc","js-node"),("c-gcc",),("js-node",))
ROUNDS=8
UNIT="ms"

def iso():
    return dt.datetime.now(dt.timezone.utc).isoformat(timespec="microseconds")

def fingerprints():
    return {path:r.digest_bytes((r.ROOT/path).read_bytes()) for path in FILES}

def qualify(data):
    req=ranking.require
    req(data["schema"]==1 and data["scope"]=="local-preview" and data["metric"]=="fork-to-exit-wall-ms",
        "bad preview schema or grade")
    req(data["fingerprints"]==fingerprints() and data["rounds"]==ROUNDS and data["work_steps"]==w.MIX_STEPS,
        "preview workload requires the exact checked-in program")
    req(data["machine"]["architecture"]=="x86_64" and data["machine"]["concurrency"]==1,"preview host")
    req(set(data["series"])==set(CANDIDATES), "preview needs both independent implementations")
    for ident,s in data["series"].items():
        req(s["language"]==CANDIDATES[ident] and ranking.sha(s["binary_sha256"]),"invalid preview tool")
    req(len(data["events"])==len(SCHEDULE),"missing preview event")
    prior=None
    for event,planned in zip(data["events"],SCHEDULE):
        begun,finished=(dt.datetime.fromisoformat(event[k]) for k in ("begun_utc","recorded_utc"))
        req(begun.utcoffset()==finished.utcoffset()==dt.timedelta(0) and begun<finished and
            (prior is None or prior<finished),"invalid preview clock")
        prior=finished
        req(set(event["runs"])==set(planned),"preview is missing declared measurements")
        for key,runs in event["runs"].items():
            req(len(runs)==ROUNDS,"preview repeats missing")
            for rnd,observation in enumerate(runs):
                args=w.args_for("run-mix",rnd)
                ranking.transcript(observation,f"preview:{key}:{rnd}")
                req(observation["status"]=="ok","preview measurement did not pass")
                ranking.verified_program(observation,args,"base",f"preview:{key}:{rnd}")
    return data

def capture(output,cpu):
    output=Path(output)
    if output.exists() or output.is_symlink():
        raise FileExistsError("choose a new preview output path")
    available=os.sched_getaffinity(0)
    cpu=min(available) if cpu is None else cpu
    if cpu not in available:
        raise ValueError("preview CPU is unavailable")
    os.sched_setaffinity(0,{cpu})
    gcc=r.trusted_binary("gcc")
    node=r.trusted_binary("node")
    with tempfile.TemporaryDirectory(prefix="cb-compare-preview-") as temp:
        root=Path(temp)
        probe=root/"probe"
        env=r.base_env(root)
        r.call([gcc,"-std=c11","-O2","-Wall","-Werror",str(w.WORKLOAD/"probe.c"),"-o",str(probe)],cwd=root,env=env)
        build=root/"build"
        r.clean_snapshot(build)
        tool=r.Tool("gcc",gcc,None,None)
        compiled=r.build_action(tool,probe,build,root,"release")
        if compiled["status"]!="ok" or compiled["actions"]!=[w.UNITS,1]:
            raise RuntimeError("could not build the exact C preview fixture")
        cbin=build/"program"
        executables={"c-gcc":[str(cbin)],"js-node":[node,str(r.ROOT/"workloads/portable.mjs")]}
        data={"schema":1,"scope":"local-preview","metric":"fork-to-exit-wall-ms",
              "rounds":ROUNDS,"work_steps":w.MIX_STEPS,"fingerprints":fingerprints(),"machine":r.machine(cpu),
              "experiment":"Same wrapping integer mix, runtime seeds, and subprocess boundary. Includes process startup.",
              "series":{"c-gcc":{"language":"C","compiler":"GCC","version":r.call([gcc,"-dumpfullversion"],cwd=root,env=env).stdout.strip(),
                                  "binary_sha256":r.digest_file(str(cbin))},
                        "js-node":{"language":"JavaScript","compiler":"Node.js","version":r.call([node,"--version"],cwd=root,env=env).stdout.strip(),
                                   "binary_sha256":r.digest_file(node)}},"events":[]}
        for seed_case in range(2): w.expected(w.args_for("run-mix",seed_case),"base")
        for planned in SCHEDULE:
            event={"begun_utc":iso(),"runs":{key:[] for key in planned}}
            for rnd in range(ROUNDS):
                for key in (planned if rnd%2==0 else planned[::-1]):
                    args=w.args_for("run-mix",rnd)
                    result=r.bench_clock(probe,[*executables[key],*args],root,env)
                    result["argv"]=args
                    event["runs"][key].append(result)
            event["recorded_utc"]=iso()
            data["events"].append(event)
        qualify(data)
        history.write_once(output,data)
    return data

def main():
    p=argparse.ArgumentParser(description=__doc__)
    sub=p.add_subparsers(dest="action",required=True)
    a=sub.add_parser("run")
    a.add_argument("--out",type=Path,required=True)
    a.add_argument("--cpu",type=int)
    a=sub.add_parser("verify")
    a.add_argument("--data",type=Path,default=DATA)
    o=p.parse_args()
    try:
        result=capture(o.out,o.cpu) if o.action=="run" else qualify(r.read_json(o.data))
    except (ValueError,KeyError,OSError,RuntimeError,subprocess.SubprocessError) as e:
        print(e,file=sys.stderr)
        return 1
    for event in result["events"]:
        print(event["recorded_utc"],
              {ident:round(statistics.median(ranking.metric_value(row,"wall_ms") for row in runs),3)
               for ident,runs in event["runs"].items()})
    print(sum(len(v) for e in result["events"] for v in e["runs"].values()),"independently verified preview runs; no official ranks")
    return 0

if __name__=="__main__":
    raise SystemExit(main())

