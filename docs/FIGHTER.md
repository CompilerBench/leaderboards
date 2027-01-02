# What goes in a fighter's folder

This is the reference. To get in, start with the walk through in
[CONTRIBUTING.md](../CONTRIBUTING.md) and come here when you need a detail.

    fighters/your-lang/
      fighter.json     how to build and run you
      Dockerfile       what you need, from an empty Debian
      your source      the 24 programs, one file each, and what starts them
      tests/           24 unit tests, one file each
      changes/         eight of the programs again, with a change request done
      broken/          one type mistake, and one read past the end of an array
      logo.svg         your mark
      look.json        your colours, moves and trash talk

The folder's name is your id. Use lower case letters, digits and dashes.

## fighter.json

It has exactly four fields:

| Field | What goes in it |
|---|---|
| `name`, `url` | What people call the language, and its home page, starting with `https://` |
| `safety` | `types` and `memory`: a few words each on what checks types and what guards memory |
| `skins` | One or more ways to run you, by id |

A skin is one way to run you. One is enough. Two compilers are two skins, and the best one
fights for the ladder. A skin has all of these fields and no others:

| Field of a skin | What goes in it |
|---|---|
| `name`, `how` | What it is called, and how it runs: "Compiled to machine code by LLVM" |
| `tools` | The commands you need, such as `["go"]`. Bare names, no paths |
| `version`, `says` | How to ask for your version, and a text the answer must contain |
| `fetch` | Gets your packages, once, with a network. Or `null` |
| `packages` | Lists the exact package versions you ended up with. Or `null` |
| `dev` | The edit loop: `check`, `build`, `test` and `run`. See below |
| `release` | `build` and `run` for everything else. Your optimized build |
| `ships` | The files somebody needs to run you |

The four commands of `dev`:

- `check`: your type checker, or `null` if the build does it.
- `build`: your debug build, or `null` if there is nothing to build. One of `check` and `build` has
  to be there, because that is where types are checked.
- `test`: all your unit tests. It has to exit with something other than 0 when one fails.
- `run`: starts the program from the debug build.

Commands run in your folder. A command may be a small shell line, except for the two called `run`.
Those start one program, so give its name and its arguments.

## Dockerfile

It needs two stages per skin, and each has to be written as `FROM something AS name`:

- `<skin>-dev` has everything to build you. It may compile what comes with your toolchain, such as
  its standard library, because people wait for that once per machine. Never your project or its
  packages.
- `<skin>-app` has only what it takes to run what you ship.

CI runs on 64 bit ARM Linux, so every image and download has to exist for `arm64`. The empty
Debian that everybody is compared with is `debian:trixie-slim`. After `fetch`, there is no network.

## Source files

- **One file per job, named after it.** The files in `changes/` and `broken/` take the place of the
  source file with the same name, so no two source files may share a name. The eight jobs with a
  change request need a file each at least. Capitals don't matter: `Sort.swift` is fine.
- **`2654435761` is in your source exactly once**, in decimal and without
  separators, in `mix`. The dev loop changes it.
- **Unit tests** are files in a folder called `tests`, in lower case, or files whose name ends in
  `_test`, such as `mix_test.go`. They don't count as size.
- **Build into `build/`.** Git ignores that folder for every language, and it never counts as source.
  So do `target`, `node_modules`, `lib` and a few more: see `OUTPUTS` in
  [engine/filetypes.py](../engine/filetypes.py) for what doesn't count, and [.gitignore](../.gitignore) for
  what git ignores.
- **Everything else counts as your source**, build files too. A stray file, even a hidden one, makes
  you bigger or stops the count. Together they stay under 1 MiB, with no symlinks.
- **No lock files.** Name version ranges. CI picks the newest and writes it down with the numbers.

### A file type the arena doesn't know

Comments don't count as source, so the arena has to know what a comment looks like in your files.
`SYNTAX` in [engine/filetypes.py](../engine/filetypes.py) lists what it knows. If your file's ending is missing,
you see this:

    arena: Package.swift: teach engine/filetypes.py its comments first

Then add your ending there. If comments and texts look like those of a language in the list, add it
to that line. For Swift, this was enough:

    for end in (".c", ".h", ".go", ".java", ".rs", ".swift", ".mod")

Otherwise add a line of your own: first what a comment looks like, then the texts that may have a
comment sign in them. This is the only change outside your folder and your workflow file. Say so in
the pull request. It changes nothing for the languages that are there: their numbers stay valid.

## logo.svg

