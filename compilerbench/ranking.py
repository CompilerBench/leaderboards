"""Evidence validation and paired, single-metric leaderboard summaries."""
from __future__ import annotations
import hashlib
import math
import random
import re
import statistics

from compilerbench import runner as r
from workloads import project as w

MIN_ROUNDS = 8
BAND = 0.02
STATUS = {"ok", "incorrect", "command_failed", "timeout", "blocked"}
SHA = re.compile("[a-f0-9]{64}")
EVIDENCE_LOG_MAX = 100000
METRICS = {"wall_ms", "cpu_ms", "maxrss_mib", "work_per_s", "bytes", "text_bytes", "check"}


def require(value, message):
    if not value:
        raise ValueError(message)


def natural(value, max_value=(1 << 63) - 1):
    return type(value) is int and 0 <= value <= max_value


def positive(value, max_value=(1 << 63) - 1):
    return natural(value, max_value) and value > 0


def sha(value):
    return isinstance(value, str) and SHA.fullmatch(value) is not None


def transcript(row, context):
    for k in ("stdout", "stderr"):
        require(isinstance(row.get(k), str) and len(row[k]) <= EVIDENCE_LOG_MAX, f"{context}: invalid {k}")
    rc, sig = row.get("exit"), row.get("signal")
    if row["status"] == "timeout":
        require(row.get("measurement") is None and rc is None and sig is None, f"{context}: timeout measurements")
        return
    require(type(rc) is int and -1 <= rc <= 255 and natural(sig, 127), f"{context}: invalid process status")
    require((rc == -1) == (sig != 0), f"{context}: inconsistent process status")
    obs = row["measurement"]
    require(positive(obs["wall_ns"], 120_000_000_000)
            and natural(obs["user_ns"], 120_000_000_000)
            and natural(obs["sys_ns"], 120_000_000_000)
            and natural(obs["maxrss_bytes"], 1 << 50),
            f"{context}: invalid measurements")
    if row["status"] == "ok":
        require(rc == 0 and sig == 0, f"{context}: successful observation has nonzero process status")


def verified_program(oracle, argv, edit, context):
    require(oracle["argv"] == argv, f"{context}: wrong oracle input")
    require((oracle["exit"], oracle["stdout"], oracle["stderr"]) == (0, w.expected(argv, edit), ""),
            f"{context}: output disagrees with independent oracle")


def control_arguments(edit):
    rows = [["project", str(x)] for x in (0, 1, w.MASK)]
    if edit == "base":
        rows += [["mix", "4294967295", "50"], ["walk", "7", "32", "2"], ["parse", "0", "31"]]
    return rows


def validate_catalog(catalog):
    require(catalog["version"] == "catalog-v0.1", "unexpected catalog version")
    ids = set()
    work = set()
    for board in catalog["boards"]:
        ident = board["id"]
        require(isinstance(ident, str) and re.fullmatch("[a-z0-9-]+", ident) and ident not in ids,
                "invalid or duplicate leaderboard ID")
        ids.add(ident)
        for k in ("title", "description", "group"):
            require(isinstance(board[k], str) and bool(board[k]), "missing board label")
        if board.get("status") == "planned":
            require("scenario" not in board and "metric" not in board, f"{ident}: planned board cannot contain scores")
            continue
        scenario, metric, direction = board["scenario"], board["metric"], board["direction"]
        require(scenario in r.SCENARIOS and metric in METRICS, f"{ident}: unsupported scenario or metric")
        require(direction in ("lower", "higher", "check"), f"{ident}: metric direction")
        require((direction == "check") == (scenario == "diagnostics" and metric == "check"), f"{ident}: diagnostics format")
        work.add(scenario)
    require(work == set(r.SCENARIOS), "catalog is missing benchmark scenarios")
    return catalog


