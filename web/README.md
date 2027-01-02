# The game

Vue 3, TypeScript and Vite. It draws everything: the ring, the rankings and a page
for every fighter.

    pnpm install
    pnpm dev                # the game at http://127.0.0.1:8765/ with live source, and /review/. Needs no build
    pnpm check              # types, lint, tests. Needs no build either
    pnpm build              # the whole site, in ../site
    pnpm preview            # serves ../site at the same address
    pnpm pictures rust go   # the pictures of shared links, after a build. No names: everybody

`pnpm dev` asks Python for the numbers (`python3 arena.py dev`), and asks again when something in `engine/`, `fighters/` or
`docs/data/` changes. Without numbers of your own it shows those of the public site, and gets them once a day.
Nobody else sees them: `pnpm build` only uses `docs/data/numbers.json`.

`pnpm build` makes every script in `PARTS` of `vite.config.ts` and then runs `python3 arena.py render`, which writes the pages around
them, with a hash on each asset link. Nothing in `site/` is in git. CI does the same in `.github/actions/site`. `site.yml` then publishes
that folder as it is, from a job that runs Python only, because no package from npm may run where the site can be changed.

## Who owns what

| Part | Where |
|---|---|
| Numbers, verdicts, belts, ladder | Python. `engine/roster.py` collects them, `engine/page.py` writes them into `assets/numbers.js` for every page |
| Logos, colours, gear, special moves, lines | `fighters/<lang>/logo.svg` and `look.json`. What everybody shares is in `engine/assets/` |
| Every word on the screen | `src/words/<steam code>.json`. English is the one that has them all |
| Fight logic | `src/lib/` (plain functions, except `words.ts`, which follows the chosen language) |
| Shared state | `src/composables/` |
| Screen parts and their styles | `src/components/` |
| Pages | `src/pages/` |
| Addresses | `src/lib/address.ts`, and a file for each from `engine/page.py` |
| How one page turns into the next | `src/composables/useRoute.ts`, `src/styles/moves.css` |
| Moves, poses, entrances and effects | `src/motion/` |
| Ultimates, which break out of the ring | `src/motion/ultimate.ts`, `src/page/`, `src/composables/useUltimate.ts` |
| The five places | `src/ring/sets/`, one file each, built from `craft.ts` |
| Playing by hand: rules and the computer rival | `src/play/`, wired up in `src/composables/usePlay.ts` |
| Music: notes, players and the recorder | `music/`, which writes `../docs/audio` |
| Sound: effects, fighter tunes, the toggle | `src/audio/`, `src/composables/useSound.ts` |
| Page tests | `tests/`, run against the published page, or against invented numbers (`../tests/pretend.py`) until there are real ones |

## Moves

A move is a small script: `@windup leap uppercut|hammer backflip`. `src/motion/moves.ts`
has the words. Every word can follow every other one, so a new word is one new line.
A fight draws its moves fresh each time. The result was settled before it started.

