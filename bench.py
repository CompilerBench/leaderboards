#!/usr/bin/env python3
"""CompilerBench CLI. Run only benchmark fixtures and compiler binaries you trust."""
import argparse
from pathlib import Path
import subprocess
import sys

from compilerbench import runner
from compilerbench.ranking import verify_data

DATA = runner.ROOT / "docs" / "data" / "c-native.json"

def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="action", required=True)
    run = sub.add_parser("run", help="capture a fresh same-host GCC/Clang pilot")
    run.add_argument("--out", type=Path, default=DATA)
    run.add_argument("--rounds", type=int, default=10)
    run.add_argument("--cpu", type=int)
    run.add_argument("--gcc", default="gcc")
    run.add_argument("--clang", help="system clang-19/clang or a trusted explicit binary")
    run.add_argument("--clang-include", help="explicit C system compiler headers for a driver-only distribution")
    run.add_argument("--clang-library", help="shared library directory for an unpacked trusted Clang")
    verify = sub.add_parser("verify", help="recompute output oracles and validate the raw evidence")
    verify.add_argument("--data", type=Path, default=DATA)
    render = sub.add_parser("render", help="render the static website and its JSON results")
    render.add_argument("--data", type=Path, default=DATA)
    render.add_argument("--site", type=Path, default=runner.ROOT / "docs")
    render.add_argument("--check", action="store_true", help="fail if generated files do not match")
    render.add_argument("--no-readme", action="store_true", help="don't update the repository's generated README summary")
    args = p.parse_args(argv)
    try:
        if args.action == "run":
            runner.capture(args.rounds, args.cpu, args.gcc, args.clang, args.clang_include,
                           args.clang_library, args.out)
            print("Saved capture", args.out)
        elif args.action == "verify":
            data = runner.read_json(args.data)
            info = verify_data(data)
            print(f"Validated {info['observations']} observations; {info['passed']} passed; "
                  f"{info['failures']} nonpassing; {data['round_count']} paired rounds.")
        else:
            from compilerbench.site import render_site
            render_site(args.data, args.site, args.check, args.no_readme)
    except (KeyError, ValueError, OSError, RuntimeError, subprocess.SubprocessError) as e:
        print(f"compilerbench: {e}", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

