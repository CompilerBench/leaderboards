# CompilerBench

**Programming languages, benchmarked like a fighting game.**

CompilerBench makes real languages do the same 24 jobs on the same kind of machine,
checks every answer, and turns the numbers into fights. Compiled or interpreted, old or
brand new: pick two and see who wins, and why.

[![Rust lands a big win on Python: 38 times faster at full speed](docs/images/fight.webp)](https://compilerbench.github.io/leaderboards/)

**[Play it](https://compilerbench.github.io/leaderboards/)** ·
**[Just the numbers](https://compilerbench.github.io/leaderboards/results/)** ·
**[Add your language](CONTRIBUTING.md)** ·
**[How it's measured](docs/ARENA.md)** ·
**[Join the chat on X](https://x.com/i/chat/group_join/g2139139534470230141/ubJ1NA8h6j)**

## Six rounds decide a fight

| Round | The question |
|---|---|
| Expressiveness | How little code do you write, repeat and change? |
| Dev loop | How long from an edit to all checks green? One cold run plus ten warm ones |
| Startup | How fast is the first answer, and how much memory does it take? |
| Peak | How fast is it once it's warm? |
| Memory | How much extra do the jobs need? |
| Disk | How big is what you ship, and what you need to develop? |

One wrong answer and you have no numbers at all. Nobody types in a score: they all come
from public CI runs.

| Every language has a page | Every number has a chart |
|---|---|
| ![Grace's page, with its rank, its belts, its six grades and its special moves](docs/images/language.webp) | ![The results page, with the main findings and the full table](docs/images/results.webp) |

In the ring today: C, Go, hd-lang, Java, Python, Ruby, Rust, TypeScript and Zig.

## Put your language in

You need one folder: the programs, a config file and, if you like, a logo. No drawing, no
sound, no game code. There is one bar: types are checked before anything runs, by the
compiler or by the checker people really use. **[Here's how](CONTRIBUTING.md)**.

## Run it yourself

You need Python 3.11 or later, a C compiler, and the languages you want to watch.

    python3 arena.py fight rust go --rounds 1 --out mine.json
    python3 arena.py preview mine.json

## The ladder

<!-- LADDER: START -->
No numbers yet. The ladder is empty and every belt is up for grabs.
<!-- LADDER: END -->

The live ladder is on [the site](https://compilerbench.github.io/leaderboards/). Every language has 15 rounds on GitHub's own machines.