def verify_data(data):
    require(data["schema"] == r.SCHEMA and data["lane"] == "c-linux-x86_64-1cpu", "unexpected result schema or lane")
    require(data["grade"] == "same-host pilot", "unknown evidence grade")
    require(data["fingerprints"] == r.protocol_fingerprints(), "capture does not match the checked-out protocol files")
    variants = {edit: w.build_source_digest(edit) for edit in ("base", "private", "interface")}
    require(data["source_variants"] == variants, "source-variant fingerprint mismatch")
    require(data["machine"]["architecture"] == "x86_64" and data["machine"]["concurrency"] == 1
            and natural(data["machine"]["logical_cpu"]), "wrong cohort")
    rounds = data["round_count"]
    require(positive(rounds, 30) and data["order"] == r.fixed_order(rounds), "invalid paired schedule")
    require(set(data["entries"]) == {"gcc", "clang"} and set(data["controls"]) == {"gcc", "clang"},
            "unexpected contender set")
    for e, item in data["entries"].items():
        require(isinstance(item["version"], str) and item["version"] and
                item["target"].startswith("x86_64-") and isinstance(item["label"], str), "invalid toolchain metadata")
        require(set(item["compile_flags"]) == set(r.MODE_FLAGS)
                and all(isinstance(arg, str) for flags in item["compile_flags"].values() for arg in flags),
                "invalid toolchain flags")
        for name, digest in item["components_sha256"].items():
            require(isinstance(name, str) and "/" not in name and sha(digest), "invalid toolchain digest")
        require({"ld.bfd", "make", "assembler"}.issubset(item["components_sha256"]), "tool receipts missing")
        require(set(data["controls"][e]) == set(variants), f"{e}: missing clean controls")
        for edit in variants:
            controls = data["controls"][e][edit]
            args = control_arguments(edit)
            require(len(controls) == len(args), f"{e}/{edit}: missing control")
            for row, argv in zip(controls, args):
                verified_program(row, argv, edit, f"{e}/{edit} control")
    for component in ("ld.bfd", "make", "assembler"):
        require(len({i["components_sha256"][component] for i in data["entries"].values()}) == 1,
                f"comparison has different {component} binaries")
    require(len(data["runs"]) == rounds * 2, "missing contender or round")
    passed = failures = 0
    schedule = [(i, e) for i, entries in enumerate(data["order"]) for e in entries]
    for series, (rnd, entry) in zip(data["runs"], schedule):
        require((series["round"], series["entry"]) == (rnd, entry), "raw rows do not match the declared order")
        tasks = series["scenarios"]
        require(set(tasks) == set(r.SCENARIOS), f"round {rnd}/{entry}: missing or unknown observation")
        require(isinstance(tasks["clean-release"], dict), "missing build prerequisite")
        cold = tasks["clean-release"]
        release_scenarios = {"inc-noop", "inc-private", "inc-interface", "startup",
                             "run-mix", "run-graph", "run-parse", "artifact"}
        for case, row in tasks.items():
            ctx = f"round {rnd}/{entry}/{case}"
            status = row["status"]
            require(status in STATUS, f"{ctx}: invalid status")
            passed += status == "ok"
            failures += status != "ok"
            if case in release_scenarios and cold["status"] != "ok":
                require(status == "blocked", f"{ctx}: valid result cannot follow a failed release build")
            if status == "blocked":
                require(case in release_scenarios and cold["status"] != "ok" and
                        row["reason"] == "release build failed", f"{ctx}: invalid blocker")
                continue
            if case not in ("artifact", "diagnostics"):
                transcript(row, ctx)
            if case == "front-end" and status == "ok":
                require(row["argv"][-2:] == ["-fsyntax-only", "bench.c"] and row["stderr"] == "",
                        f"{ctx}: front-end contract mismatch")
            elif case in r.COUNTS and status == "ok":
                edit = r.EDIT.get(case, "base")
                require(row["edit"] == edit and row["source_sha256"] == variants[edit], f"{ctx}: source state")
                counts = [0, 0]
                for line in row["stdout"].splitlines():
                    if line.startswith(f"<{entry}> ") and " -c " in line:
                        counts[0] += 1
                    if line.startswith(f"<{entry}> ") and line.endswith(" -o program"):
                        counts[1] += 1
                require(row["actions"] == counts == list(r.COUNTS[case])
                        and row["argv"][:4] == ["/usr/bin/make", "--no-print-directory", "-j1", "all"],
                        f"{ctx}: incorrect build actions or invocation")
                require(sha(row["artifact_sha256"]), f"{ctx}: missing executable digest")
                args = w.args_for(case, rnd)
                verified_program(row["oracle"], args, edit, ctx)
                if case.startswith("inc-"):
                    confidence = row["oracle"]
                    require((confidence["reference_exit"], confidence["reference_stdout"]) ==
                            (0, w.expected(args, edit)), f"{ctx}: no correct fresh edited control")
                    if edit == "base":
                        require(cold["artifact_sha256"] == row["artifact_sha256"], f"{ctx}: no-op changed the executable")
                    else:
                        require(cold["artifact_sha256"] != row["artifact_sha256"]
                                and w.expected(args, edit) != w.expected(args, "base"),
                                f"{ctx}: stale executable or unobserved edit")
            elif case in ("startup", "run-mix", "run-graph", "run-parse") and status == "ok":
                args = w.args_for(case, rnd)
                verified_program(row, args, "base", ctx)
                require(row["work"] == w.expected_work(args), f"{ctx}: invalid work count")
                require(cold["artifact_sha256"] == row["artifact_sha256"], f"{ctx}: wrong executable")
            elif case == "artifact" and status == "ok":
                require(positive(row["bytes"]) and positive(row["text_bytes"], row["bytes"])
                        and row["artifact_sha256"] == cold["artifact_sha256"], f"{ctx}: invalid size evidence")
                m = re.search(r"(?m)^[.]text\s+(\d+)\s+\d+\s*$", row["size_stdout"])
                require(m and int(m[1]) == row["text_bytes"], f"{ctx}: .text disagrees with size output")
                require(isinstance(row["dynamic_libraries"], list) and
                        all(re.fullmatch(r"[A-Za-z0-9._+-]+", x) for x in row["dynamic_libraries"]),
                        f"{ctx}: invalid dynamic dependencies")
            elif case == "diagnostics":
                require(set(row["tests"]) == set(w.NEGATIVES), f"{ctx}: negative controls missing")
                for name, diagnostic in row["tests"].items():
                    transcript(diagnostic, ctx)
                    if status == "ok":
                        require(diagnostic["status"] == "command_failed" and diagnostic["exit"] == 1
                                and diagnostic["argv"][-1] == f"negative-{name}.c"
                                and f"negative-{name}.c:" in diagnostic["stderr"]
                                and "error:" in diagnostic["stderr"], f"{ctx}: invalid input was not rejected as C")
    return {"observations": passed + failures, "passed": passed, "failures": failures}


