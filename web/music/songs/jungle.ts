import { chord, hits, hot, line, midi } from '../score'
import type { Note, Song } from '../score'
import { TRACKS } from '../../src/audio/tracks'

/**
 * Night at the temple, and the forest is louder than the people. There are no chords: one low note holds everything.
 * Skin drums, a log drum and rattles carry it, clay whistles repeat a few notes close together, and the men answer.
 * Keep it away from slow flute tunes, five-note scales and gongs: that is the dojo.
 */
/** h and l are the two tongues of the log. */
const LOG = ['l:2 h:1 h:2 l:1 h:3 l:1 h:2', 'l:2 h:1 h:2 l:1 h:1 h:2 l:3']
/** Short riffs in a narrow space, as on a clay flute with four holes. */
const WHISTLE = [
  'D5:1 D5:1 F5:1 E5:3 D5:1 D5:1 F5:1 E5:3', 'D5:1 D5:1 F5:1 E5:1 F5:1 E5:1 D5:6',
  'D5:1 D5:1 F5:1 E5:3 A5:3 F5:1 E5:2', 'E5:.5 F5:.5 E5:.5 F5:.5 E5:1 C5:3 D5:6',
]
const CHANT = ['D3:2 D3:1 F3:3 D3:3 .:3', '.:12', 'D3:2 E3:1 F3:3 E3:2 D3:1 .:3', 'C3:3 C3:3 D3:3 .:3']
const LOST = ['.:12', '.:3 A4:5 F4:4', 'E4:9 .:3', '.:12', '.:3 A4:3 B4:2 A4:4', 'F4:5 E4:7', '.:12', 'D4:9 .:3']

const both = (text: string, vel: number): Note[] => [...line('ocarina', text, vel), ...line('ocarina2', text, vel * 0.8)]
/** The low note, and its fifth. */
const drone = (root: string, vel: number): Note[] => [
  ...chord('mist', [midi(root), midi(root) + 7], 'x', 11.9, vel), ...hits('sub', 'x', vel * 0.5, midi(root)).map((n) => ({ ...n, len: 11 })),
]
/** Everything that lives here. It never stops, and nobody in it keeps time. */
function forest(n: number, vel: number): Note[] {
  const now = (every: number, from: number) => n % every === from
  return [
    ...(n % 2 ? hits('cicada2', 'X', vel, n) : hits('cicada', 'X', vel, n)), ...(n % 2 ? [] : hits('stream', 'X', vel, n)),
    ...(now(4, 1) ? hits('piha', '....X.......', vel, n) : []), ...(now(7, 3) ? hits('piha', '.......x....', vel * 0.6, n + 1) : []),
    ...(now(5, 2) ? hits('parrot', '..X....x....', vel, n) : []), ...(now(3, 0) ? hits('frog', '.....X...x..', vel, n) : []), ...(now(5, 4) ? hits('frog', '.X......x...', vel * 0.7, n + 1) : []),
    ...(now(6, 5) ? hits('bird', '..x.....X...', vel, n) : []), ...(now(16, 0) ? hits('howler', '...X........', vel, n) : []), ...(now(16, 9) ? hits('howler', '.x..........', vel * 0.7, n) : []),
  ]
}
/** Force goes from 1, one drummer and a rattle, to 3, the whole square. */
function drums(n: number, force: number, root: string): Note[] {
  const odd = n % 2
  const last = n % 4 === 3
  return [
    ...hits('huehuetl', force < 2 ? 'X.....x.....' : last ? 'X..X.xX.xXxX' : odd ? 'X..x.xX..x.x' : 'X..x..X.xx..', 0.62 + force * 0.12),
    ...hits('udu', odd ? '...x....x.x.' : '....x.x....x', 0.75),
    ...hits('rattle', force < 2 ? 'X..x..X..x..' : 'XoxXoxXoxXox', 0.45 + force * 0.16),
    ...line('log', LOG[odd]!, 0.4 + force * 0.14, 0, { l: midi(root) + 12, h: midi(root) + 19 }),
    ...(force >= 2 ? hits('slap', odd ? '..x..x.xx..x' : '..x.xx..x.xx', 0.75) : []),
    ...(force >= 3 ? hits('tom', last ? 'x.xx.xXxXXXX' : 'x.x..xx.x..x', 0.85) : []),
  ]
}
/** When a bout is on, the big drums on the steps of the temple join. */
const war = (n: number): Note[] => hot([
  ...hits('huehuetl', n % 4 === 3 ? 'X.XX.XX.XXXX' : n % 2 ? 'X.xX..X.xX.x' : 'X.xX.xX..X.x', 0.9), ...hits('tom', n % 2 ? 'x.xx.xx.xx.x' : 'x..x.xx..x.x', 0.7),
  ...(n % 2 ? hits('huh', '......X..X..', 0.6) : []),
])

export const jungle: Song = {
  ...TRACKS[4], swing: 0,
  room: { secs: 2.6, bright: 0.36 },
  bar(n) {
    const i = n % 8
    const part = Math.floor(n / 8)
    const root = part % 2 && n % 4 === 3 ? 'C2' : 'D2'
    // The forest, and somebody in it with a drum.
    if (part === 0) return [...forest(n, 1), ...drone(root, 0.5), ...drums(n, 1, root), ...(i > 3 ? both(WHISTLE[n % 4]!, 0.6) : []), ...war(n)]
    // The ritual begins. Whistles ask, the men answer.
    if (part === 1) return [
      ...forest(n, 0.7), ...drone(root, 0.6), ...drums(n, 2, root), ...both(WHISTLE[n % 4]!, 0.85),
      ...(i > 3 ? line('chant', CHANT[n % 4]!, 0.8) : hits('huh', n % 2 ? '......X..X..' : '............', 0.5)), ...war(n),
    ]
    // Behind the temple. The drums are far off and something is breathing.
    if (part === 2) return [
      ...forest(n, 1), ...drone(root, 0.9), ...chord('hum', [midi('D3'), midi('A3')], 'x', 11.9, 0.6), ...hits('huehuetl', i > 5 ? 'X..X..X.xXxX' : 'X..x........', 0.6 + i * 0.05),
      ...hits('rattle', 'X.....x.....', 0.5), ...hits('udu', n % 2 ? '......x...x.' : '....x.......', 0.7), ...line('ocarina', LOST[i]!, 0.6), ...(i === 7 ? hits('rise', '........x', 0.5) : []), ...war(n),
    ]
    // Everybody, all at once.
    return [
      ...forest(n, 0.7), ...drone(root, 0.7), ...drums(n, 3, root), ...both(WHISTLE[n % 4]!, 1), ...line('chant', CHANT[n % 4]!, 1),
      ...line('marimba', 'D4:1 A3:1 D4:1 F4:1 D4:1 A3:1 D4:1 E4:1 D4:1 A3:1 C4:1 A3:1', 0.55), ...hits('huh', n % 2 ? '......X..X..' : '.........x..', 0.6), ...war(n),
    ]
  },
}