What flies and explodes around it is a second script: `runes text=! > blast + shockwave`.
`src/motion/show.ts` turns it into cues on a clock. The 3D stage draws them in
`src/ring/bits.ts`, the flat one in `src/motion/particles.ts`, and `src/audio/spells.ts`
plays them. A new effect is one recipe and one sound. Tests check that every move of every
language can be performed, that every effect ends, and that no two sound alike.
[docs/ARENA.md](../docs/ARENA.md#writing-a-special-move) explains the words.

`KIN` in `moves.ts` lists the relatives of a word. A script that says `uppercut` may get any of them.
`lit('orb', clip)` ties an effect to a movement, and `grab(victim, clip)` makes the other one follow a throw.

## Ultimates

An ultimate is a special move that breaks out of the ring. `breakout()` in `src/motion/ultimate.ts` reads off the move what
it does to the page. `src/page/storm.ts` draws that on a canvas over the page, with its own small WebGL programs and no
three.js. The 3D stage hands it every picture it draws, so the stage breaks in every browser.

Browsers with HTML in canvas break the page beside it as well: `src/page/paper.ts` draws a copy of the page into a texture.
It is an experiment in Chrome, so it is only used when every part of it is there. Everywhere else `src/page/panels.ts` pushes the
real panels near the blow with the Web Animations API. It writes no style or class, so cancelling it puts everything back.
To see that version in Chrome, start it with `--disable-features=CanvasDrawElement`.

Keep it close to the blow: nothing happens further away than `spill()` says. A whole page that moves makes people dizzy.

A new kind is a line in `DOES`, a branch in `src/page/glsl.ts` and a sound in `src/audio/spells.ts`.

## Blows that touch

`src/motion/contact.ts` works out how far a pose reaches, and `trade()` in `src/motion/moves.ts` keeps the attacker just as far
away, so a fist stops at the body. In a series every blow pushes the other one a little, and the last one pushes hard.
`tests/contact.test.ts` measures it on the 3D bodies, for every strike there is.

## Looking at moves

`pnpm dev` also serves `/review/`. It plays every move, effect and ultimate on the real stage, one at a time and as slowly as you
like, and keeps your notes about them. It lives in `review/` and is never part of the site.

## The 3D parts

`assets/ring.js` holds everything that needs three.js, and loads when a page first
wants it. It makes two things:

- **The ring** (`src/ring/ring.ts`) is the stage people fight on. `src/lib/stills.ts` opens a
  second, hidden one for a moment to photograph bout cards, stage buttons and page headers.
- **The booth** (`src/ring/booth.ts`) shoots single models on a clear background: the podium,
  the language pages and the belts (`src/ring/belt.ts`).

Building all that must never freeze the page. Slow work goes in small pieces with a break between
them (`src/ring/slices.ts`), parts that everybody has are built once (`src/ring/keep.ts`), and
`src/ring/warm.ts` gets shaders and pictures ready before anything new is drawn. A new material that
is not warmed up first stops the page in the middle of its first frame. `progress` in
`src/lib/ring.ts` says how far the stage is. The drawn stage stays up until it reaches 1.

`src/ring/print.ts` finishes the picture: glow, a wide halo, shafts of light from the bright spot of the
place, the shock that bends it, colour for shadows and light, and the two frames of ink when a blow connects.
Weather, sparks and trails (`src/ring/sky.ts`) move on the graphics card. `watch()` in `ring.ts` takes the live
billboard and the shafts away first when a machine is slow, and pixels after that.

A place is one function in `src/ring/sets/`. `craft.ts` has the parts: leaves, wood, mountains, roofs, lamps, and
`living()` for flat pictures that a few lines of shader paint anew in every frame, such as fire or falling water.
Use `placed()` and `copies()` for anything there is more than one of.

Moves say how a body leans and how a leg swings. `src/ring/stance.ts` puts the feet on the
floor afterwards, and `src/ring/arms.ts` keeps hands and elbows out of the body, so no move
has to think about either. Without WebGL the flat drawings stay.

## Playing by hand

`src/play/duel.ts` holds the rules and `src/play/rival.ts` the five levels. Both are plain
functions on a clock, and `tests/play.test.ts` lets them play whole matches. Special moves come from
the same `look.json`, so a new language is playable the day it arrives. Keys, touch and gamepads all
end up in `usePlay.ts`. A match never changes a score.

## Page moves

On a phone the pages and the language are in a panel that slides in from the side. It is the same
markup as the bar on a wide screen: `AppBar.vue` lets the style decide where it goes. `engine/page.py`
draws the bar before the script is there, so a new height belongs in both.

Pages share one document, so the music keeps playing and the site works from disk.
The move says where you are going. A fighter's logo grows into its page behind a cut
in its colour. Leaving shrinks it back into its row. Next and previous slide sideways,
the rankings come down from above, and the ring opens from the middle.

## Sound

Sound is off until a visitor turns it on. Before that the page creates no audio
and loads no recording. The code that makes the noise is a file of its own, `assets/sound.js`. Each stage has one song in two files that run in step:
the song, and the extra players who join during a fight.

    pnpm music                  # record all five songs
    pnpm music dojo --levels    # one song, with each player's level printed

Recording needs a Mac with GarageBand's sound library, Swift and ffmpeg. Nobody
else needs it: the recordings are checked in. `music/cast.mjs` says which parts
GarageBand plays. The rest are modelled in code.

Apple's licence lets you use GarageBand sounds in your own finished music. It
does not let you hand out the samples or sell them on as sound effects. So never
commit a sample, and build every sound effect in `src/audio/instruments.ts`.

## Languages

It works the way Steam does it. Each language is a file of tokens. A missing token
falls back to English. English is part of `app.js`. The build turns every other file into a
script in `assets/words`, and a visitor downloads only the one they read. `src/early.ts` runs
inside the page and starts that download before `app.js` is there. If it can't be
had, the page stays in English. `?l=japanese` picks a language for one link, the menu remembers
yours, and a first visit follows the browser. Three kinds of tokens are extra, and only
in translations: `how.<skin>`, `move.<language>.<id>` with `move.<language>.<id>.feature`, and `talk.<mood>` or
`talk.<fighter>.<mood>`, which hold lists of lines. Old rivals use
`talk.<pair>.<fighter>.<mood>`, such as `talk.java+typescript.java.meet`. Python reads the names of the six
stats from `english.json`.

## Rules worth knowing

- A fight is decided from the published verdicts before the first punch.
  Special moves only pick the animation. `tests/bout.test.ts` checks this.
- A fighter without numbers can spar. It can't win.
- Motion runs only when the visitor hasn't asked for reduced motion.
- Nothing flashes more than three times a second.
- Fonts are bundled: Chakra Petch for text, Saira for headlines. Their licences
  ship in `assets/FONT-LICENSES.txt`. Nothing loads from another host.
- Every address is a real file, such as `fighter/rust/index.html`, so a page can be loaded, shared and previewed
  by its own address. Links between them don't load a page. Write them with `link()`, and never ask for a file
  relative to the page: start at `ROOT` in `src/lib/files.ts`.
- A shared link to a language shows that language: its fighter, its radar and its grades. `pictures.mjs` has Chrome take the
  pictures from `src/lib/billboard.ts` when CI builds the site, so nobody draws one for a new language. They stay out of git.
  Only `/` and `/fight/` links play the game inside a post on X.
- Two languages in the ring have an address too: `/fight/rust-vs-go/`, or `/fight/rust/` against anybody. Two skins,
  such as `/fight/c-gcc-vs-c-clang/`, have no file, so GitHub Pages answers with `404.html`, which draws them all the same.
- Opened from disk, a page may not change its path, so there the address stays behind a `#`. Old links with one still work.
- The build is classic scripts only, so `site/index.html` also opens from disk. `app.js` starts the page.
  `ring.js`, `sound.js`, `colours.js` and the languages come when somebody needs them.
