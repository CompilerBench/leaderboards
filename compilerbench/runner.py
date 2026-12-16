"""Capture same-source C measurements without downloads or third-party submissions."""
from __future__ import annotations
from dataclasses import dataclass
import datetime
from functools import lru_cache
import hashlib
import json
import os
from pathlib import Path
import platform
import random
import re
import shutil
import signal
import subprocess
import tempfile

from workloads import project as w

ROOT = Path(__file__).resolve().parent.parent
SCHEMA = 1
SCENARIOS = (
    "front-end", "clean-debug", "clean-release", "inc-noop", "inc-private",
    "inc-interface", "startup", "run-mix", "run-graph", "run-parse", "artifact", "diagnostics",
)
EDIT = {"inc-private": "private", "inc-interface": "interface"}
CFLAGS = ("-std=c11", "-march=x86-64", "-mtune=generic", "-Wall", "-Wextra", "-Werror")
MODE_FLAGS = {"debug": ("-O0", "-g"), "release": ("-O2", "-DNDEBUG"), "front": ()}
COUNTS = {"clean-debug": (w.UNITS, 1), "clean-release": (w.UNITS, 1),
          "inc-noop": (0, 0), "inc-private": (1, 1), "inc-interface": (w.UNITS, 1)}
SCRIPT_FILES = ("bench.py", "compilerbench/runner.py", "compilerbench/ranking.py",
                "workloads/bench.c", "workloads/probe.c", "workloads/project.py", "catalog.json")
SAFE_PATH = re.compile(r"[-A-Za-z0-9_./+]+")
LIMIT_S = 40
SEED = 6280519


def digest_bytes(value):
    return hashlib.sha256(value).hexdigest()


@lru_cache(maxsize=80)
def digest_file(path):
    with Path(path).open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def read_json(path):
    def reject_constants(s):
        raise ValueError(f"non-finite JSON value: {s}")
    def reject_duplicate_keys(pairs):
        row = {}
        for k, value in pairs:
            if k in row:
                raise ValueError(f"duplicate JSON key: {k}")
            row[k] = value
        return row
    with Path(path).open() as f:
        return json.load(f, parse_constant=reject_constants, object_pairs_hook=reject_duplicate_keys)


def write_json(path, data):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(data, sort_keys=True, ensure_ascii=False, indent=2, allow_nan=False) + "\n")
    temporary.replace(path)


def protocol_fingerprints():
    return {name: digest_bytes((ROOT / name).read_bytes()) for name in SCRIPT_FILES}


def trusted_binary(value):
    resolved = shutil.which(value) if value else None
    if not resolved:
        raise ValueError(f"executable not available: {value}")
    path = str(Path(resolved).absolute())
    if not SAFE_PATH.fullmatch(path):
        raise ValueError("executable path contains unsupported characters")
    return path


def base_env(work):
    home = work / "home"
    home.mkdir(exist_ok=True)
    return {"PATH": "/usr/bin:/bin", "HOME": str(home), "XDG_CACHE_HOME": str(home / "cache"),
            "LC_ALL": "C", "TZ": "UTC", "SOURCE_DATE_EPOCH": "1"}


def call(argv, *, cwd, env, check=True):
    return subprocess.run(argv, cwd=cwd, env=env, stdin=subprocess.DEVNULL, capture_output=True,
                          check=check, text=True, errors="replace", timeout=LIMIT_S)


