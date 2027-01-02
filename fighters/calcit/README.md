# Calcit (WASI)

Calcit (`0.86.0`) fighter targeting WASI 0.3 WebAssembly, AOT-compiled with Wasmtime.

All source files in this directory are native Calcit Snapshots (`.cirru`) written in modern Calcit idioms — declared `:schema` annotations, `the` typed bindings, literal `match` dispatch, nominal structs/enums, and immutable data structures — taking advantage of Calcit `0.86.0` TypedIR and WASI codegen optimizations.

## Browse Source in Calcit Viewer

Use <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru" target="_blank" rel="noopener noreferrer">Calcit Viewer</a> to inspect the Cirru syntax trees, schemas, and definitions online without installing local tools.

### Core Entry & Shared Kit

| File | Description | Online Viewer |
| --- | --- | --- |
| `calcit.cirru` | Main entry (`arena.main`), test runner (`arena.test-runner`), and 15 inline job namespaces | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru" target="_blank" rel="noopener noreferrer">Open `calcit.cirru`</a> |
| `kit.cirru` | Shared helpers (`arena-kit`: PRNG, FNV hashing, bit/pair utilities) | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/kit.cirru" target="_blank" rel="noopener noreferrer">Open `kit.cirru`</a> |

Inline job namespaces inside `calcit.cirru`:
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.main" target="_blank" rel="noopener noreferrer">`arena.main`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.test-runner" target="_blank" rel="noopener noreferrer">`arena.test-runner`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.base64" target="_blank" rel="noopener noreferrer">`base64`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.bigint" target="_blank" rel="noopener noreferrer">`bigint`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.dates" target="_blank" rel="noopener noreferrer">`dates`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.digest" target="_blank" rel="noopener noreferrer">`digest`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.files" target="_blank" rel="noopener noreferrer">`files`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.json" target="_blank" rel="noopener noreferrer">`json`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.life" target="_blank" rel="noopener noreferrer">`life`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.matrix" target="_blank" rel="noopener noreferrer">`matrix`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.mix" target="_blank" rel="noopener noreferrer">`mix`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.nbody" target="_blank" rel="noopener noreferrer">`nbody`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.regex" target="_blank" rel="noopener noreferrer">`regex`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.route" target="_blank" rel="noopener noreferrer">`route`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.snapshots" target="_blank" rel="noopener noreferrer">`snapshots`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.squeeze" target="_blank" rel="noopener noreferrer">`squeeze`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/calcit.cirru&ns=arena.jobs.trees" target="_blank" rel="noopener noreferrer">`trees`</a>

### Standalone Job Snapshots (`jobs/`)

| Job | Baseline (`jobs/`) | Change Request (`changes/`) |
| --- | --- | --- |
| `csv` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/csv.cirru" target="_blank" rel="noopener noreferrer">`jobs/csv.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/csv.cirru" target="_blank" rel="noopener noreferrer">`changes/csv.cirru`</a> |
| `lru` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/lru.cirru" target="_blank" rel="noopener noreferrer">`jobs/lru.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/lru.cirru" target="_blank" rel="noopener noreferrer">`changes/lru.cirru`</a> |
| `markdown` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/markdown.cirru" target="_blank" rel="noopener noreferrer">`jobs/markdown.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/markdown.cirru" target="_blank" rel="noopener noreferrer">`changes/markdown.cirru`</a> |
| `parse` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/parse.cirru" target="_blank" rel="noopener noreferrer">`jobs/parse.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/parse.cirru" target="_blank" rel="noopener noreferrer">`changes/parse.cirru`</a> |
| `shapes` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/shapes.cirru" target="_blank" rel="noopener noreferrer">`jobs/shapes.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/shapes.cirru" target="_blank" rel="noopener noreferrer">`changes/shapes.cirru`</a> |
| `sieve` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/sieve.cirru" target="_blank" rel="noopener noreferrer">`jobs/sieve.cirru`</a> | — |
| `sort` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/sort.cirru" target="_blank" rel="noopener noreferrer">`jobs/sort.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/sort.cirru" target="_blank" rel="noopener noreferrer">`changes/sort.cirru`</a> |
| `vm` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/vm.cirru" target="_blank" rel="noopener noreferrer">`jobs/vm.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/vm.cirru" target="_blank" rel="noopener noreferrer">`changes/vm.cirru`</a> |
| `words` | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/jobs/words.cirru" target="_blank" rel="noopener noreferrer">`jobs/words.cirru`</a> | <a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/changes/words.cirru" target="_blank" rel="noopener noreferrer">`changes/words.cirru`</a> |

### Unit Test Snapshots (`tests/`)

<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/base64_test.cirru" target="_blank" rel="noopener noreferrer">`base64_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/bigint_test.cirru" target="_blank" rel="noopener noreferrer">`bigint_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/csv_test.cirru" target="_blank" rel="noopener noreferrer">`csv_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/dates_test.cirru" target="_blank" rel="noopener noreferrer">`dates_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/digest_test.cirru" target="_blank" rel="noopener noreferrer">`digest_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/files_test.cirru" target="_blank" rel="noopener noreferrer">`files_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/json_test.cirru" target="_blank" rel="noopener noreferrer">`json_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/life_test.cirru" target="_blank" rel="noopener noreferrer">`life_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/lru_test.cirru" target="_blank" rel="noopener noreferrer">`lru_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/markdown_test.cirru" target="_blank" rel="noopener noreferrer">`markdown_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/matrix_test.cirru" target="_blank" rel="noopener noreferrer">`matrix_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/mix_test.cirru" target="_blank" rel="noopener noreferrer">`mix_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/nbody_test.cirru" target="_blank" rel="noopener noreferrer">`nbody_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/parse_test.cirru" target="_blank" rel="noopener noreferrer">`parse_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/regex_test.cirru" target="_blank" rel="noopener noreferrer">`regex_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/route_test.cirru" target="_blank" rel="noopener noreferrer">`route_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/shapes_test.cirru" target="_blank" rel="noopener noreferrer">`shapes_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/sieve_test.cirru" target="_blank" rel="noopener noreferrer">`sieve_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/snapshots_test.cirru" target="_blank" rel="noopener noreferrer">`snapshots_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/sort_test.cirru" target="_blank" rel="noopener noreferrer">`sort_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/squeeze_test.cirru" target="_blank" rel="noopener noreferrer">`squeeze_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/trees_test.cirru" target="_blank" rel="noopener noreferrer">`trees_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/vm_test.cirru" target="_blank" rel="noopener noreferrer">`vm_test`</a> ·
<a href="https://viewer.calcit-lang.org/?repo=CompilerBench/leaderboards&path=fighters/calcit/tests/words_test.cirru" target="_blank" rel="noopener noreferrer">`words_test`</a>

## Local Build & Test

```bash
caps --ci --no-build
calcit calcit.cirru wasi -o build/debug/arena.wasm
calcit calcit.cirru --entry test wasi -o build/debug/test.wasm
wasmtime run -S p3 -W component-model-more-async-builtins=y -W component-model-async-stackful=y --dir=. build/debug/test.wasm
```
