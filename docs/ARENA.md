# House rules

This page says exactly what is measured and how a winner is decided.

## Who fights

A fighter is a language. A skin is one way to run it, such as GCC or Clang for C.
All skins of a language share one source folder. Every skin is measured on its
own, and the best one holds the language's place on the ladder.

## The programs

Every language brings 24 small programs in one executable. It uses its standard
library first, then the package most people use for that job, and handwritten code
only when neither exists.

| Group | Programs |
|---|---|
| Numbers | mix, nbody, matrix, sieve |
| Data | sort, words, route, life |
| Objects | trees, shapes, lru, snapshots |
| Text and tools | parse, vm, markdown, squeeze |
| Library | regex, bigint, json, digest |
| Chores, not timed | csv, base64, dates, files |

[JOBS.md](JOBS.md) says what each one does.

The program reads one question per line, such as `sieve 2774813107 1000000`, and
answers with eight hex digits. `engine/oracle.py` works out each answer on its own.
One wrong answer, crash or timeout (300 seconds) and that skin has no numbers for
the numbers. A missing toolchain means 0 bouts, never a zero.

## The six stats

Lower is better in all of them. Each one exists for every language, compiled or not.

| Stat | Parts, equal weight |
|---|---|
| Expressiveness | **Size**: tokens in the source, comments removed, counted with the o200k tokenizer |
| | **Boilerplate**: how many times smaller gzip makes the source |
| | **Change**: tokens added and removed for eight change requests |
| Dev loop | **Session**: one loop from a clean copy, then ten more, each after an edit. Their times added up |
| Startup | **Time** from process start to the first tiny answer |
| | **Memory** of that process |
| Peak | One reading per group: the geometric mean of its four jobs, warmed up |
| Memory | One reading per group: the most each job needed beyond a program that just started, at least 1 MiB |
| Disk | **To ship it**: the app and everything it needs to run |
| | **To work on it**: toolchain, packages and caches |

Compile time is part of the dev loop, so nobody needs a compiler to be measured.
Disk is every file that an image has and the same empty Debian doesn't, plus what grew. Numbers from outside
Docker has no Disk numbers, and that round is nobody's.

### How the dev loop works

Every language has one program with all 24 jobs and chores in it, and that program has a
CI of its own. One loop is everything a developer waits for after an edit:

1. The type and safety checks.
2. The build.
3. 24 unit tests, one per program.
4. The program itself, until it has given 24 right answers.

A session is one loop in a clean copy of the project and then ten more in the same place.
Before each one a number changes in the code and in the unit test that goes with it. The
reading is the sum of the eleven times, so there is one number per language.

The unit tests use the tool the language's people use: `go test`, `cargo test`,
`zig build test`, `hd test`, `node --test`, `bun test`, unittest, minitest, JUnit, and a
plain `make test` for C. Nothing is read from a tool's output. It has to exit with 0.

**Clean copy** means a project nobody has built yet, on a machine where the language has
been used before. So an image may compile what comes with its toolchain ahead of time:
Go's standard library, Zig's build system, Python's own modules. It may not touch the
project or its packages.

### The bar to get in

**Types have to be checked before anything runs.** By the compiler, or by the checker its
people really use: mypy for Python, Steep for Ruby, tsc for TypeScript. Otherwise a language
could win the dev loop by not looking.

**A read past the end of an array can't go unnoticed.** Most languages stop by themselves. C
runs its unit tests with the address and undefined behaviour sanitizers, after a static analyzer.

Type annotations and signature files are source code, so they count for Expressiveness. So do
types written in comments, as Ruby's checker reads them.

None of this is taken on trust. Before the first round:

- each of the 24 unit tests gets one wrong answer to expect, and has to fail;
- `broken/types/` puts a type mistake in, and the check has to fail before anything runs;
- `broken/memory/` puts a read past the end in, and the loop has to fail.

### How Peak is timed

