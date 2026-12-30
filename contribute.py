#!/usr/bin/env python3
"""Contributor-facing adapter and version workflow. All outputs are previews."""
from __future__ import annotations
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

import admission
from compilerbench import ranking, runner, stage, versions

ROOT=runner.ROOT
EXAMPLE=ROOT/"examples/portable_python.py"
EXT={"python3":".py","node":".mjs","ruby":".rb"}
NAME=re.compile(r"[a-z0-9][a-z0-9-]{0,39}")

def write_new(p,data):
    p.parent.mkdir(parents=True,exist_ok=True)
    with p.open("x") as out:
        if isinstance(data,str):
            out.write(data)
        else:
            json.dump(data,out,indent=2,ensure_ascii=False)
            out.write("\n")

def version_spec(adapter,version,tool,source,revision,build_contains=""):
    lane="portable-semantics-v1" if adapter["pipeline"] in ("portable-process-v1","portable-aot-v1") else "c-linux-x86_64-1cpu"
    row={"schema":1,"adapter":adapter["id"],"version":version,"tool":tool,"source":{"url":source,"revision":revision},
         "lane":lane,"build_contains":build_contains}
    return versions.validate_version(row,version,adapter)

def scaffold(args):
    if not NAME.fullmatch(args.adapter) or not args.label.strip() or not args.language.strip():
        raise ValueError("a lowercase adapter ID, label and language are required")
    ext=EXT[args.runtime]
    fixture=f"workloads/{args.adapter}{ext}"
    source=ROOT/fixture
    record=ROOT/"adapters"/f"{args.adapter}.json"
    manifest=ROOT/"versions"/args.adapter/f"{args.version}.json"
    adapter={"id":args.adapter,"label":args.label,"language":args.language,
             "pipeline":"portable-process-v1","runtime":args.runtime,"entrypoint":fixture}
    data=version_spec(adapter,args.version,args.runtime,args.source,args.revision)
    if any(p.exists() for p in (source,record,manifest)):
        raise FileExistsError("scaffold would overwrite an existing adapter, version or workload")
    if args.example:
        if args.runtime!="python3":
            raise ValueError("the runnable example is provided for Python")
        contents=EXAMPLE.read_text()
    else:
        contents={"python3":"# TODO: implement portable.mix, portable.graph and portable.parser\nraise SystemExit(2)\n",
                  "node":"// TODO: implement portable.mix, portable.graph and portable.parser\nprocess.exit(2);\n",
                  "ruby":"# TODO: implement portable.mix, portable.graph and portable.parser\nexit 2\n"}[args.runtime]
    write_new(source,contents)
    write_new(record,adapter)
    write_new(manifest,data)
    return [str(p.relative_to(ROOT)) for p in (record,manifest,source)]

def matrix_entry(adapter,version=None,spec=None):
    if not version:
        return {"adapter":adapter,"version":"","preview":"default","artifact":adapter}
    token=hashlib.sha256(version.encode()).hexdigest()[:12]
    runtime=""
    if spec["lane"]=="portable-semantics-v1":
        if spec["tool"].startswith("python3"):
            runtime="python3"
        elif spec["tool"].startswith("node"):
            runtime="node"
    return {"adapter":adapter,"version":version,"preview":"version","artifact":f"{adapter}-{token}",
            "setup_runtime":runtime,"runtime_version":versions.version_without_build(version)}

def select(adapters,registry,args=None,changed=None,specific="all",version=""):
    if args is not None:
        return select(adapters,registry,changed=changed,specific=args.adapter,version=args.version)
    if changed is None:
        ids=admission.selected(adapters,specific)
        if version=="all":
            return [matrix_entry(a,v,s) for (a,v),s in registry.items() if a in ids]
        if version:
            if specific=="all" or (specific,version) not in registry:
                raise ValueError("a single registered adapter and exact version are required")
            return [matrix_entry(specific,version,registry[(specific,version)])]
        return [matrix_entry(a) for a in ids]
    shared=("compilerbench/","workloads/","tests/","schemas/",".github/workflows/")
    shared_files={"admission.py","bench.py","contribute.py","history.py","catalog.json"}
    proposed_versions=set()
    all_roster=False
    for p in changed:
        match=re.fullmatch(r"versions/([a-z0-9][a-z0-9-]{0,39})/([^/]+)\.json",p)
        if match:
            entry=match[1],match[2]
            if entry in registry:
                proposed_versions.add(entry)
            elif entry[0] in adapters:
                all_roster=True  # A deleted version still needs a complete current roster check.
    broad=any(p in shared_files or p.startswith(shared) for p in changed)
    ids=admission.selected(adapters,changed=changed)
    if broad or all_roster:
        ids=sorted(adapters)
    # A shared benchmark edit runs defaults; exact release jobs are selected when their manifests change.
    for path in changed:
        match=re.fullmatch(r"adapters/([a-z0-9][a-z0-9-]{0,39})\.json",path)
        if match and match[1] in adapters:
            proposed_versions.update(k for k in registry if k[0]==match[1])
    if "toolchains/debian-gcc.json" in changed:
        proposed_versions.update(k for k in registry if k[0]=="gcc")
    if "toolchains/sidra.json" in changed:
        proposed_versions.update(k for k in registry if k[0]=="sidra")
    return [matrix_entry(a) for a in ids]+[
        matrix_entry(a,v,registry[(a,v)]) for a,v in sorted(proposed_versions,key=lambda key:(key[0],versions.version_identity_key(key[1])))]

