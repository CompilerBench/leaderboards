# CompilerBench protocol v0.1

## Comparison units and scope

A result is a pinned toolchain, target, runtime, flags, workload, mode, hardware
and evidence cohort. Do not use separate GitHub-hosted runners or different
build contracts in the same comparison. Keep three tracks:

1. **Same-source:** the same source and output contract under different
   compilers. The only ranked v0.1 cohort is the Linux native C pilot.
2. **Controlled cross-language:** same algorithm, numerical semantics, timing
   boundaries and work. Portable admission demonstrates correctness on three
   tiny shared inputs, not ranked performance.
3. **Real projects and idiomatic programs:** allow natural libraries and
   frameworks; disclose them. Compare versions within a pinned project.
   GHC/MMLF Frozen is a future real-project case; a partial bootstrap or cached
   replay cannot complete it.

Use separate lanes for default vs tuned, optimization levels, target ISA,
architecture, CPU count, parallel jobs, GC/RC, AOT/JIT/interpreter, and host vs
target runtimes. For a cache-reuse attribution both arms must use the same
compiler flags and archive members/layout; a legacy monolithic fresh runtime
vs a split v3 archive only compares workflows.

## Linux native C pilot

- The generated project has 55 leaf units, 7 group units, one common unit
  and one driver for 64 translation units. All share a generated public header.
  GCC and Clang get the same C11, generic x86-64, warning policy, and C source;
  debug is -O0 -g and optimized is -O2 -DNDEBUG. They share GNU make and GNU
  ld.bfd. Clang uses its integrated assembler; GCC uses GNU as, and this
  comparison is of complete workflows, not just optimizing passes.
- Empty target directories and no reused compiler cache are required for
  cold builds. The OS page cache is **not reset**. For each increment, copy the
  matching successfully built snapshot outside timing. Measure no edit,
  modifying leaf_00.c, and changing a public header constant separately.
  Recompile/link counts 0/0, 1/1 and 64/1 are checked. A modified executable
  must answer the independent Python oracle and a fresh edited control from
  the same compiler; its output must differ from the baseline fixture.
- Front end means a driver invocation with -fsyntax-only on bench.c. It covers
  driver overhead plus syntax/semantic work, not an internal stage timer.
  A separate negative fixture checks syntax rejection and invalid struct
  conversion rejection.
- Runtime exercises three reviewable C kernels: wrapping uint32 arithmetic
  mixing (8M steps), fixed-order BFS (four traversals of 1M vertices), and
  generated expression formatting plus precedence-aware parsing (350k
  expressions). Program inputs are passed at run time. Two specified seeds are
  balanced over ten rounds; the Python implementations are independent
  reference computations, not compiled C output recycled as an oracle.
- The tiny command board measures process turnaround through exit (including
  fork, launch, a small verified result and stdout); not response-to-first-byte.
  Runtime throughput counts correct work units per wall-second.
- File size reports the unstripped executable, and .text size uses GNU size.
  libc/loader or other shared libraries are not counted as bundled deployment
  bytes. Full deployment footprint is a separate planned board.
- The native clock wraps fork/exec through wait4 using CLOCK_MONOTONIC and
  measures the waited process's user and system resource time. On Linux
  ru_maxrss is the largest waited process high-water mark, not simultaneous
  aggregate process-tree memory. An aggregate cgroup-v2 test is planned.
  Probe startup and Python validation are outside the measured interval.
- Test inputs, build inputs and action transcripts are public; compiler
  binaries, cc1, selected shared dependencies, common linker, assembler,
  make and flag vectors are fingerprinted. Clang in the archived pilot is
  Debian 19.1.7-3+b1 with its missing built-in C resource headers supplemented
  by the disclosed system GCC C headers. A distro-installed Clang may use
  its own resource headers: that is a new configuration, not the identical
  archived tool lock.
- Pin a single logical CPU for the whole round. Alternate randomly ordered
  AB/BA pairs with a fixed schedule seed (ten pairs, five of each order).
  The captured runner is shared; frequency, SMT neighbor exclusivity and
  system page cache are not controlled. All fitted thresholds apply only to
  this pilot, not to heterogeneous machines.

## Evidence and rank

Failed, wrong, unsupported, missing and zero/unmeasured observations never
claim a numeric position. Each entrant must pass every attempt for the
respective board and the basic negative fixture. A malformed dataset is
rejected rather than displayed. The absence of enough eligible peers yields
no comparative claim.

Cards show the median and a stable display order. For pairwise evidence,
resample **paired rounds** and compute a percentile-bootstrap 95% interval
of the median log ratio (3,000 resamples; deterministic report seed). At
least eight valid pairs are required. To claim a lead, the interval must
lie fully beyond the reciprocal 2% band around parity. An interval fully
inside the band shows practical equivalence; overlap shows inconclusive
evidence. Do not use statistical judgments as a pairwise sort comparator.
There is no composite score, no conversion of unsupported to zero, and no
statement that a noisy measured order is a ranked win.

Correctness tests are reported as checks, not rankings. Artifact bytes may
be equivalent despite differing exact byte counts. Report policy and schema
are pinned per capture. These are pilot intervals, not a formal population
inference over diverse hardware.

## GitHub admission and publication

- The adapter registry, not a static self-selected list in each manifest,
  decides cases. Results account for every current case and every planned
  case. Multiple metrics may share one observation (e.g. clean-build wall
  time and RSS); two negative fixtures are accounted separately.
- pull_request uses disposable standard GitHub-hosted runners, read-only
  contents permission, no application secrets or persistent checkout
  credentials, and no pull_request_target. Never use an unreviewed adapter
  on a persistent cloud PC or reference machine. Fork workflow restrictions,
  built-in GitHub approval checks, and the lack of extra secrets must remain
  in place. A raw job artifact is a preview, not trusted leaderboard evidence.
