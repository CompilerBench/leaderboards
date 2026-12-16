# CompilerBench repository guidance

Use Python 3.10+ and the standard library. Keep benchmark fixtures bounded,
reviewable, deterministic and independently checked. Read docs/PROTOCOL.md
before changing a workload, adapter, ranking policy or result format.

Run python3 -m unittest discover -s tests -v and python3 bench.py verify.
Regenerate static output and run python3 bench.py render --check. Never edit
scores by hand. Never run unreviewed benchmark submissions on an official
runner or add per-workload optimization to the default lane.

