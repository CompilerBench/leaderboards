# Get in the ring

You think your language can take them? Prove it. You bring a program, not a number. CI builds it,
runs it and checks every answer. Get in, and your language has a face, a box and a corner of its own.

**Who gets in.** A real language that people can install. There is one bar: **types are checked
before anything runs**, by your compiler or by the checker your people really use, such as mypy
for Python. Compiled, interpreted or on a VM: all welcome.
[House rules](docs/ARENA.md#the-bar-to-get-in) has the details.

**What you hand in.** One folder, `fighters/your-lang/`, and one workflow file that a command writes
for you. That's the whole pull request, with [one exception](#1-copy-the-closest-fighter) for file
types the arena has never seen.

**The way in:**

1. [Copy the closest fighter](#1-copy-the-closest-fighter)
2. [Get one job right](#2-land-your-first-punch-one-job). This is five lines of code
3. [Get all 24 jobs right](#3-get-all-24-right)
4. [Write the unit tests, and prove your checks work](#4-write-the-unit-tests-and-prove-your-checks-work)
5. [Do the eight change requests](#5-do-the-change-requests)
6. [Say how to build you, and run the whole thing](#6-run-the-whole-thing)
7. [Add a logo, a move and a line](#7-get-a-face-and-a-move)
8. [Look at it the way the reviewer does](#8-see-what-the-reviewer-sees)
9. [Open the pull request](#9-open-the-pull-request)

Steps 1 and 2 are the quick part. Most of the work is in step 3. You can stop after any step and go
on another day.

## Before you start

You need git, Python 3.11 or later, a C compiler called `cc` (for the clock), and your language. Use
Linux or macOS. Docker is optional.

Fork [the repository](https://github.com/CompilerBench/leaderboards) on GitHub. Then:

    git clone https://github.com/YOU/leaderboards
    cd leaderboards
    git switch -c add-your-lang
    python3 arena.py ci --check

Good output:

    Every language has its workflow.

Every command below starts from this folder, unless it says otherwise. Write your folder's name
wherever you see `your-lang`.

The output on this page is real. It comes from the Go fighter, and from a first try at Swift,
before it had a corner here.

## 1. Copy the closest fighter

| You are | Copy |
|---|---|
| A compiler | [fighters/go](fighters/go) |
| An interpreter, or you have a separate type checker | [fighters/python](fighters/python) |
| On a VM, or your build needs packages | [fighters/java](fighters/java) |

    cp -R fighters/go fighters/your-lang
    cd fighters/your-lang
    rm -rf go.mod main.go jobs changes broken look.json logo*.svg
    ls

That leaves the two files that say how to run you. You fill them in later:

    Dockerfile	fighter.json

If you copied another fighter, delete its source files instead of Go's. Keep the original open next
to you: you'll read it a lot. The folder's name is your id, in lower case letters, digits and dashes.

**Check your file types now.** Comments don't count as source, so the arena has to know what one
looks like. From the top folder:

    python3 -c 'from engine import code; print(*code.SYNTAX)'

    .c .h .go .java .rs .swift .mod .zig .ts .py .rb .hd .toml .rbs .ini .clang-tidy Steepfile Makefile .xml .json

Is the ending of your source and build files missing? Then you need one small change in `engine/filetypes.py`.
[Here is how](docs/FIGHTER.md#a-file-type-the-arena-doesnt-know). You can do it at the end.

**Usual mistakes**

- **You keep `look.json` or `logo.svg`.** Then you fight in somebody else's shirt. Delete them.
- **You run `arena.py` too early.** From now until step 6 your folder is half finished, and `fight`,
  `review`, `render` and `ci` stop there, even for other languages. That is normal. It looks like this:

      arena: swift: the source must contain 2654435761 exactly once, it has 0. The dev loop changes it

## 2. Land your first punch: one job

Your program reads one question per line. For each one it prints eight lower case hex digits and
a new line. It ends when the input does. Start with `mix`. It gets a seed and a number of steps:

    mix 2774813107 50

This is the whole job. All numbers are unsigned, 32 bits wide, and wrap around:

    x = seed
    for i = 0 to steps - 1:
        x = (x xor (x >> 13)) * 1597334677
        x = (x xor (x >> 15)) + (i xor 2654435761)
    the answer is x

Write two files: one that reads lines, finds the job by its name and prints the answer, and one for
`mix`. Compare with [Python's](fighters/python/main.py) [two](fighters/python/jobs/mix.py) or
[Go's](fighters/go/main.go) [two](fighters/go/jobs/mix.go). Build into a folder called `build`,
because git ignores that one.

Now ask your program. This is how it went with Swift:

    cd fighters/swift
    swift build --scratch-path build/dev
    echo "mix 2774813107 50" | build/dev/debug/arena

    4b52a0a6

And ask the referee, from the top folder. It is a separate Python program that works out every
answer on its own:

    python3 -c 'from engine import oracle; print(oracle.answer("mix 2774813107 50"))'

    4b52a0a6

**The same eight digits? Your language just landed its first punch.**

**Usual mistakes**

- **It crashes, or the number is far too long.** Your numbers don't wrap at 32 bits. Swift stops the
  program on `*` and needs `&*`. Python needs `& 0xFFFFFFFF`.
- **Seven digits.** Print the zeros in front too: `%08x`.
- **You wrote `2654435761` in hex, with separators, or twice.** It must be in your source exactly once, as
  those ten digits, because the dev loop looks for them and changes them.
- **Nothing comes out until the input ends.** Flush after every answer, or the arena waits for you
  forever. This has to print the answer at once, not after three seconds:

      (echo "mix 2774813107 50"; sleep 3) | build/dev/debug/arena

## 3. Get all 24 right

[docs/JOBS.md](docs/JOBS.md) lists all 24 jobs, what each one is given, and the four small helpers
that nearly all of them use. Write the helpers first, then `sieve`, `sort` and `words`. They are short
and they tell you whether the helpers are right. The exact rules are in the source: read
[fighters/python/jobs](fighters/python/jobs) next to yours.

**Write what people really write in your language.** Standard library first. If it has a gap,
use the package everybody uses. Write it by hand only when there is neither. No answers worked out
ahead of time. Name version ranges for packages, and leave out lock files.

**Give every job a file of its own, named after it:** `sort.go`, `Sort.swift`. No two source files
may have the same name. In step 5 a changed file takes the place of the one with its name.

To check them all, write the questions and right answers to a file once, from the top folder:

    python3 -c 'from engine import bench, oracle
    for q in bench.tiny(): print(q, oracle.answer(q))' > /tmp/sheet

Then go to your folder and paste this. The first line is the only one you change:

    mine() { build/dev/debug/arena; }
    check() {
      while read -r line; do
        got=$(echo "${line% *}" | mine)
        if [ "$got" = "${line##* }" ]; then echo "right  ${line% *}"
        else echo "WRONG  ${line% *}: you said '$got', it is ${line##* }"; fi
      done < "$1"
    }
    check /tmp/sheet

With four jobs done, the Swift trial said:

    right  mix 2774813107 50
    WRONG  nbody 2774813107 10: you said '', it is 002eab57
    WRONG  matrix 2774813107 8: you said '', it is ecd4593e
    right  sieve 2774813107 1000
    right  sort 2774813107 100
    right  words 2774813107 100
    WRONG  route 2774813107 50: you said '', it is 2488f6e8

Run `check /tmp/sheet` again after every job, until all 24 lines say `right`.

**Usual mistakes**

- **Many jobs are wrong at once.** It's a helper. `roll` answers the new number, never the seed.
- **One job is wrong.** Count the rolls. Rolling one time too many, or in another order, changes
  everything after it.
- **`nbody` is one off in the last digit.** That's fine. It is the only job where that's allowed.
- **`sort` is wrong.** Records with the same key have to stay in the order they came in.
- **Right here, too slow later.** These questions are tiny. The clock asks bigger ones, and no
  answer may take longer than 300 seconds.

## 4. Write the unit tests, and prove your checks work

You need 24 test files, one per job, in a folder called `tests` or with names like `mix_test.go`. Use the
test tool people use in your language. Each file asks its job for three answers. Print all 72 from
the top folder:

    python3 -c 'from engine import bench, oracle
    for job in (*bench.JOBS, *bench.CHORES):
        for q in bench.cases(job): print(q, "0x" + oracle.answer(q))'

    mix 1 50 0x18d7f22c
    mix 9 50 0xa3033a3c
    mix 2026 50 0x8ba33c0d
    nbody 1 10 0x00347cb1

Write each answer exactly like that, `0x` and eight lower case digits, once.
[Go's](fighters/go/jobs/mix_test.go) are a good example. One command runs all 24, and it has to fail
when one of them does:

    go test ./jobs

    ok  	fighter/jobs	0.461s

**Now prove that your checks catch mistakes.** Put two broken files in your folder:

- `broken/types/` has a copy of one source file with a type mistake in it.
- `broken/memory/` has a copy of one that reads past the end of an array.

[Go's](fighters/go/broken) differ from the real `sieve.go` in one line each:

    - total = total*31 + uint32(i)
    + total = total*31 + "i"

    - crossed := make([]bool, top+1)
    + crossed := make([]bool, top)

Try them on a copy of your folder, never on the real one. This is Go's, from inside `fighters/go`:

    rm -rf /tmp/broken; cp -R . /tmp/broken; cd /tmp/broken
    cp broken/types/* jobs/
    go build -o build/dev/arena .

    # fighter/jobs
    jobs/sieve.go:11:11: invalid operation: total * 31 + "i" (mismatched types uint32 and untyped string)

An error is what you want here. The type mistake has to stop your type checker or your build, before
anything runs. The other one has to stop your checks, your build or your unit tests.

**Usual mistakes**

- **The folder is called `Tests`.** The arena only knows `tests`, in lower case. Tell your test tool
  where to look. In Swift that is `path: "tests/arenaTests"` in `Package.swift`.
- **The answers are in decimal, in a shared table, or written `0xA3033A3C`.** The arena looks for the exact
  text, because it puts a wrong answer in each test to see whether it fails.

## 5. Do the change requests

How much do you have to touch when somebody wants something new? Eight jobs get a change request,
the same eight for everybody: shapes, vm, parse, words, lru, sort, markdown and csv.
[docs/JOBS.md](docs/JOBS.md#the-eight-change-requests) says what each one asks for.

Don't change the job itself. Put a full copy of the file in `changes/`, and change that. This is all
that is different between Go's [sort.go](fighters/go/jobs/sort.go) and its
[changes/sort.go](fighters/go/changes/sort.go):

    - slices.SortStableFunc(records, func(a, b record) int { return cmp.Compare(a.key, b.key) })
    + slices.SortFunc(records, func(a, b record) int {
    +     return cmp.Or(cmp.Compare(a.key, b.key), cmp.Compare(b.id, a.id))
    + })

To check them, write the new questions and answers to a file, from the top folder:

    python3 -c 'from engine import oracle
    for q in oracle.CHANGE_QUESTIONS: print(q, oracle.changed(q))' > /tmp/changes

Then build a copy of your folder with all eight in place. This is Go's, from inside `fighters/go`:

    rm -rf /tmp/changed; cp -R . /tmp/changed; cd /tmp/changed
    cp changes/* jobs/
    go build -o build/dev/arena .
    mine() { build/dev/arena; }
    check /tmp/changes

    right  shapes 2774813107 5000
    right  shapes 294835141 5000
    right  shapes 4294967295 5000
    right  vm 2774813107 2000

You want 24 lines, three for each change. `check` is the function from step 3. Paste it again if you
opened a new terminal.

**Usual mistakes**

- **You tidy up while you're there.** The arena counts every token you add or take away. Change only
  what the request needs.
- **A copy was made before you fixed the original.** Then the fix counts as part of the change. Copy
  the file again.

## 6. Run the whole thing

Open `fighter.json` and `Dockerfile` and replace what is still Go's: your name, your home page, what checks
your types, and the commands that build, test and run you.
[docs/FIGHTER.md](docs/FIGHTER.md#fighterjson) explains every field. The one word to know is **skin**: one
way to run your language. One is enough. The Dockerfile needs two stages for each skin, named after it:
`gc-dev` and `gc-app` for the skin `gc`.

Then step in:

    python3 arena.py fight your-lang --rounds 1

This does everything CI does, except for the empty Linux around it. It takes a few minutes, and the
first run downloads a 3.6 MB table that counts tokens. For a renamed copy of the Go fighter it said:

    copycat-gc: unpacked in 0 s
    copycat-gc: release builds and right answers in 30 s
    copycat-gc: change requests in 10 s
    copycat-gc: unit tests, each with a wrong answer once in 100 s
    copycat-gc: a type mistake and a read past the end in 14 s
    copycat-gc: cold loops in 47 s
    copycat-gc: disk in 0 s
    copycat-gc: ready
    round 1 of 1
    | # | Language | Score | W-L-D | Expressiveness | Dev loop | Startup | Peak | Memory | Disk |
    |--:|---|--:|---|--:|--:|--:|--:|--:|--:|
    480 right answers.

**`480 right answers.` with nothing under it means you made it.** The table is empty because you
fought alone. Name somebody else you have installed to fill it: `fight your-lang go --rounds 1`.

If it stops, it says what is missing, one thing at a time. Fix it and run it again.

| It says | Do this |
|---|---|
| `fighter.json needs exactly …`, `dev needs exactly …` | A field is missing or misspelled. No extra fields, not even a note |
| `changes/ needs one file each for …` | Finish step 5, or fix a file name |
| `the unit test of mix must expect each of these once …` | It names the first job with a wrong or missing answer, and the three answers it wants |
| `the Dockerfile needs a stage called tool-dev` | You renamed the skin in `fighter.json` and not in the `Dockerfile` |
| `teach engine/filetypes.py its comments first` | [A file type the arena doesn't know](docs/FIGHTER.md#a-file-type-the-arena-doesnt-know) |
| `not installed: go` | It isn't on your PATH. Add `--tool your-lang-skin:go=/path/to/go` |
| `No such file or directory`, from a tool that works for you | You get an empty home folder here, so a tool that keeps itself in yours can't find its parts. Point `--tool` at the real program, not at a small script that starts it, or use `--docker` |
| `the checks or the unit tests fail: …` | The rest of the line is what your own tool said |
| `the unit test of … passes with a wrong answer in it` | That test doesn't compare the answer |
| `nothing noticed the mistake in broken/…` | Your checks let it through. See step 4 |

Leave the files in `fighters/` alone while it runs. It reads them all again at the end, and a half
finished folder there throws the whole run away.

If you have Docker, add `--docker` to run it the way CI does. It downloads the images you name. That is
the only way to test your `Dockerfile` before CI does.

## 7. Get a face and a move

This is for show and never touches a result. The arena runs without it, and `review` says so. But the
checks on your pull request want every language to have a logo, a colour, a move, a line and tags. Small is
fine. This was enough:

`look.json`

    {
      "color": "#f05138",
      "tile": "#ffffff",
      "tags": {"runs": ["native"], "built": ["llvm"], "memory": ["rc"], "style": ["object-oriented"]},
      "moves": {
        "option-check": {"name": "Option Check", "feature": "Optionals", "icon": "shield",
                         "script": "@windup uppercut", "fx": ["blast"]}
      },
      "lines": {"enter": ["Unwrap this."]}
    }

`logo.svg`, with your language's own mark in it:

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <title>Whose mark this is, and where it comes from</title>
    <path fill="#f05138" d="M4 4h16v16h-16z"/>
    </svg>

The tags put you into the categories on the site, from [a fixed list](docs/FIGHTER.md#lookjson).
Name each move after something your language really has. You can have six of them, and gear, an entrance and
old rivals too. [docs/FIGHTER.md](docs/FIGHTER.md#lookjson) lists everything, and
[docs/ARENA.md](docs/ARENA.md#writing-a-special-move) has the words for moves.

**Usual mistakes**

- **A word in `script` or `fx` doesn't exist.** `arena.py` doesn't check those. The check called `web` on your
  pull request does, and says `No move called windup`. A name with `@` in front, such as `@windup`, means "any
  move of that group". The words are in [moves.ts](web/src/motion/moves.ts).
- **`tile is missing. It is the colour behind logo.svg`.** A logo needs a `tile` in `look.json`.
- **`there is no tag 'LLVM' for built`.** Tags are written the way the list has them: `llvm`.
- **`has a digit. Numbers come from measurements`.** No digits in names or lines.

## 8. See what the reviewer sees

    python3 arena.py review your-lang

It prints one page: what you run, what you download, any line that looks unusual for a benchmark,
and your moves and lines. If that page is short, the review is too. For Go it starts like this:

    ## Checked for you

    - The folder has everything it needs, and `fighter.json` is well formed
    - `look.json` and the logo hold only data, and every name in them exists
    - 1027 lines of source. The others have 626 to 1077, and 890 in the middle

Then write your workflow file, the one that measures you in CI:

    python3 arena.py ci

    Wrote .github/workflows/lang-your-lang.yml.

It is the same for everybody, so never edit it. Want to watch yourself fight first? You can skip this: your
pull request gets a `site-preview` to download. Here it needs [Node.js](https://nodejs.org) 22 or later and pnpm:

    cd web && pnpm install && pnpm dev

Open http://127.0.0.1:8765/ in your browser. You're on the list, with 0 bouts, and you can spar. Change your `look.json`
and the page follows. Git ignores everything this writes, so there is nothing to clean up.

## 9. Open the pull request

Tick these first:

- [ ] `check /tmp/sheet` says `right` 24 times
- [ ] `python3 arena.py fight your-lang --rounds 1` ends with `480 right answers.` and nothing after it
- [ ] `python3 arena.py review your-lang` prints the page, and every unusual line in it has a good reason
- [ ] `python3 arena.py ci --check` says `Every language has its workflow.`
- [ ] `python3 -m unittest tests.test_arena` ends with `OK`
- [ ] The code is what people really write in your language, with nothing worked out ahead of time
- [ ] The logo is your language's own mark, and its `<title>` says where it comes from
- [ ] No lock files, no build output, and nothing from another fighter left in `Dockerfile` or `fighter.json`
- [ ] `git status --short` shows your folder, your workflow file and nothing else. If you had to teach
      the arena a file type, `engine/filetypes.py` is there too

      ?? .github/workflows/lang-your-lang.yml
      ?? fighters/your-lang/

Then:

    git add fighters/your-lang .github/workflows/lang-your-lang.yml
    git commit -m "Add Your Language"
    git push -u origin add-your-lang

GitHub answers with a link. Open it, and create the pull request against `main`. Say which packages
you picked and why, and whether you touched `engine/filetypes.py`.

**What happens next.** If it's your first pull request here, a maintainer may have to start the
checks. Then:

- **The check with your language's name** runs you for one round on a throwaway machine. Green means every
  answer was right. Its times don't count: your numbers come after the merge.
- **`review`** shows the page from step 8 in its summary, and has a `site-preview` to download, open and play.
- **`rules`** runs the tests of the arena.
- **`web`** checks that the page still works with you in it. If it fails on a test that doesn't name your
  language or one of your moves, it may not be you. Say so in the pull request.

**After the merge** nobody has to do anything. CI measures only you, for 15 rounds, adds your numbers to
the ones that are there and updates the page. See you in there.

---

The rest of this page is for other jobs around the ring.

## Translate it

Copy `web/src/words/english.json` to a file named after your language's Steam code, such as
`italian.json`, translate it, and add one line to `TONGUES` in
[tongues.ts](web/src/lib/tongues.ts). The page shows English for anything that's missing, but
`pnpm check` wants every token before it goes in. Rewrite the jokes so they are funny in your
language. Don't translate them word for word.

## Change the game

See [web/README.md](web/README.md).

## Numbers

This is for maintainers, and most of the time there is nothing to do. When `main` changes, the **Measure**
workflow looks which languages have no numbers that fit: a new one, or one whose programs or commands
changed. It measures those for 15 rounds and leaves the others alone. Then **Site** puts them on the page. If
one that is on the page has to be measured again, the page waits for it, so nobody disappears.

You can start **Measure** from the Actions tab too. `who` says what to measure:

| `who` | When |
|---|---|
| `due` | The same as after a merge |
| `rust`, or another folder | That one again, for example because a new version of it came out |
| `all` | Everybody again |

Changing the rules, which are the files in `RULES` in [engine/bench.py](engine/bench.py), makes everybody
due. Nothing else does. With fewer than 15 `rounds` you can try things: those numbers never get on the page.

If a run says that a machine is different, press **Re-run** on that language. If **Site** says it left out
somebody's numbers, it says why. Start **Measure** with that language.

Nothing piles up. GitHub deletes the files of a run after a month, and the page keeps the numbers it shows.