- Every job records its toolchain and host. Two C contenders run within one
  native job; neither the raw measurements nor their repeated GitHub-hosted
  runs can be pooled to make a reference ranking. An optional future
  dedicated measurement host should only run reviewed revision SHAs.
- Manual dispatch supports one adapter or all; PR-triggered work selects
  changed adapters, expanding shared changes to all. Artifacts contain
  coverage per case (including unsupported and not implemented), boundary
  outcomes and raw measurements where applicable. Failure is visible even if
  other jobs are green. No validator reads remote PR-supplied commands on
  the machine used for official results.
- A contribution should provide source and dependency provenance, a reviewed
  adapter, independent checks, named compiler flags, and the workload's
  algorithm/contract. Workload or metric changes version the protocol and
  preserve historical cohorts rather than rewriting prior conclusions.
- The initial Pages artifact is generated from the vetted, checked-in
  same-host pilot, not automatically from pull-request artifact contents.


## v0.2 version trends

A release ID is a full SemVer plus optional build metadata. Pre-release
identifiers use SemVer numeric and lexical precedence; rc.2 precedes rc.10
and both precede the final release. Build metadata distinguishes artifacts
at the same precedence. Do not draw a line between two different package
builds at that release position. Commit hashes and source revisions are
provenance, not a substitute for release order.

A version curve connects only points verified in one campaign, with the
same language, compiler family, target, runtime, workload, optimization
profile, baseline flags, cache rules and hardware. The v0.1 GCC/Clang pilot
is a separate selectable cohort; it is not an extra historical data point
on the v0.2 GCC curve. The same version in two captures is shown separately.
A point shows an absolute median in the board's units, with its valid count,
observed range and, where available, a bootstrap 95% interval for the
median. Adjacent within-cohort comparisons retain their original paired
ratio intervals and practical-band status. One valid measurement is a
dot, no measurements are an empty state, and a missing intermediate
release breaks a line rather than interpolating it.

The initial v0.2 campaign uses Debian GCC 12.4.0-5, 13.3.0-16 and
14.2.0-19, same original source and build policies as the native C pilot,
12 complete fresh rounds each on one pinned logical CPU. The six compiler
orders are balanced twice. The three distinct compiler builds share the
same GNU linker, assembler, target runtime, build driver and compile
flag vectors. Artifact bytes, diagnostics, cold/edited controls and runtime
outputs are independently checked. See docs/data/gcc-versions.json for raw
results, and toolchains/debian-gcc.json for public package fingerprints.

GitHub version previews are keyed by adapter and exact release and record
the tools actually executed. They qualify a contribution's coverage, not
a point on the published curve. Reviewed official campaigns are regenerated
separately; a provenance file or green Actions summary alone is not a
performance observation.

### Immutable campaign archive

Upon accepted publication, docs/data/campaigns/index.json binds each raw
capture and frozen chart snapshot by SHA-256, the complete source commit,
and the hash of the previous campaign record. New-format captures also bind\nthe campaign driver and release-identity validator used by the replay.\nAppending preserves the entire
older record chain and both files it binds. The first migrated GCC campaign
retains its original gcc-versions.json bytes at the same name. The separately
pinned original GCC/Clang pilot retains c-native.json unchanged.

A campaign owns its ordered release slots and scenario definitions. A
registered release discovered only later is pending separately and is never
inserted into old lines or adjacent comparisons. A slot planned at capture
time that has no valid sample remains a gap. Explicit selections isolate
different cohorts even when their release identities, host model, and
workload names match. Neither point estimates nor paired evidence are
recomputed across cohorts.

When raw fingerprints match the current protocol, verification recomputes
both the independent oracle and the frozen visual evidence. Otherwise the
site checks only the archive hashes and provenance and labels the result
archived. Running the original oracle requires checking out the indexed
source commit and verifying the saved raw capture there.

### Date comparisons and carry-forward

The official date axis uses the recorded success time of the first verified
GitHub Pages deployment containing that exact raw capture. The receipts in
docs/data/publications.json bind the raw SHA-256, deployed commit, and Pages
deployment/run/status. They can be checked with python3 -m compilerbench.publication (add --github to verify public GitHub metadata).
Deploying archival or UI changes does not reset publication dates. An archive
without a receipt is shown in tables with an unknown publication date and
can still be viewed on the compiler version boards; measurement dates are
never substituted on the publication axis.

Choose several language/compiler versions for one benchmark. Independently
collected or incompatible cohorts remain separate y-axis panels even when
plotted at matching UTC times. A filled dot is verified data at the marked
publication event. A dashed horizontal span carries the
most recent valid value without creating a sample, interval, or ranking.
There is no estimate before a first observation, across an explicit failed
or unqualified point, or between incompatible cohorts. When several releases
arrive at exactly the same time, the evidence table lists each one. A family
track uses updates across unambiguous accepted releases within a cohort;
simultaneous releases pause carry, rather than selecting an arbitrary winner.
Exact-version tracks remain separately selectable. Hover,
keyboard focus, and the evidence table show the original dates separately.

A separate C/GCC and JavaScript/Node.js preview runs the same 8M-step wrapping
integer mix on one pinned logical CPU with an independent Python oracle.
It measures fork through exit, including startup, and uses the local
recording clock, not the official publication clock. It intentionally has
two single-implementation follow-up recordings to demonstrate data absence.
Recheck with python3 preview_compare.py verify or capture new preview data
at a new local path with python3 preview_compare.py run --out PATH. Preview
numbers are neither an official match across languages nor leaderboard scores.