def metric_value(row, metric):
    if metric in ("bytes", "text_bytes"):
        return row[metric]
    m = row["measurement"]
    if metric == "wall_ms":
        return m["wall_ns"] / 1_000_000
    if metric == "cpu_ms":
        return (m["user_ns"] + m["sys_ns"]) / 1_000_000
    if metric == "maxrss_mib":
        return m["maxrss_bytes"] / (1 << 20)
    if metric == "work_per_s":
        return row["work"] * 1000 / m["wall_ns"]
    raise ValueError(f"unknown metric {metric}")


def interval(samples, key, resamples=3000):
    """Deterministic paired percentile-bootstrap interval; rounds are the resampling unit."""
    seed = int.from_bytes(hashlib.sha256(key.encode()).digest()[:8], "big")
    rng = random.Random(seed)
    medians = sorted(statistics.median(rng.choices(samples, k=len(samples))) for _ in range(resamples))
    return medians[math.floor(.025 * resamples)], medians[math.ceil(.975 * resamples) - 1]


def pair_evidence(a, b, av, bv, board_id, direction, threshold=BAND):
    n = len(av)
    require(n == len(bv), "unequal paired observations")
    if n < MIN_ROUNDS:
        return {"status": "insufficient", "a": a, "b": b, "pairs": n, "median_ratio": None, "ci95": None}
    log_ratios = [math.log(x / y) for x, y in zip(av, bv)]
    ratio = math.exp(statistics.median(log_ratios))
    lo, hi = map(math.exp, interval(log_ratios, f"{board_id}:{a}:{b}"))
    lower, higher = 1 / (1 + threshold), 1 + threshold
    if lower <= lo and hi <= higher:
        status = "practically-equivalent"
    elif hi < lower:
        status = "a-leads" if direction == "lower" else "b-leads"
    elif lo > higher:
        status = "b-leads" if direction == "lower" else "a-leads"
    else:
        status = "inconclusive"
    return {"status": status, "a": a, "b": b, "pairs": n, "median_ratio": ratio, "ci95": [lo, hi]}