def unavailable(adapter,manifest,reason):
    evidence=admission.full_coverage(adapter)
    for case,row in evidence["cases"].items():
        if row["status"]=="error" or case in admission.PORTABLE:
            row["status"]="unsupported"
    evidence["counts"]={k:sum(row["status"]==k for row in evidence["cases"].values()) for k in evidence["counts"]}
    evidence["version"]=manifest["version"]
    evidence["runner_error"]=reason
    evidence["eligible_for_preview"]=False
    evidence["version_status"]="version-unavailable"
    return evidence

def execute_version(args,adapter,manifest):
    args.out.mkdir(parents=True,exist_ok=True)
    evidence=None
    observed=None
    try:
        binary=runner.trusted_binary(args.tool_path or manifest["tool"])
        with tempfile.TemporaryDirectory(prefix="cb-version-probe-") as t:
            tmp=Path(t)
            env=runner.base_env(tmp)
            if args.clang_library and adapter.get("native_entry")=="clang":
                env["LD_LIBRARY_PATH"]=runner.require_directory(args.clang_library)
            result=runner.call([binary,"--version"],cwd=tmp,env=env)
            observed=(result.stdout or result.stderr).splitlines()[0]
        if not versions.matches(manifest,observed):
            raise ValueError(f"requested {manifest['version']} with banner {manifest['build_contains']!r}; observed {observed!r}")
    except (ValueError,OSError,subprocess.SubprocessError,IndexError) as issue:
        evidence=unavailable(adapter,manifest,str(issue))
        evidence["observed_banner"]=observed
        runner.write_json(args.out/"coverage.json",evidence)
        print(evidence["runner_error"],file=sys.stderr)
        return 1
    executor=adapter["pipeline"]
    try:
        if executor=="portable-process-v1":
            portable=admission.process_portable(dict(adapter,runtime=binary))
            if not versions.matches(manifest,portable["version"]):
                raise RuntimeError("measured interpreter does not match requested release")
            runner.write_json(args.out/"portable.json",portable)
            evidence=admission.full_coverage(adapter,portable=portable)
        elif executor=="portable-aot-v1":
            portable=admission.process_portable_aot(dict(adapter,compiler=binary))
            if not versions.matches(manifest,portable["version"]):
                raise RuntimeError("measured compiler does not match requested release")
            runner.write_json(args.out/"portable.json",portable)
            evidence=admission.full_coverage(adapter,portable=portable)
        elif executor=="c-native-v1":
            entry=adapter["native_entry"]
            data=runner.capture(args.rounds,None,binary if entry=="gcc" else args.gcc,
                                binary if entry=="clang" else args.clang,args.clang_include,
                                args.clang_library,args.out/"raw.json")
            ranking.verify_data(data)
            if not versions.matches(manifest,data["entries"][entry]["version"]):
                raise RuntimeError("captured compiler does not match requested release")
            evidence=admission.full_coverage(adapter,raw=data)
        else:
            raise ValueError("version has no executable pipeline")
    except (ValueError,KeyError,OSError,RuntimeError,subprocess.SubprocessError) as issue:
        evidence=admission.full_coverage(adapter,error=str(issue).replace(str(ROOT),"<checkout>")[:250])
    evidence["observed_banner"]=observed
    evidence["version"]=manifest["version"]
    evidence["registered_source"]=manifest["source"]
    evidence["version_status"]="verified-preview" if evidence["eligible_for_preview"] else "failed-preview"
    runner.write_json(args.out/"coverage.json",evidence)
    print(json.dumps(evidence["counts"],sort_keys=True))
    return 0 if evidence["eligible_for_preview"] else 1

