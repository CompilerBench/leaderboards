#!/usr/bin/env python3
"""Complete case accounting for disposable GitHub-hosted admission runners."""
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
import time
from functools import lru_cache

from compilerbench import ranking, runner, stage, versions
from workloads import project as w

ROOT = runner.ROOT
ID = re.compile(r"[a-z0-9][a-z0-9-]{0,39}")
STATUS = {"ok": "pass", "incorrect": "wrong", "timeout": "timeout",
          "command_failed": "error", "blocked": "blocked"}
EXTENSIONS = {"node": {".js", ".mjs"}, "python3": {".py"}, "ruby": {".rb"}}
AOT_EXTENSIONS = {"sidra": {".sdr"}}
SCOPES = {"c-native-v1", "portable-process-v1", "portable-aot-v1", None}
PORTABLE = {
    "portable.mix": ["mix", "4294967295", "50"],
    "portable.graph": ["walk", "7", "32", "2"],
    "portable.parser": ["parse", "0", "31"],
}


@lru_cache(maxsize=1)
def catalog():
    return ranking.validate_catalog(runner.read_json(ROOT / "catalog.json"))


def load_adapters():
    adapters = {}
    board_ids = {b["id"] for b in catalog()["boards"]}
    for path in sorted((ROOT / "adapters").glob("*.json")):
        row = runner.read_json(path)
        name = row["id"]
        if not ID.fullmatch(name) or name != path.stem or name in adapters or not row["label"]:
            raise ValueError(f"invalid adapter ID: {path.name}")
        if row["pipeline"] not in SCOPES:
            raise ValueError(f"{name}: unknown adapter pipeline")
        if row["pipeline"] == "c-native-v1" and row.get("native_entry") not in ("gcc", "clang"):
            raise ValueError(f"{name}: unknown native participant")
        if set(row.get("unsupported_boards", [])) - board_ids:
            raise ValueError(f"{name}: unknown unsupported-board IDs")
        if row["pipeline"] == "portable-process-v1":
            runtime, entry = row.get("runtime"), row.get("entrypoint")
            if runtime not in EXTENSIONS or not isinstance(entry, str):
                raise ValueError(f"{name}: portable pipeline configuration")
            source = ROOT / entry
            if not source.resolve().is_relative_to(ROOT / "workloads") or source.suffix not in EXTENSIONS[runtime]:
                raise ValueError(f"{name}: portable entrypoint must be a workload source")
            if not source.is_file():
                raise ValueError(f"{name}: portable entrypoint not found")
        if row["pipeline"] == "portable-aot-v1":
            compiler, entry = row.get("compiler"), row.get("entrypoint")
            if compiler not in AOT_EXTENSIONS or not isinstance(entry, str):
                raise ValueError(f"{name}: portable AOT pipeline configuration")
            source = ROOT / entry
            if not source.resolve().is_relative_to(ROOT / "workloads") or source.suffix not in AOT_EXTENSIONS[compiler]:
                raise ValueError(f"{name}: portable AOT entrypoint must be a workload source")
            if not source.is_file():
                raise ValueError(f"{name}: portable AOT entrypoint not found")
        adapters[name] = row
    if not adapters:
        raise ValueError("no adapters registered")
    return adapters


def case_registry():
    groups = {}
    for board in catalog()["boards"]:
        case = board.get("scenario")
        if case == "diagnostics":
            keys = [f"diagnostics.{key}" for key in w.NEGATIVES]
        elif case:
            keys = [case]
        else:
            keys = [f"future.{board['id']}"]
        for key in keys:
            groups.setdefault(key, []).append(board["id"])
    for key in PORTABLE:
        groups[key] = ["cross-lang"]
    return groups


def changed_from_pr(event):
    pull = runner.read_json(event)["pull_request"]
    base, head = (pull[key]["sha"] for key in ("base", "head"))
    if not all(re.fullmatch(r"[0-9a-f]{40}", x) for x in (base, head)):
        raise ValueError("invalid commit SHA in pull-request metadata")
    cmd = ["git", "-C", str(ROOT), "diff", "--name-only", "-z", base + "..." + head, "--"]
    return [item for item in subprocess.check_output(cmd).decode().split("\x00") if item]