def board_results(data, catalog):
    checks = verify_data(data)
    validate_catalog(catalog)
    roster = {entry: [row["scenarios"] for row in data["runs"] if row["entry"] == entry]
              for entry in data["entries"]}
    boards = []
    for board in catalog["boards"]:
        if board.get("status") == "planned":
            boards.append(board)
            continue
        metric, scenario = board["metric"], board["scenario"]
        observations, rows = {}, []
        for entry, runs in roster.items():
            evidence = [t[scenario] for t in runs]
            ok = [row for row in evidence if row["status"] == "ok"]
            failures = len(ok) != len(evidence)
            gate = all(t["diagnostics"]["status"] == "ok" for t in runs)
            values = None if metric == "check" else [metric_value(row, metric) for row in ok]
            eligible = bool(ok and not failures and gate and
                            (values is None or all(v > 0 for v in values)))
            if eligible and values is not None:
                observations[entry] = values
            rows.append({"entry": entry, "eligible": eligible, "verified": len(ok), "attempted": len(evidence),
                         "statuses": sorted({row["status"] for row in evidence}),
                         "reason": ("failure in this board's fixture" if failures else
                                    "negative control failed" if not gate else
                                    "zero/unmeasured metric" if not eligible else None),
                         "median": statistics.median(values) if eligible and values is not None else None,
                         "range": [min(values), max(values)] if eligible and values is not None else None})
        direction = board["direction"]
        # Point estimates determine only display order. Pairwise decisions are never a sort comparator.
        rows.sort(key=lambda row: (row["median"] is None,
                                    (row["median"] or 0) * (1 if direction != "higher" else -1), row["entry"]))
        entries = sorted(observations)
        pair = [pair_evidence(a, b, observations[a], observations[b], board["id"], direction)
                for i, a in enumerate(entries) for b in entries[i+1:]]
        wins = {entry: set() for entry in entries}
        for p in pair:
            if p["status"] == "a-leads":
                wins[p["a"]].add(p["b"])
            elif p["status"] == "b-leads":
                wins[p["b"]].add(p["a"])
        lead = next((k for k, others in wins.items() if len(entries) == len(data["entries"])
                     and len(entries) > 1 and len(others) == len(entries) - 1), None)
        status = ("checks" if direction == "check" else "measured" if pair else "no-comparison")
        boards.append({**board, "status": status, "rows": rows, "pairwise": pair, "leader": lead})
    return {"schema": 1, "lane": data["lane"], "cohort_grade": data["grade"], "machine": data["machine"],
            "entries": data["entries"], "checks": checks, "rounds": data["round_count"],
            "threshold_fraction": BAND, "minimum_paired_rounds": MIN_ROUNDS,
            "measurement_utc": data["started_utc"], "boards": boards}