@dataclass(frozen=True)
class Tool:
    key: str
    bin: str
    include: str | None
    library: str | None
    linker: str = "/usr/bin/ld.bfd"

    def env(self, root):
        env = base_env(root)
        if self.library:
            env["LD_LIBRARY_PATH"] = self.library
        return env

    def flags(self, mode):
        include = ("-isystem", self.include) if self.include else ()
        return CFLAGS + MODE_FLAGS[mode] + include

    def link_flags(self):
        if self.key == "clang":
            return ("-fuse-ld=bfd", f"--ld-path={self.linker}")
        return ("-fuse-ld=bfd", f"-B{Path(self.linker).parent}/")

    def scrub(self, value, work=None):
        mapping = [(self.bin, f"<{self.key}>"), (self.include, "<system-headers>"),
                   (self.library, "<private-tool-library>"), (str(ROOT), "<checkout>")]
        if work is not None:
            mapping.append((str(work), "<sample>"))
        for item, label in sorted(mapping, key=lambda item: len(item[0] or ""), reverse=True):
            if item:
                value = value.replace(item, label)
        return value

    def disclose(self, work):
        env = self.env(work)
        version = call([self.bin, "--version"], cwd=work, env=env).stdout.splitlines()[0]
        resolved = Path(self.bin).resolve()
        target = call([self.bin, "-dumpmachine"], cwd=work, env=env).stdout.strip()
        components = {resolved.name: digest_file(str(resolved)),
                      "ld.bfd": digest_file(self.linker),
                      "make": digest_file("/usr/bin/make"),
                      "assembler": digest_file("/usr/bin/as")}
        header_fingerprint = None
        if self.include:
            include_dir = Path(self.include)
            headers = ("stddef.h", "stdint.h", "limits.h", "float.h")
            header_fingerprint = {name: digest_file(str(include_dir / name)) for name in headers}
        if self.key == "gcc":
            cc1 = call([self.bin, "-print-prog-name=cc1"], cwd=work, env=env).stdout.strip()
            if not Path(cc1).is_file():
                raise ValueError("GCC did not resolve cc1")
            components["cc1"] = digest_file(cc1)
        # Public data records only component names and checksums, never ambient host paths.
        lines = call(["/usr/bin/ldd", self.bin], cwd=work, env=env).stdout
        for line in lines.splitlines():
            m = re.search(r"(?:=>\s+|\s)(/[^\s]+)\s+\(", line)
            if m:
                library = m[1]
                components[Path(library).name] = digest_file(library)
            elif "not found" in line:
                raise ValueError("unresolved compiler library")
        return {"label": "GCC" if self.key == "gcc" else "Clang", "version": version, "target": target,
                "components_sha256": components, "compile_flags": {
                    mode: [self.scrub(f) for f in self.flags(mode)] for mode in MODE_FLAGS},
                "link_flags": list(self.link_flags()), "shared_header_sha256": header_fingerprint}


def require_directory(p):
    if p is None:
        return None
    p = str(Path(p).absolute())
    if not SAFE_PATH.fullmatch(p) or not Path(p).is_dir():
        raise ValueError(f"invalid directory for compiler configuration: {p}")
    return p


def bench_clock(probe, cmd, cwd, env, *, timeout_s=LIMIT_S):
    stdout = cwd / ".cb-stdout"
    stderr = cwd / ".cb-stderr"
    proc = subprocess.Popen([str(probe), str(stdout), str(stderr), *cmd], cwd=cwd, env=env,
                            stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, start_new_session=True, text=True)
    try:
        report, helper_error = proc.communicate(timeout=timeout_s)
    except subprocess.TimeoutExpired:
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        proc.communicate()
        return {"status": "timeout", "measurement": None,
                "stdout": "", "stderr": "", "exit": None, "signal": None}
    if proc.returncode != 0:
        raise RuntimeError("measurement probe failed: " + helper_error[:100])
    wall, user, sys, rss, rc, sig = map(int, report.strip().split())
    return {"status": "ok" if rc == 0 and sig == 0 else "command_failed",
            "measurement": {"wall_ns": wall, "user_ns": user, "sys_ns": sys, "maxrss_bytes": rss * 1024},
            "stdout": stdout.read_text(errors="replace"), "stderr": stderr.read_text(errors="replace"),
            "exit": rc, "signal": sig}


