import { chord, hits, hot, line, midi, up } from '../score'
import type { Note, Song } from '../score'
import { TRACKS } from '../../src/audio/tracks'

/**
 * Big room EDM in E major: verse, build-up, drop, breakdown, drop.
 * 0xDEADBEEF is the rhythm of the plucks: in binary it is 32 steps, two bars, and every one is a note.
 * It is not the tune. The letters D E F A B are most of a Japanese scale, and that song already lives in the dojo.
 */
const BITS = (0xdeadbeef).toString(2)
const on = (root: string, notes: string) => ({ root: midi(root), notes: notes.split(' ').map(midi) })
const LOOP = [on('C#2', 'G#3 C#4 E4'), on('A1', 'A3 C#4 E4'), on('E2', 'G#3 B3 E4'), on('B1', 'F#3 B3 D#4')]
/** Three, three, two: the hook everybody jumps to. */
const HOOK = [
  'G#5:3 G#5:3 F#5:2 E5:2 F#5:3 G#5:3', 'B5:3 B5:3 G#5:2 E5:8', 'E5:3 E5:3 F#5:2 G#5:2 F#5:3 E5:3', 'C#5:3 E5:3 G#5:2 F#5:8',
  'B5:3 B5:3 G#5:2 F#5:2 G#5:3 B5:3', 'C#6:3 B5:3 G#5:2 B5:8', 'F#5:3 F#5:3 G#5:2 F#5:2 E5:3 F#5:3', 'B5:3 C#6:3 B5:2 F#5:8',
]
const VERSE = ['G#4:6 B4:6 C#5:4', 'B4:12 G#4:4', 'E5:6 C#5:6 B4:4', 'C#5:12 .:4', 'B4:6 E5:6 G#5:4', 'F#5:8 E5:8', 'F#5:6 E5:6 D#5:4', 'F#5:16']

/** Ones play, and climb through the chord as they go. */
function plucks({ notes }: (typeof LOOP)[number], n: number, vel: number): Note[] {
  const ladder = [...notes, notes[0]! + 12, notes[1]! + 12]
  let step = 0
  return Array.from(BITS.slice((n % 2) * 16, (n % 2) * 16 + 16)).flatMap((bit, at): Note[] => (bit === '1' ? [{ at, inst: 'pluck', midi: ladder[step++ % 5]! + 12, len: 1, vel: vel * (at % 4 ? 0.75 : 1) }] : []))
}
const four = (n: number): Note[] => [...hits('kick', n % 8 === 7 ? 'X...X...X...X.X.' : 'X...X...X...X...'), ...hits('clap', '....X.......X...', 0.9), ...hits('ohat', '..X...X...X...X.', 0.9)]
/** The bass stays out of the way of the kick, and answers it. */
const bass = (root: number, vel: number): Note[] => [2, 3, 6, 7, 10, 11, 14, 15].map((at) => ({ at, inst: 'bass', midi: root, len: 0.9, vel: vel * (at % 2 ? 0.75 : 1) }))

function drop(n: number): Note[] {
  const i = n % 8
  const c = LOOP[i >> 1]!
  return [
    ...four(n), ...hits('hat', 'xoxoxoxoxoxoxoxo', 0.8), ...(i % 4 === 0 ? hits('crash', 'X') : []), ...bass(c.root, 1),
    ...line('saw', HOOK[i]!, 1), ...up(line('saw', HOOK[i]!, 0.55), -12), ...chord('saw', c.notes, 'X..X..X.X..X..X.', 2.4, 0.5), ...chord('pad', c.notes.map((x) => x + 12), 'x', 15.8, 0.6),
    ...(n >= 24 ? plucks(c, n, 0.6) : []),
    ...hot(up(line('saw', HOOK[i]!, 0.5), 12)), ...hot(hits('ride', 'x.x.x.x.x.x.x.x.')), ...hot(hits('snare', i === 7 ? 'x.x.x.x.xxxxXXXX' : '....x..o....x.oo', 0.7)), ...hot(plucks(c, n + 1, 0.5)),
  ]
}

export const datacenter: Song = {
  ...TRACKS[2], swing: 0, loud: 1.35,
  room: { secs: 1.8, bright: 0.85 },
  // Nothing to duck under while the kick is out.
  pump: (n) => (n === 7 ? 0.35 : n >= 16 && n < 20 ? 0 : n === 23 ? 0.35 : 0.82),
  bar(n) {
    const i = n % 8
    if ((n >= 8 && n < 16) || n >= 24) return drop(n)
    const c = LOOP[i >> 1]!
    // Both ways into a drop: the snare gets twice as fast, the same note climbs, and then a beat of nothing.
    const build: Note[] = i < 6 ? [] : [
      ...hits('snare', i === 6 ? 'x.x.x.x.x.x.x.x.' : 'xxxxxxxxXXXX....', 0.8), ...line('saw', i === 6 ? 'F#4:2 F#4:2 F#4:2 F#4:2 B4:2 B4:2 B4:2 B4:2' : 'F#5:1 F#5:1 F#5:1 F#5:1 F#5:1 F#5:1 F#5:1 F#5:1 B5:1 B5:1 B5:1 B5:1 .:4', 0.5),
      ...(i === 7 ? hits('rise', '....X') : []),
    ]
    if (n < 8) return [
      ...(i < 7 ? four(n) : []), ...(i < 7 ? bass(c.root, 0.75) : []), ...plucks(c, n, 1), ...chord('pad', c.notes, 'x', i === 7 ? 11.5 : 15.8, 0.75), ...line('saw', VERSE[i]!.replace('F#5:16', 'F#5:12 .:4'), 0.5),
      ...(n === 0 ? hits('crash', 'X') : []), ...hot(hits('hat', i === 7 ? '' : 'xoxxxoxxxoxxxoxx')), ...hot(hits('ride', i === 7 ? '' : '..x...x...x...x.')), ...build,
    ]
    return [
      ...chord('pad', [...c.notes, c.notes[0]! + 12], 'x', i === 7 ? 11.5 : 15.8, 0.9), ...hits('sub', i === 7 ? '' : 'x', 0.7, c.root + 12).map((x) => ({ ...x, len: 15 })), ...line('vibes', VERSE[i]!, 0.9),
      ...(i > 1 ? plucks(c, n, 0.35 + i * 0.08) : []), ...(i > 3 && i < 7 ? hits('kick', 'X...X...X...X...', 0.8) : []), ...(i > 3 && i < 7 ? hits('clap', '....x.......x...', 0.7) : []), ...build,
    ]
  },
}