def selected(adapters, specific="all", changed=None):
    if specific != "all":
        if specific not in adapters:
            raise ValueError(f"unknown adapter: {specific}")
        return [specific]
    if changed is None:
        return sorted(adapters)
    causes_all = ("compilerbench/", "workloads/", "tests/", ".github/workflows/")
    paths_all = {"bench.py", "admission.py", "catalog.json"}
    if any(path in paths_all or path.startswith(causes_all) for path in changed):
        return sorted(adapters)
    chosen = set()
    for path in changed:
        if re.fullmatch(r"adapters/[a-z0-9][a-z0-9-]*[.]json", path):
            name = Path(path).stem
            if name not in adapters:
                return sorted(adapters)  # Adapter deletion affects the visible roster.
            chosen.add(name)
    return sorted(chosen)


def process_portable(adapter):
    path = ROOT / adapter["entrypoint"]
    executable = shutil.which(adapter["runtime"])
    if not executable:
        raise ValueError(f"{adapter['runtime']} executable missing")
    result = {"source_sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
              "engine_sha256": runner.digest_file(executable), "observations": {}}
    with tempfile.TemporaryDirectory(prefix="compilerbench-admission-") as tmp:
        directory = Path(tmp)
        env = runner.base_env(directory)
        result["version"] = runner.call([executable, "--version"], cwd=directory, env=env).stdout.strip()
        for name, argv in PORTABLE.items():
            expected = w.expected(argv, "base")
            try:
                row = runner.call([executable, str(path), *argv], cwd=directory, env=env, check=False)
                status = "error" if row.returncode else "pass" if (row.stdout, row.stderr) == (expected, "") else "wrong"
                result["observations"][name] = {"status": status, "input": argv, "expected_stdout": expected,
                                                "stdout": row.stdout, "stderr": row.stderr.replace(str(ROOT), "<checkout>"),
                                                "exit": row.returncode}
            except subprocess.TimeoutExpired:
                result["observations"][name] = {"status": "timeout", "input": argv, "expected_stdout": expected}
    return result


def process_portable_aot(adapter):
    path = ROOT / adapter["entrypoint"]
    executable = shutil.which(adapter["compiler"])
    if not executable:
        raise ValueError(f"{adapter['compiler']} executable missing")
    result = {"source_sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
              "engine_sha256": runner.digest_file(executable), "observations": {}}
    with tempfile.TemporaryDirectory(prefix="compilerbench-admission-") as tmp:
        directory = Path(tmp)
        env = runner.base_env(directory)
        env["SIDRA_TARGET_CPU"] = "portable"
        for candidate in ("clang", "clang-19", "clang-18", "clang-20"):
            cc = shutil.which(candidate, path=env["PATH"])
            if cc:
                env["CC"] = cc
                break
        ver = runner.call([executable, "--version"], cwd=directory, env=env)
        result["version"] = (ver.stdout or ver.stderr).splitlines()[0].strip()
        binary = directory / "program"
        build_cmd = [executable, "build", "--release", "--no-cache", "--no-project", "-o", str(binary), str(path)]
        t0 = time.monotonic_ns()
        try:
            compiled = runner.call(build_cmd, cwd=directory, env=env, check=False)
        except subprocess.TimeoutExpired:
            result["compile_status"] = "timeout"
            for name, argv in PORTABLE.items():
                result["observations"][name] = {"status": "timeout", "input": argv,
                                                "expected_stdout": w.expected(argv, "base")}
            return result
        result["compile_ms"] = round((time.monotonic_ns() - t0) / 1_000_000, 3)
        if compiled.returncode != 0 or not binary.is_file():
            result["compile_status"] = "error"
            result["compile_exit"] = compiled.returncode
            result["compile_stderr"] = compiled.stderr.replace(str(ROOT), "<checkout>")[:1000]
            for name, argv in PORTABLE.items():
                result["observations"][name] = {"status": "error", "input": argv,
                                                "expected_stdout": w.expected(argv, "base"),
                                                "stdout": "", "stderr": result["compile_stderr"],
                                                "exit": compiled.returncode}
            return result
        result["compile_status"] = "ok"
        result["binary_bytes"] = binary.stat().st_size
        result["binary_sha256"] = runner.digest_file(binary)
        run_env = runner.base_env(directory)
        for name, argv in PORTABLE.items():
            expected = w.expected(argv, "base")
            r0 = time.monotonic_ns()
            try:
                row = runner.call([str(binary), *argv], cwd=directory, env=run_env, check=False)
                wall_ms = round((time.monotonic_ns() - r0) / 1_000_000, 3)
                status = "error" if row.returncode else "pass" if (row.stdout, row.stderr) == (expected, "") else "wrong"
                result["observations"][name] = {"status": status, "input": argv, "expected_stdout": expected,
                                                "stdout": row.stdout, "stderr": row.stderr.replace(str(ROOT), "<checkout>"),
                                                "exit": row.returncode, "wall_ms": wall_ms}
            except subprocess.TimeoutExpired:
                result["observations"][name] = {"status": "timeout", "input": argv, "expected_stdout": expected}
    return result