def clean_snapshot(folder, edit="base"):
    folder.mkdir()
    for k, source in w.project_sources(edit).items():
        (folder / k).write_text(source)


def put_edit(folder, edit):
    before, after = w.project_sources(), w.project_sources(edit)
    for name, source in after.items():
        if source != before[name]:
            p = folder / name
            newest_obj = max(q.stat().st_mtime_ns for q in folder.glob("*.o"))
            p.write_text(source)
            if p.stat().st_mtime_ns <= newest_obj:
                raise RuntimeError("source edit mtime did not advance beyond the objects")


def public_location(text, tool,  work):
    return tool.scrub(text, work)


def build_action(tool, probe, folder, workspace, mode):
    flags = " ".join(tool.flags(mode))
    ldflags = " ".join(tool.link_flags())
    cmd = ["/usr/bin/make", "--no-print-directory", "-j1", "all", f"CC={tool.bin}",
           f"CFLAGS={flags}", f"LDFLAGS={ldflags}"]
    data = bench_clock(probe, cmd, folder, tool.env(workspace))
    count = [0, 0]
    for line in data["stdout"].splitlines():
        if line.startswith(tool.bin + " ") and " -c " in line:
            count[0] += 1
        if line.startswith(tool.bin + " ") and line.endswith(" -o program"):
            count[1] += 1
    data["actions"] = count
    data["stdout"] = public_location(data["stdout"], tool, workspace)
    data["stderr"] = public_location(data["stderr"], tool, workspace)
    data["argv"] = [public_location(arg, tool, workspace) for arg in cmd]
    return data


def execution_check(binary, argv, workspace):
    out = call([str(binary), *argv], cwd=binary.parent, env=base_env(workspace), check=False)
    return {"exit": out.returncode, "stdout": out.stdout, "stderr": out.stderr}


def build_sample(scenario, folder, tool, probe, workspace, rnd, reference=None):
    edit = EDIT.get(scenario, "base")
    profile = "debug" if scenario == "clean-debug" else "release"
    result = build_action(tool, probe, folder, workspace, profile)
    wanted = COUNTS[scenario]
    result.update({"edit": edit, "source_sha256": w.build_source_digest(edit),
                   "artifact_sha256": None, "oracle": None})
    if result["status"] != "ok":
        return result
    if result["actions"] != list(wanted) or not (folder / "program").is_file():
        result["status"] = "incorrect"
        return result
    binary = folder / "program"
    argv = w.args_for(scenario, rnd)
    output = execution_check(binary, argv, workspace)
    expected = w.expected(argv, edit)
    result["artifact_sha256"] = digest_bytes(binary.read_bytes())
    result["oracle"] = {"argv": argv, **output, "reference_stdout": None, "reference_exit": None}
    if reference is not None:
        control = execution_check(reference, argv, workspace)
        result["oracle"]["reference_stdout"] = control["stdout"]
        result["oracle"]["reference_exit"] = control["exit"]
    if (output["exit"], output["stdout"], output["stderr"]) != (0, expected, ""):
        result["status"] = "incorrect"
    if reference is not None and (control["exit"], control["stdout"], control["stderr"]) != (0, expected, ""):
        result["status"] = "incorrect"
    return result


def focused_compile(tool, probe, folder, workspace, filename):
    cmd = [tool.bin, *tool.flags("front"), "-pedantic-errors", "-fsyntax-only", filename]
    data = bench_clock(probe, cmd, folder, tool.env(workspace))
    data["stdout"] = tool.scrub(data["stdout"], workspace)
    data["stderr"] = tool.scrub(data["stderr"], workspace)
    data["argv"] = [tool.scrub(arg, workspace) for arg in cmd]
    return data


