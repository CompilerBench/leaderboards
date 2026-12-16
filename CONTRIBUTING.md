# Add a language or update a version curve

A submission describes **what to run**, not a number to paste. GitHub Actions
runs the applicable checks for the declared release and attaches reviewable
preview evidence. The official trend is drawn later from a reviewed, same-host
campaign. Please do not edit generated charts or submit self-reported results
in the public data directory.

## Add one release for an existing adapter

Python 3.11 or later is needed to run the local tools.

    python3 contribute.py add-version gcc 15.1.0 --tool gcc-15 \
      --source https://gcc.gnu.org/gcc-15/ --revision releases/gcc-15.1.0
    python3 contribute.py validate
    python3 contribute.py matrix --changed versions/gcc/15.1.0.json

If your environment has that exact compiler and the native baseline installed:

    python3 contribute.py run --adapter gcc --version 15.1.0 --out preview-gcc15

For local overrides use --tool-path /path/to/trusted/compiler. Still, the tool
must report the registered release. Separate package builds use SemVer build
metadata, e.g. 13.3.0+debian.16, and may require a banner such as
Debian 13.3.0-16. Use --build-contains to require it. Pre-releases use formal
SemVer such as 15.1.0-rc.2. Dates and vendor-specific strings are not ordered
as versions. Keep previously measured identities immutable.

If a new release is not installed on the GitHub image, choose a reviewed
provisioner. The existing Debian GCC releases use **toolchains/debian-gcc.json**:
the official amd64 compiler, preprocessor and development runtime packages
are checked for exact size and SHA-256, then extracted as data. No privileged
package installation or package scripts. Do not use an unpinned download or
auto-detect a different version as a fallback. An unavailable exact version
produces an explicit coverage report, not a win or a silent substitute.

## Add a portable language in one command

For a quick example, determine the Python release you will actually run, then
use it as the version and source (the example below pins 3.12.16):

    python3 contribute.py scaffold python-demo --runtime python3 --language Python \
      --label 'CPython / Python' --version 3.12.16 \
      --source https://www.python.org/downloads/release/python-31216/ \
      --revision v3.12.16 --example
    python3 contribute.py validate
    python3 contribute.py run --adapter python-demo --version 3.12.16 --out preview-python

This creates only adapters/python-demo.json, versions/python-demo/3.12.16.json
and workloads/python-demo.py. Omit --example for a blank TODO starter and
implement the portable contract. The validator never overwrites existing files.
Check the [adapter schema](schemas/adapter.schema.json) and
[version schema](schemas/version.schema.json). Runtimes with this simple
adapter are Node.js, Python and Ruby. GitHub uses pinned setup actions for exact
Node.js/Python releases when needed; Ruby uses the installed executable.
Another language, build mode or target needs a reviewed pipeline in addition
to a manifest, not a claim that it already runs on every board.

A portable entry point accepts the mode and decimal arguments from these
public smoke fixtures:

| Case | Arguments | Required result |
|---|---|---|
| portable.mix | mix 4294967295 50 | The 32-bit wrapping mixer checksum |
| portable.graph | walk 7 32 2 | Ordered breadth-first traversal checksum |
| portable.parser | parse 0 31 | Formatting and parsing arithmetic checksums |

Output precisely eight lowercase hexadecimal digits and a newline, with no
diagnostics. See the runnable [Python example](examples/portable_python.py)
and [JavaScript adapter](workloads/portable.mjs). The harness independently
verifies all three results. Portable admission matches task semantics only;
it does not rank runtimes or compare these tiny inputs to AOT build timings.

## Open the PR

- Include manifests, minimal reviewed workload code or package locks, and the
  exact release source. Do not include local compiler binaries, private paths,
  traces containing secrets, or result JSON copied from an arbitrary runner.
- For a release-only edit, the Actions matrix selects that release. A changed
  adapter manifest also includes that adapter's registered versions. Shared
  benchmark code changes run the default registered adapters; a package-lock
  update selects all its GCC releases. The workflow can also be manually
  dispatched for an adapter, exact release, or all registered releases.
- Each job's **coverage.json** accounts for all registered cases, including
  pass, wrong, timeout, error, blocked, unsupported, and not-implemented.
  For a native job inspect raw.json; for a portable job inspect portable.json.
  An unavailable release or a failed correctness check cannot qualify.
- PR jobs use disposable GitHub-hosted runners, no privileged token or
  persistent checkout credentials. Leave approval requirements for forks
  enabled. Do not run unreviewed submissions on a persistent machine.

## When does the curve update?

After reviewing provenance and preview results, a maintainer schedules a
trusted campaign. All releases to be connected run fresh in the same cohort
with matching fixtures, flags, target, runtime, and hardware. A new host,
configuration or cache contract creates a separate cohort; missing releases
remain gaps. Runner previews from different jobs never get pooled and a
portable correctness preview is not a ranked dot.

For the native GCC reference cohort:

    python3 history.py run --rounds 12 --out .work/gcc-new-campaign.json \
      --tool '12.4.0+debian.5=/trusted/bin/gcc-12' \
      --tool '13.3.0+debian.16=/trusted/bin/gcc-13' \
      --tool '14.2.0+debian.19=/trusted/bin/gcc-14'
    python3 history.py verify --data .work/gcc-new-campaign.json
    python3 history.py append --data .work/gcc-new-campaign.json --source-commit "$(git rev-parse HEAD)"
    python3 history.py verify
    python3 bench.py verify
    python3 bench.py render
    python3 bench.py render --check

Keep the cohort evidence and generated output together. The official
maintainer can review a different native or runtime configuration under a
separate documented lane rather than combining incompatible points.


Give every new measurement an unused local output filename. A capture never
overwrites a previous file. Include --planned-version once for each registered
release deliberately in the campaign plan but not measured. These version
slots are frozen with the evidence and can leave a gap. A later manifest-only
addition is shown separately as pending and cannot change a published line.

Append only after review, using the exact Git commit that generated the
workload and checker. The archive index binds the original raw bytes, frozen
chart evidence and source commit. Duplicate cohorts, package identity
conflicts and hash mismatches are errors; do not replace or delete an
existing archive member when adding results. Benchmarks started on another
runner or with a different contract belong to another separately selectable
campaign, not in a line with cached history.

To replay an old oracle after a protocol change, download its raw JSON from
the archive into a separate location, check out the source commit named in
the index, and run history.py verify --data /path/to/campaign.json. For the
original cross-compiler pilot use bench.py verify --data instead. The current
site can still display old frozen data, but reports only hash verification
when it does not have the matching oracle.
