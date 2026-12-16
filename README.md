# CompilerBench

Independent, reproducible compiler leaderboards. Build speed, edit feedback,
runtime and latency, artifacts, memory, diagnostics, tools, JIT and Wasm, and
real projects are separate comparisons. No universal compiler or language score.

- [Browsable leaderboard](https://compilerbench.github.io/leaderboards/) (GitHub Pages from docs/)
- [Compare by publication date](https://compilerbench.github.io/leaderboards/#compare) or [browse compiler versions](https://compilerbench.github.io/leaderboards/#boards).
- [Full board catalog](catalog.json)
- [Contribute a language or exact version](CONTRIBUTING.md)
- [Method, scope and reproduction](docs/PROTOCOL.md)
- [GitHub-hosted adapter workflow](.github/workflows/admission.yml)

## Evidence and version curves

<!-- GENERATED: START -->
**18 boards with evidence · 49 planned · 10 paired rounds.**

240/240 observations passed; same-source C, Linux x86-64, same host and one pinned logical CPU.

| Board | GCC | Clang | Pilot decision |
|---|---:|---:|---|
| C front-end latency | 8.38 ms | 27.37 ms | GCC leads in this pilot. |
| C front-end max RSS | 8.00 MiB | 58.83 MiB | GCC leads in this pilot. |
| Cold debug build | 817.59 ms | 1,760.7 ms | GCC leads in this pilot. |
| Cold optimized build | 1,099.3 ms | 2,120.4 ms | GCC leads in this pilot. |
| Cold optimized build CPU | 1,080.8 ms | 2,102.4 ms | GCC leads in this pilot. |
| Cold optimized build max RSS | 18.38 MiB | 74.69 MiB | GCC leads in this pilot. |
| Build with no changes | 6.16 ms | 6.20 ms | No separated leader: evidence is inconclusive. |
| Private implementation edit | 37.40 ms | 75.82 ms | GCC leads in this pilot. |
| Public header edit | 1,097.9 ms | 2,088.5 ms | GCC leads in this pilot. |
| Private edit CPU | 37.14 ms | 75.53 ms | GCC leads in this pilot. |
| Tiny command turnaround | 0.545 ms | 0.559 ms | No separated leader: evidence is inconclusive. |
| Integer mixing throughput | 491.19 M steps/s | 501.83 M steps/s | No separated leader: evidence is inconclusive. |
| Graph traversal throughput | 92.74 M visits/s | 122.63 M visits/s | Clang leads in this pilot. |
| Arithmetic parsing throughput | 13.52 M expr/s | 13.64 M expr/s | No separated leader: evidence is inconclusive. |
| Graph traversal max RSS | 5.38 MiB | 5.38 MiB | Practically equivalent within 2%. |
| Executable file size | 40,872 bytes | 41,016 bytes | Practically equivalent within 2%. |
| ELF .text size | 22,368 bytes | 23,072 bytes | GCC leads in this pilot. |
| Basic compiler rejection | Pass | Pass | Verified check; not a performance ranking. |

**Version history** (each campaign is separate from the GCC/Clang table):
- GCC 12.4.0+debian.5 / 13.3.0+debian.16 / 14.2.0+debian.19; 12 interleaved rounds per release. [Raw campaign](docs/data/gcc-versions.json).

[Campaign index](docs/data/campaigns/index.json)

Raw observations: [c-native.json](docs/data/c-native.json) · Computed results: [report.json](docs/data/report.json)
<!-- GENERATED: END -->

Measured metrics are for GCC 14.2.0 and Clang 19.1.7 on this workload and host,
not a claim about language performance in general. The raw capture records the
exact compiler versions, hashes, flags, per-sample logs, cache states, and
correctness evidence. Planned boards have no numeric score.

## Reproduce

On a trusted Linux x86-64 machine with Python 3.11+, GCC, Clang, GNU make and
GNU binutils:

1. **Audit this capture:** python3 bench.py verify
2. **Rebuild this page and JSON:** python3 bench.py render --check
3. **Get a new comparable pair of compiler results:** python3 bench.py run --rounds 10 --out local-c-native.json
4. **Render a local preview of your run:** python3 bench.py render --data local-c-native.json --site local-site --no-readme
5. **View the static build:** python3 -m http.server 8000 --directory docs then open http://localhost:8000/.

The compiler run only invokes known checked-in workloads and trusted, locally
selected compiler binaries. It does not download dependencies or discover paths
from a submitted program.

## Add a language or compiler

See [the contribution walkthrough](CONTRIBUTING.md) for exact version records,
scaffolding, preview checks, and when a PR can update an official curve.

Place a JSON descriptor in adapters/ and add its self-contained fixture under
workloads/. For a portable interpreter use portable-process-v1, with a Node,
Python or Ruby source file. The Node adapter is a fully executable example.
Those small fixtures validate common semantics, not relative speed. For a
different build/target model add a reviewed pipeline and explicit cases, then
register it. The initial native pipeline runs fixed GCC/Clang configurations.

On a PR changing an adapter the GitHub-hosted job accounts for every registered
case for that adapter. A shared harness, fixture or protocol change runs all
registered adapters. Inspect the per-job raw data and coverage.json artifact:
pass, wrong, timeout, error, blocked, unsupported and not-implemented are
separate outcomes. An unsupported case never becomes a pass. Read-only
disposable GitHub-hosted runners are for admission and within-job previews, not
a common reference machine for official rankings.

Local CI equivalents:

    python3 -m unittest discover -s tests -v
    python3 admission.py matrix --changed adapters/node.json
    python3 admission.py run --adapter node --out /tmp/compilerbench-node
    python3 admission.py run --adapter gcc --out /tmp/compilerbench-gcc --rounds 2

The site is HTML rendered from checked-in evidence, with no hosted dependency
besides GitHub Pages. To publish it, configure GitHub Pages to serve main:/docs.


The date explorer distinguishes verified Pages publication from measurement time. A dashed
carry is the most recent valid value, not a sample or ranking. The separately selectable
C/JavaScript preview uses actual local capture dates and never enters the official boards.