`engine/clock.c` starts the program, sends a question, and times the answer from
outside. It asks for at least one second and at least five answers. The reading is
the median of the second half, so a JIT gets its warm-up. The first answer and the
warm-up curve are kept with the numbers too.

### Shown, but not scored

- The memory a clean dev loop needs. It has its own belt.
- The clean optimized build, a rebuild with nothing changed, processors used,
  source size, and the size per app when 10 or 100 apps share a runtime.

## Who wins a round

Everybody gets 15 rounds. Every language has a machine of its own in CI, and they all run
at the same time. In each round every skin of that language does everything once, one at
a time, in shuffled order. Every second round runs the order backwards.

CI hands out more than one kind of processor, so every language looks at its machine first
and gives the wrong ones back. The machines have to be alike: the same processor, number of
threads, system and base image. In every round each machine also does a yardstick, a small
piece of work that is the same for everybody: arithmetic, then jumps through 32 MiB of memory.
A language whose machine is more than 5% away from the middle one in arithmetic is refused.
Memory access differs by more than that on one machine from round to round, so it is only
reported. The readings are never corrected with it. Neighbours on a shared machine still make a difference. The
medians over 15 rounds take out most of that, not all of it, so read a gap of a few percent
between two languages with care.

`arena.py fight` on your own computer puts everybody on one machine and shuffles them all together.

Two skins are compared by their medians over all rounds. The better number wins the
stat, however small the gap. Only two equal numbers are a dead heat, and count as zero.
A belt goes to a skin that beats every skin of every other language. It is vacant only
when nobody was measured, or when the first two are equal.

A tiny gap can turn around the next time. The results page says so: it calls a
leader clear only when, over at least 8 paired rounds, the 95% interval of the median gap
is entirely on one side and above 2%. The
interval is found by counting ranks, so it assumes nothing about the noise.

## Who wins a fight

    points = 100 x theirs / (yours + theirs), in each stat
    score  = the average of your six points, where three stats can count for more
    weight = sqrt(1 + (the worse number / the average number)^2) in dev loop, peak and memory
    weight = 1 in expressiveness, startup and disk

Both numbers are the geometric mean of the stat's parts. Need half as much as your rival and
you take 67 points, they get 33. An eighth is 89 to 11, and 1.1 times better is 52 to 48. So one
big win beats several tiny losses, and even a huge one can't take more than 100. A stat nobody
measured is 50 to 50.

The higher score wins. Scores less than half a point from 50 show as 50 to 50, and are a draw.

The life bars follow the score. Every round costs you the points your rival took, on a scale where
a bar runs empty exactly at a knockout. Whoever has more life is ahead on points.

In three stats a really bad number rules a language out, whatever else it does well: a wait nobody
sits through, a program too slow to use, or one too big to run. A split can't say that. It only
sees how many times worse you are: 2 seconds against 7 and 25 seconds against 91 are both about
78 to 22, but the first is 5 seconds of waiting and the second is more than a minute. So these
rounds count for more when the worse of the two is bad. The average is over all languages, each
with its best skin in that stat. Far below it the weight stays at 1, at the average it is 1.4, and
far above it grows in step with the number, until the other stats hardly count. There is no limit
where it starts.

Nobody chooses how much better is a lot, or how bad is too bad. Other languages can move a fight
only through these three averages. The price is that twice as good splits
the points the same way in every stat. Languages differ far less in source size than in startup time, so Expressiveness
moves a score less than the other stats do.

A skin's ladder score is its average against every other language. A language counts
once, however many skins it has. So a language can stand higher than one it loses to.

## What counts as a big win

A round ends in one of five ways: big win, win, draw, loss or big loss. Nobody sets where
big begins. Every time numbers are published, `engine/score.py` takes all rounds between all
languages, in their best skins, and lines them up by their split. The widest third are big wins.
It is one split for every stat, so it can be read off the points of a round: 80 to 20 is four
times better, in any stat. A stat where languages are close together has few big wins, or none.
If most rounds had no winner, at most half of the wins are big.