def check_diagnostics(tool, probe, folder, workspace):
    data = {}
    for name, source in w.NEGATIVES.items():
        filename = f"negative-{name}.c"
        (folder / filename).write_text(source)
        data[name] = focused_compile(tool, probe, folder, workspace, filename)
    passed = all(row["exit"] not in (None, 0, -1, 126, 127)
                 and row["signal"] == 0 and "error:" in row["stderr"] for row in data.values())
    return {"status": "ok" if passed else "incorrect", "tests": data}


def run_native(tool, probe, folder, workspace, scenario, rnd):
    argv = w.args_for(scenario, rnd)
    expected = w.expected(argv, "base")
    program = folder / "program"
    data = bench_clock(probe, [str(program), *argv], folder, base_env(workspace))
    data["argv"] = argv
    data["work"] = w.expected_work(argv)
    data["artifact_sha256"] = digest_bytes(program.read_bytes())
    if data["status"] == "ok" and (data["stdout"], data["stderr"]) != (expected, ""):
        data["status"] = "incorrect"
    return data


def get_artifact(folder, workspace):
    program = folder / "program"
    tool = "/usr/bin/size"
    r = call([tool, "-A", "program"], cwd=folder, env=base_env(workspace))
    re_l = re.search(r"(?m)^[.]text\s+(\d+)\s+\d+\s*$", r.stdout)
    if not re_l:
        raise RuntimeError("GNU size did not provide .text")
    needed = call(["/usr/bin/readelf", "-d", "program"], cwd=folder, env=base_env(workspace))
    return {"status": "ok", "bytes": program.stat().st_size, "text_bytes": int(re_l[1]),
            "artifact_sha256": digest_bytes(program.read_bytes()),
            "dynamic_libraries": re.findall(r"\(NEEDED\).*\[([^]]+)\]", needed.stdout),
            "size_stdout": r.stdout}


def fixed_order(rounds):
    rng = random.Random(SEED)
    result = []
    for _ in range(0, rounds, 2):
        block = ["gcc", "clang"]
        rng.shuffle(block)
        result.extend([block, block[::-1]])
    return result[:rounds]


def initialization(tool, probe, workspace):
    """Fresh untimed edited control and boundary correctness for each competitor."""
    root = workspace / f"control-{tool.key}"
    root.mkdir()
    reference = {}
    for edit in ("base", "private", "interface"):
        folder = root / edit
        clean_snapshot(folder, edit)
        data = build_action(tool, probe, folder, workspace, "release")
        if data["status"] != "ok" or data["actions"] != [w.UNITS, 1]:
            raise RuntimeError(f"{tool.key}: control build failed: " + data["stderr"][:230])
        binary = folder / "program"
        args = [["project", str(seed)] for seed in (0, 1, w.MASK)]
        if edit == "base":
            args += [["mix", "4294967295", "50"], ["walk", "7", "32", "2"], ["parse", "0", "31"]]
        evidence = [dict(argv=argv, **execution_check(binary, argv, workspace)) for argv in args]
        for row in evidence:
            if (row["exit"], row["stdout"], row["stderr"]) != (0, w.expected(row["argv"], edit), ""):
                raise RuntimeError("independent control failed")
        reference[edit] = (binary, evidence)
    return reference


def run_arm(tool, probe, workspace, rnd, controls):
    arm = workspace / f"r{rnd:02d}-{tool.key}"
    arm.mkdir()
    out = {}
    debug = arm / "clean-debug"
    cold = arm / "clean-release"
    clean_snapshot(debug)
    clean_snapshot(cold)
    out["front-end"] = focused_compile(tool, probe, cold, workspace, "bench.c")
    out["clean-debug"] = build_sample("clean-debug", debug, tool, probe, workspace, rnd)
    out["clean-release"] = build_sample("clean-release", cold, tool, probe, workspace, rnd)
    if out["clean-release"]["status"] != "ok":
        for scenario in (*COUNTS, "startup", "run-mix", "run-graph", "run-parse", "artifact"):
            out.setdefault(scenario, {"status": "blocked", "reason": "release build failed"})
    else:
        for scenario in ("inc-noop", "inc-private", "inc-interface"):
            folder = arm / scenario
            shutil.copytree(cold, folder)
            edit = EDIT.get(scenario, "base")
            if edit != "base":
                put_edit(folder, edit)
            out[scenario] = build_sample(scenario, folder, tool, probe, workspace, rnd, controls[edit][0])
        for scenario in ("startup", "run-mix", "run-graph", "run-parse"):
            out[scenario] = run_native(tool, probe, cold, workspace, scenario, rnd)
        out["artifact"] = get_artifact(cold, workspace)
    out["diagnostics"] = check_diagnostics(tool, probe, cold, workspace)
    return {"round": rnd, "entry": tool.key, "scenarios": out}