def main(argv=None):
    parser=argparse.ArgumentParser(description=__doc__)
    sub=parser.add_subparsers(dest="action",required=True)
    sub.add_parser("validate",help="validate manifests, version IDs, and case coverage")
    x=sub.add_parser("scaffold",help="create a new portable adapter, initial version and workload")
    x.add_argument("adapter")
    x.add_argument("--runtime",required=True,choices=sorted(EXT))
    x.add_argument("--label",required=True)
    x.add_argument("--language",required=True)
    x.add_argument("--version",required=True)
    x.add_argument("--source",required=True)
    x.add_argument("--revision",required=True)
    x.add_argument("--example",action="store_true",help="use the working Python example, instead of a TODO")
    v=sub.add_parser("add-version",help="register a release without modifying benchmark data")
    v.add_argument("adapter")
    v.add_argument("version")
    v.add_argument("--tool",required=True)
    v.add_argument("--source",required=True)
    v.add_argument("--revision",required=True)
    v.add_argument("--build-contains",default="")
    mx=sub.add_parser("matrix")
    mode=mx.add_mutually_exclusive_group()
    mode.add_argument("--event",type=Path)
    mode.add_argument("--changed",nargs="*")
    mode.add_argument("--adapter",default="all")
    mx.add_argument("--version",default="")
    mx.add_argument("--github-output",type=Path)
    e=sub.add_parser("run",help="run the selected exact version and write coverage plus preview totals")
    e.add_argument("--adapter",required=True)
    e.add_argument("--version",required=True)
    e.add_argument("--rounds",type=int,choices=(2,10),default=2)
    e.add_argument("--out",type=Path,required=True)
    e.add_argument("--tool-path",help="trusted local executable override; must match release")
    e.add_argument("--provision",action="store_true",help="extract a checksum-locked official compiler if configured")
    e.add_argument("--gcc",default="gcc")
    e.add_argument("--clang")
    e.add_argument("--clang-include")
    e.add_argument("--clang-library")
    args=parser.parse_args(argv)
    try:
        if args.action=="scaffold":
            for p in scaffold(args):
                print(p)
            return 0
        adapters=admission.load_adapters()
        registry=versions.read_versions(ROOT,adapters)
        locks=stage.load(registry)
        sidra_locks=stage.load_sidra(registry)
        if args.action=="validate":
            count=len(admission.case_registry())
            print(f"Validated {len(adapters)} adapters, {len(registry)} registered releases and {count} cases.")
        elif args.action=="add-version":
            adapter=adapters[args.adapter]
            row=version_spec(adapter,args.version,args.tool,args.source,args.revision,args.build_contains)
            path=ROOT/"versions"/args.adapter/f"{args.version}.json"
            write_new(path,row)
            print(path.relative_to(ROOT))
        elif args.action=="matrix":
            changes=admission.changed_from_pr(args.event) if args.event else args.changed
            tasks=select(adapters,registry,args=args,changed=changes)
            payload={"include":tasks}
            print(json.dumps(payload,sort_keys=True))
            if args.github_output:
                with args.github_output.open("a") as f:
                    f.write("matrix="+json.dumps(payload,separators=(",",":"))+"\n")
                    f.write("has_adapters="+("true" if tasks else "false")+"\n")
        else:
            adapter=adapters[args.adapter]
            manifest=registry[(args.adapter,args.version)]
            if args.provision and not args.tool_path and args.adapter=="gcc" and args.version in locks:
                with tempfile.TemporaryDirectory(prefix="compilerbench-toolchain-") as t:
                    try:
                        args.tool_path=stage.unpack(locks[args.version],Path(t))
                    except (ValueError,OSError,subprocess.SubprocessError) as issue:
                        evidence=unavailable(adapter,manifest,f"Toolchain provisioning: {issue}")
                        runner.write_json(args.out/"coverage.json",evidence)
                        print(evidence["runner_error"],file=sys.stderr)
                        return 1
                    return execute_version(args,adapter,manifest)
            if args.provision and not args.tool_path and args.adapter=="sidra" and args.version in sidra_locks:
                with tempfile.TemporaryDirectory(prefix="compilerbench-toolchain-") as t:
                    try:
                        args.tool_path=stage.unpack_sidra(sidra_locks[args.version],Path(t))
                    except (ValueError,OSError,subprocess.SubprocessError) as issue:
                        evidence=unavailable(adapter,manifest,f"Toolchain provisioning: {issue}")
                        runner.write_json(args.out/"coverage.json",evidence)
                        print(evidence["runner_error"],file=sys.stderr)
                        return 1
                    return execute_version(args,adapter,manifest)
            return execute_version(args,adapter,manifest)
    except (ValueError,KeyError,OSError,RuntimeError,subprocess.SubprocessError) as issue:
        print(f"contribute: {issue}",file=sys.stderr)
        return 1
    return 0

if __name__=="__main__":
    raise SystemExit(main())