A knockout is the same for whole fights: the widest third of all final scores. The rules page of
the game shows where both begin right now.

Big wins and knockouts are for the show. They never decide who wins.

Every win names a special move. How it looks follows from the size of the gap:

- A small win is a normal attack without effects.
- A win about halfway to a big one brings a little light.
- A big win gets the whole show: the close-up, the special move and its effects.

None of it is worth extra points: the score already counts the size of the gap.

## Writing a special move

Moves live under `moves` in `fighters/<language>/look.json`, at most six for each language:

```json
"cargo-drop": {
  "name": "Cargo Drop",
  "feature": "Packages from crates",
  "icon": "box",
  "script": "@windup leap hammer",
  "fx": ["spotlight at=them color=gold", "drop shape=crate size=2 > quake + fountain shape=gear"]
}
```

`feature` is something the language really has. Which move comes out is drawn at random,
and nobody repeats one until they have used them all. A move says nothing about a stat.

`script` moves the body. A space means then, `+` at the same time, `|` one of these.
The words are in `web/src/motion/moves.ts`.

Some common words have relatives: `uppercut` sometimes comes out as the rising, spinning
`skyuppercut`, `push` as the two-handed `wavefist`, `charge` as `powerup`. One is drawn for
each fight, so old scripts get new moves without a change. Write the relative itself to always get that one.
Big moves such as these bring their own light and sound. What `fx` says is added to that.
Nobody fights the same way twice, so pick words few others use. The longest a move can take is 4.2 seconds.

| Group | The newest words |
|---|---|
| windup | cup, powerup, kata |
| approach | flicker, handspring |
| strike | skyuppercut, whirlkick, hundredfists, crescentkick, corkscrew, shadowdrop, standstill, lariat, bicycle, risingknee |
| cast | wavefist, sunfall, bowl, clap, roar, flick, conduct, telescope |
| exit | flickerback, rollback, springback, bunnyhops, pirouette, rocketback, bowout |
| idle | yawn, dustoff, toetap, shadowbox, airguitar, squats |

`fx` is everything else. Each line starts together. In a line, `>` means then and `+` means
at the same time. Whatever flies or lands is timed to hit with the last blow. Start a line
with `@start`, `@first`, `@land` or `@end`, plus or minus milliseconds, to set the time yourself.

| Kind | Effects |
|---|---|
| Before the hit | gather, aura, runes, orbit, shell, static, countdown, scroll, steam, spotlight, heartbeat, clones, glitch, orb, sunball, uplift, trace, echoes, spiral, gale, barrage, crescent, driller, eclipse |
| On its way | surge, laser, fireball, volley, wave, swarm, boomerang, throw, drop, rain, roller, snake, chain, whip, crack, stream, tornado, bounce, fork |
| The hit | blast, shockwave, slash, shatter, pillar, spikes, implode, freeze, burn, zap, stamp, fireworks, splash, fountain, dizzy, cage, press, sweep, bubbles, ripple, crater |
| The mood | dark, tint, embers, snow, coderain, grid, quake, slowmo, speedlines, warp, aurora, disco, petals, fog |

After an effect you can write:

- `at=me`, `at=them`, `at=mid`, `at=sky` or `at=feet`
- `color=own`, `color=rival`, a palette (fire, ice, gold, toxic, void, blood, sky, white, steel, pink, aurora, rainbow) or a hex colour
- `size=1.5`, `n=12` for how many, `ms=600` for how long
- `text=vec!` for lettering, with `_` for a space
- `shape=crate` for a solid object from `engine/assets/effects.json`, or `shape=logo`. A
  language can bring its own outlines under `"shapes"`
- `x3/140` to repeat it three times, 140 ms apart

`$boom` is a combo, a ready-made mix from `engine/assets/effects.json`. Every effect has its
own sound, so there is nothing to choose there. A wrong word fails the tests and says what
would have been right.

## Ultimates