def machine(cpu):
    model = re.search(r"(?m)^model name\s*:\s*(.+)$", Path("/proc/cpuinfo").read_text())
    osrel = platform.freedesktop_os_release()
    return {"architecture": platform.machine(), "distribution": osrel.get("PRETTY_NAME", "Linux"),
            "kernel": platform.release(), "cpu_model": model[1] if model else "Unknown",
            "logical_cpu": cpu, "concurrency": 1, "physical_core_exclusivity": "not verified",
            "virtualization": "cloud shared host", "process_memory": "Linux wait4 ru_maxrss; not aggregate",
            "os_page_cache": "not reset", "build_cache": "new objects for clean; copied baseline for edits"}


def capture(rounds, cpu, gcc, clang, clang_include, clang_library, output):
    if platform.system() != "Linux" or platform.machine() != "x86_64":
        raise ValueError("v0.1 native pilot requires Linux x86-64")
    if not 1 <= rounds <= 30:
        raise ValueError("rounds must be 1–30")
    processors = os.sched_getaffinity(0)
    cpu = min(processors) if cpu is None else cpu
    if cpu not in processors:
        raise ValueError(f"CPU {cpu} outside allowed affinity: {sorted(processors)}")
    os.sched_setaffinity(0, {cpu})
    clang = clang or shutil.which("clang-19") or shutil.which("clang")
    tools = {t.key: t for t in (Tool("gcc", trusted_binary(gcc), None, None),
                                 Tool("clang", trusted_binary(clang), require_directory(clang_include),
                                      require_directory(clang_library)))}
    # Prime independent oracles outside timing. Only community-reviewed, checked-in code is invoked.
    for i in range(min(rounds, 2)):
        for task in ("run-mix", "run-graph", "run-parse"):
            w.expected(w.args_for(task, i), "base")
    with tempfile.TemporaryDirectory(prefix="compilerbench-") as tmp:
        work = Path(tmp)
        probe = work / "probe"
        call([tools["gcc"].bin, "-std=c11", "-O2", "-Wall", "-Werror",
              str(w.WORKLOAD / "probe.c"), "-o", str(probe)], cwd=work, env=base_env(work))
        metadata = {k: t.disclose(work) for k, t in tools.items()}
        controls = {k: initialization(t, probe, work) for k, t in tools.items()}
        data = {"schema": SCHEMA, "lane": "c-linux-x86_64-1cpu", "grade": "same-host pilot",
                "started_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                "fingerprints": protocol_fingerprints(),
                "source_variants": {key: w.build_source_digest(key) for key in ("base", "private", "interface")},
                "machine": machine(cpu), "entries": metadata,
                "round_count": rounds, "order": fixed_order(rounds), "runs": [],
                "controls": {k: {edit: info[1] for edit, info in cases.items()} for k, cases in controls.items()}}
        for rnd, entries in enumerate(data["order"]):
            for key in entries:
                print(f"round {rnd + 1}/{rounds}: {key}", flush=True)
                row = run_arm(tools[key], probe, work, rnd, controls[key])
                data["runs"].append(row)
        # Explicit tool aliases only, even for raw transcripts.
        write_json(output, data)
        return data