A plain SVG: `viewBox="0 0 24 24"`, a `<title>` that says whose mark it is, and one
`<path fill="#rrggbb" d="…"/>` for each colour. Nothing else is allowed in it, comments included. It
gets printed on the front of your fighter's box, on the `tile` colour from `look.json`. A skin can
have a badge too: `logo-<skin>.svg`.

Without a logo the arena draws your initials, and without `look.json` you use everybody's moves and
lines. That is enough to fight. The checks on a pull request want more: a logo, a `color`, at least one
move, and a line or an entrance.

## look.json

All for show. None of it touches a result, and none of it is code. [Java's](../fighters/java/look.json)
is a good one to read next to this list.

- **`color`, `tile`:** your colour, and the colour of the box behind the logo. A visitor
  can recolour you. `paint` says whether that paints the `tile` or the `ink`.
- **`tags`:** what you are. Each category on the site ranks everybody with that tag.
  Take one to three for each question, from the fixed list in [tags.json](../engine/assets/tags.json):

  | Question | Tags |
  |---|---|
  | `runs`: how does it run? | `native`, `jit`, `bytecode`, `interpreted` |
  | `built`: what is it built on? | `llvm`, `c` (GCC, TinyCC, QBE, or you turn into C first), `homegrown`, `vm` (JVM, .NET or BEAM), `web` (V8, JavaScriptCore or WebAssembly) |
  | `compiler`: what is the compiler written in? | `self-hosted`, or `hosted` and the fighter it is written in: `"hosted rust"` |
  | `memory`: how does it manage memory? | `tracing-gc`, `rc` (reference counting, with or without a cycle collector), `ownership`, `arenas`, `manual` |
  | `types`: who writes the types? | `inferred` (not even functions need them), `signatures` (functions say them, the rest is worked out), `flow` (a check narrows the type), `checker` (a separate one, and the running program ignores them) |
  | `checks`: what else is caught before it runs? | `borrows`, `effects` (they are part of a function's type), `proofs` (it can prove contracts, refinements or bounds) |
  | `null`: what if nothing is there? | `no-null`, `checked-null`, `null` |
  | `errors`: how do errors travel? | `exceptions`, `throws` (only if the signature says so), `values`, `handlers` (of effects) |
  | `generics`: how are they compiled? | `mono` (a copy for every type), `shape` (types of the same shape share one), `dictionary` (one copy and a table that comes along, such as the witness tables of Swift), `reified` (the types are still there at run time), `erased` (one copy, and the types are gone) |
  | `style`: what style is it? | `functional`, `object-oriented`, `imperative`, `actors` |

      "tags": {"runs": ["native"], "built": ["llvm"], "memory": ["ownership"], "style": ["imperative"]}

  Everybody answers `runs`, `built`, `memory` and `style`. Leave out any other that doesn't fit:
  without generics there is no `generics`. Skins that differ answer for themselves, under `tags` in that skin. Something only
  your dev builds use gets `dev` behind it, such as `"llvm dev"`. Nothing fits? Add a tag to the list
  and its words to [english.json](../web/src/words/english.json) in a pull request of its own.
- **`skins`:** what each skin wears. `gear` is the name of a piece in
  [gear.json](../engine/assets/gear.json), or your own list of parts: `horn`, `cone`, `ball`,
  `band`, `bar`, `tank`, `panel` (any SVG path) and `cloth`. Give each a place and a size,
  and let it `flap`, `slide` or `burn` if you like. The same list draws it in 3D and in 2D.
- **`moves`:** up to six special moves, each named after a feature you really ship. This
  is a whole one, close-up, fireworks, sound and all:

      "hotspot": {"name": "HotSpot", "feature": "Code that heats up gets compiled", "icon": "flame",
                  "script": "charge leap hammer|slamdown backflip",
                  "fx": ["heartbeat color=fire", "pillar color=fire > $boom + burn"]}

  `script` is what the body does and `fx` is what everybody sees and hears. Every word
  goes with every other. Win a round and one of your moves is drawn at random. Win it
  big and it gets the whole show. [ARENA.md](ARENA.md#writing-a-special-move) has the words.
- **`entrance`, `victory`, `defeat`:** how you walk on, win and lose. The choices are in
  [showtime.json](../engine/assets/showtime.json).
- **`lines`:** your trash talk, by mood: `enter`, `taunt`, `hit`, `hurt`, `win`, `lose`, `draw`,
  `close`, `spar` or `nocontest`. `{me}` and `{them}` become names. At most 64 characters, and no
  digits, because numbers come from measurements.
- **`rivals`:** what you and one other language say only to each other. Under `meet` you
  open and then take turns. `me` and `them` have the lines for the fight. A pair lives in one
  folder only. If the other language already has lines for you, add yours there.