The biggest win of a fight can be an ultimate: the move breaks out of the ring and hits the page around it. There is never
more than one in a fight, and about one round in ten is one. Whether there is one is drawn when the fight starts. It changes no result.

What the page feels is read off the move itself. Every effect of a move that is in this table is a way to break it, and one of them is drawn:

| What happens to the stage and the page | Effects that say so |
|---|---|
| slabs sink and tilt, and it glows between them | `quake` `spikes` `crater` `pillar` `crack` |
| a short circuit: rows slip, colours come apart, the light goes out | `zap` `static` `chain` `fork` |
| sliced, and the halves slide apart | `slash` `sweep` `boomerang` `whip` `snake` |
| holes burn into it like into paper | `burn` `fireball` `embers` |
| it freezes over, and the ice falls off | `freeze` `snow` `shell` |
| it turns into water | `wave` `splash` `bubbles` `ripple` `tornado` |
| a black hole pulls it in | `implode` `dark` `warp` |
| it breaks into pieces | `shatter` `fountain` `fireworks` `volley` |
| big pixels, and some of them are missing | `glitch` `coderain` `grid` `swarm` |
| it was wallpaper: strips fold down, and there are bricks behind them | `scroll` `throw` `clones` `petals` |
| it gets soft and runs down | `laser` `stream` `steam` `rain` |
| it was sheet metal, and now it has a dent | `press` `drop` `roller` `bounce` `cage` |

A move with none of these goes by its blow: a slam cracks the page, a swing cuts it, and anything else makes rings.
The colour is that of the effect.

It starts where the blow lands, lies over the stage and the page beside it, and is a little bigger or smaller each time. The
life bars, the call and the name of the move stay readable. Everything further away stands still, because more than that
makes people dizzy. Nothing in the page is rewritten for it, so the
page is the same as before when it ends, or when somebody skips the fight or leaves. With reduced motion there is one still
picture instead. Fights you play yourself have none. `web/src/motion/ultimate.ts` has the list and the odds.

## Playing it yourself

The Play button hands you your fighter. You move, block, kick and use special moves against
a computer rival with five levels. It is a game: nothing you do there changes a score, a belt
or the ladder, and the moves are equally strong for every language.

## The results page

`results/index.html` on the site shows the same numbers without the game: 95% intervals for every
metric, every job, every pair, the method and its limits. `engine/report.py` writes it.
The interval of a score comes from drawing the rounds again with replacement, 200 times.

## What the numbers don't say

These are small programs on one machine. They rank these entries, not whole
languages. Size and Change also depend on who wrote the program. Results name their
machine. Numbers from someone's own computer are labelled that way on the site.

On macOS a freshly built program is scanned on its first start. That makes the dev
loop slower for compiled languages than it is on Linux.

## Where the numbers live

Every language has numbers of its own: the readings of every round, the exact versions, and
hashes of the engine, the sources and the commands. The files in `fighters/` name version
ranges. CI resolves them when it builds the images and records what it got.

The page shows the newest numbers of every language that still fit the code. They fit when
they were measured with the same rules, and when the language's source, commands and list of
skins are the same as now. So a new language is measured alone and joins the others, and a
changed one is measured alone and replaces its old numbers. Only a change of the rules
(`RULES` in `engine/bench.py`) starts everybody from zero. The results page says on which day
each skin was measured and links to that CI run.

- **Measure** runs when `main` changes. `python3 arena.py due` lists the languages without
  numbers that fit, and only those are measured, each in a job of its own.
- **Site** runs after it, and after every other change. `python3 arena.py show` takes the newest
  numbers of everybody, works out every answer again and refuses what doesn't match the code.
  The page and its numbers, `data/numbers.json`, go on the `gh-pages` branch. Pull requests and
  other branches never get there.

The page stays as it is until every language on it has numbers that fit, also when the rules
change. The versions of the others get older meanwhile. Start `Measure` with the name of a
language to measure it with its newest version, or with `all` for everybody.