def merge_status(statuses):
    for label in ("timeout", "wrong", "error", "blocked", "pass"):
        if label in statuses:
            return label
    return "not-implemented"


def full_coverage(adapter, raw=None, portable=None, error=None):
    cases = case_registry()
    unsupported = set(adapter.get("unsupported_boards", []))
    kind = adapter["pipeline"]
    rounds = [] if raw is None else [row["scenarios"] for row in raw["runs"]
                                     if row["entry"] == adapter.get("native_entry")]
    coverage = {}
    for case, boards in cases.items():
        outcomes = []
        if case.startswith("future."):
            label = "unsupported" if all(board in unsupported for board in boards) else "not-implemented"
        elif case in PORTABLE:
            if portable is not None:
                outcomes = [portable["observations"][case]["status"]]
                label = merge_status(outcomes)
            elif raw is not None:
                controls = raw["controls"][adapter["native_entry"]]["base"]
                argv = PORTABLE[case]
                oracle = next(x for x in controls if x["argv"] == argv)
                outcomes = ["pass" if (oracle["exit"], oracle["stdout"], oracle["stderr"]) ==
                            (0, w.expected(argv, "base"), "") else "wrong"]
                label = merge_status(outcomes)
            else:
                label = "error" if error else "not-implemented"
        elif kind != "c-native-v1":
            label = "unsupported" if kind in ("portable-process-v1", "portable-aot-v1") else "not-implemented"
        elif not rounds:
            label = "error"
        elif case.startswith("diagnostics."):
            name = case.split(".", 1)[1]
            for row in rounds:
                diag = row["diagnostics"]["tests"][name]
                ordinary_rejection = (diag["status"] == "command_failed" and diag["exit"] == 1
                                      and f"negative-{name}.c:" in diag["stderr"] and "error:" in diag["stderr"])
                outcomes.append("pass" if ordinary_rejection else
                                "wrong" if diag["status"] in ("ok", "command_failed") else STATUS[diag["status"]])
            label = merge_status(outcomes)
        else:
            outcomes = [STATUS[row[case]["status"]] for row in rounds]
            label = merge_status(outcomes)
        coverage[case] = {"boards": boards, "status": label, "attempted": len(outcomes), "observations": outcomes}
    counts = {k: 0 for k in ("pass", "wrong", "timeout", "error", "blocked", "unsupported", "not-implemented")}
    for row in coverage.values():
        counts[row["status"]] += 1
    if set(coverage) != set(cases) or sum(counts.values()) != len(cases):
        raise RuntimeError("unaccounted test cases in admission")
    return {"schema": 1, "adapter": adapter["id"], "label": adapter["label"],
            "purpose": "admission only; no published cross-run ranking", "case_count": len(cases),
            "counts": counts, "cases": coverage, "runner_error": error,
            "eligible_for_preview": bool(counts["pass"] and not error and
                                         not any(counts[k] for k in ("wrong", "timeout", "error", "blocked")))}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    matrix = commands.add_parser("matrix", help="select adapters for a PR, or all/one manually")
    mx = matrix.add_mutually_exclusive_group()
    mx.add_argument("--event", type=Path)
    mx.add_argument("--changed", nargs="*")
    mx.add_argument("--adapter", default="all")
    matrix.add_argument("--github-output", type=Path)
    run = commands.add_parser("run", help="run/validate all applicable cases for one adapter")
    run.add_argument("--adapter", required=True)
    run.add_argument("--rounds", type=int, default=2)
    run.add_argument("--out", type=Path, required=True)
    run.add_argument("--cpu", type=int)
    run.add_argument("--gcc", default="gcc")
    run.add_argument("--clang")
    run.add_argument("--clang-include")
    run.add_argument("--clang-library")
    run.add_argument("--tool-path", help="trusted local executable override for portable AOT adapters")
    run.add_argument("--provision", action="store_true", help="extract a checksum-locked release if not installed")
    run.add_argument("--native-data", type=Path, help="verify an existing paired capture for local replay")
    args = parser.parse_args(argv)
    try:
        adapters = load_adapters()
        if args.command == "matrix":
            changed = changed_from_pr(args.event) if args.event else args.changed
            ids = selected(adapters, args.adapter, changed)
            output = {"include": [{"adapter": key} for key in ids]}
            print(json.dumps(output, sort_keys=True))
            if args.github_output:
                with args.github_output.open("a") as file:
                    file.write(f"matrix={json.dumps(output, separators=(',', ':'))}\n")
                    file.write(f"has_adapters={'true' if ids else 'false'}\n")
            return 0
        if args.adapter not in adapters:
            raise ValueError(f"unknown adapter: {args.adapter}")
        adapter = adapters[args.adapter]
        raw = portable = error = None
        try:
            if adapter["pipeline"] == "c-native-v1":
                if args.native_data:
                    raw = runner.read_json(args.native_data)
                else:
                    raw = runner.capture(args.rounds, args.cpu, args.gcc, args.clang,
                                         args.clang_include, args.clang_library, args.out / "raw.json")
                ranking.verify_data(raw)
                if args.native_data:
                    runner.write_json(args.out / "raw.json", raw)
            elif adapter["pipeline"] == "portable-process-v1":
                portable = process_portable(adapter)
                runner.write_json(args.out / "portable.json", portable)
            elif adapter["pipeline"] == "portable-aot-v1":
                if args.tool_path:
                    portable = process_portable_aot(dict(adapter, compiler=runner.trusted_binary(args.tool_path)))
                elif shutil.which(adapter["compiler"]):
                    portable = process_portable_aot(adapter)
                elif args.provision and adapter["id"] == "sidra":
                    registry = versions.read_versions(ROOT, adapters)
                    sidra_locks = stage.load_sidra(registry)
                    if not sidra_locks:
                        raise ValueError("no checksum-locked Sidra release configured")
                    latest = max(sidra_locks, key=versions.version_identity_key)
                    with tempfile.TemporaryDirectory(prefix="compilerbench-toolchain-") as t:
                        staged = stage.unpack_sidra(sidra_locks[latest], Path(t))
                        portable = process_portable_aot(dict(adapter, compiler=staged))
                else:
                    portable = process_portable_aot(adapter)
                runner.write_json(args.out / "portable.json", portable)
        except (ValueError, KeyError, OSError, RuntimeError, subprocess.SubprocessError) as e:
            raw = portable = None
            error = type(e).__name__ + ": " + str(e).replace(str(ROOT), "<checkout>")[:300]
            print(error, file=sys.stderr)
        summary = full_coverage(adapter, raw, portable, error)
        runner.write_json(args.out / "coverage.json", summary)
        print(json.dumps(summary["counts"], sort_keys=True))
        return 0 if summary["eligible_for_preview"] else 1
    except (ValueError, KeyError, OSError, RuntimeError, subprocess.SubprocessError) as e:
        print(f"admission: {e}", file=sys.stderr)
        return 1

if __name__ == "__main__":
    raise SystemExit(main())

