import { chord, hits, hot, line, midi, up } from '../score'
import type { Note, Song } from '../score'
import { TRACKS } from '../../src/audio/tracks'

/**
 * An action stage in the rain: a bass that runs on sixteenths, toms from all sides and a lead that sings over it.
 * B minor with a raised sixth (G sharp) in the E chords. That one note makes it a jungle and not a castle.
 */
const ROOTS = ['B1', 'B1', 'E2', 'E2', 'G1', 'A1', 'B1', 'B1']
const CLIFF = ['G1', 'A1', 'B1', 'B1', 'G1', 'A1', 'E2', 'B1']
const CHORDS: Record<string, string> = { B1: 'F#3 B3 D4', E2: 'G#3 B3 E4', G1: 'G3 B3 D4', A1: 'A3 C#4 E4' }
const HUNT = [
  'F#5:6 E5:2 D5:4 B4:4', 'A4:2 B4:2 D5:4 E5:8', 'G#5:6 F#5:2 E5:4 B4:4', 'E5:2 F#5:2 G#5:4 B5:8',
  'B5:6 A5:2 G5:4 D5:4', 'C#6:6 B5:2 A5:4 E5:4', 'B5:12 A5:2 F#5:2', 'E5:4 D5:4 B4:8',
]
const LEAP = [
  'D6:6 B5:2 G5:4 B5:4', 'C#6:6 A5:2 E5:4 A5:4', 'B5:4 .:2 F#5:2 B5:4 D6:4', 'C#6:4 B5:4 F#5:8',
  'D6:6 B5:2 G5:4 D6:4', 'E6:6 C#6:2 A5:4 E6:4', 'E6:4 D6:4 B5:4 G#5:4', 'F#5:2 A5:2 B5:12',
]
const CALLS = ['.:16', '.:8 F#5:1 A5:1 B5:6', '.:16', '.:8 B5:1 G#5:1 E5:6', '.:16', '.:8 E5:1 A5:1 C#6:6', '.:16', 'D5:2 E5:2 F#5:4 .:8']
const RIFF = ['r:2 r:1 r:1 o:2 r:1 r:1 f:2 r:1 r:1 s:2 o:2', 'r:2 r:1 r:1 o:2 r:2 s:1 s:1 f:2 r:1 f:1 s:1 o:1']

const run = (root: number, n: number, vel: number): Note[] => line('slap', RIFF[n % 2]!, vel, 0, { r: root, o: root + 12, f: root + 7, s: root + 10 })
function drums(n: number): Note[] {
  const fill = n % 8 === 7
  return [
    ...hits('kick', n % 2 ? 'X..x..X..xX.....' : 'X..x..X...X..x..'), ...hits('snare', fill ? '....X..oX.X.XXXX' : '....X..o.o..X...'),
    ...hits('tom', fill ? '..xx..xx.x.x....' : n % 2 ? '..x..x.x..x..xxx' : '..x..x....x..x..', 0.95), ...hits('shime', n % 2 ? 'x.oxo.x.oxo.x.ox' : 'x.oxo.xox.oxo.xo', 0.75),
    ...hits('shaker', 'xoxoxoxoxoxoxoxo', 0.7), ...(n % 8 === 0 ? hits('crash', 'X') : []),
    ...hot(hits('hat', 'x.x.x.x.x.x.x.x.')), ...hot(hits('kick', '..x.........x...', 0.7)),
  ]
}
/** Wood in the dark: low marimbas that go round in threes against the four of the drums. */
function wood(name: string, n: number, vel: number): Note[] {
  const notes = CHORDS[name]!.split(' ').map(midi)
  return Array.from({ length: 16 }, (_, at) => at).filter((at) => (at + (n % 3)) % 3 !== 2).map((at): Note => ({ at, inst: 'marimba', midi: notes[(at + n) % 3]!, len: 1, vel: vel * (at % 4 ? 0.65 : 1) }))
}
const sing = (text: string, vel: number): Note[] => [...line('lead', text, vel), ...line('lead', text, vel * 0.3).map((x) => ({ ...x, at: x.at + 3 })).filter((x) => x.at < 16)]

export const jungle: Song = {
  ...TRACKS[4], swing: 0,
  room: { secs: 2.1, bright: 0.4 },
  bar(n) {
    const i = n % 8
    const low = ROOTS[i]!, high = CLIFF[i]!
    const power = (name: string): Note[] => [...chord('chug', [midi(name) + 12], 'X.xxX.xxX.xxX.xx', 0.8, 0.7), ...line('guitar', `${name}:8 ${name}:8`, 0.6)]
    if (n < 8) return [
      ...drums(n), ...run(midi(low), n, 0.95), ...wood(low, n, 0.55), ...sing(HUNT[i]!, 0.9), ...hot(power(low)),
    ]
    if (n < 16 || n >= 32) return [
      ...drums(n), ...run(midi(high), n, 1), ...wood(high, n, 0.4), ...sing(LEAP[i]!, 1), ...chord('strings', CHORDS[high]!.split(' ').map((x) => midi(x) + 12), 'x', 15.5, 0.55),
      ...(n >= 32 ? up(line('lead', LEAP[i]!, 0.4), -12) : []), ...hot(power(high)),
    ]
    // Something moves in the undergrowth. Only bass, toms and wood, and a bird that answers.
    if (n < 24) return [
      ...drums(n), ...run(midi(low), n, 1), ...wood(low, n, 0.8), ...line('flute', CALLS[i]!, 0.7), ...(i > 3 ? chord('strings', CHORDS[low]!.split(' ').map(midi), 'x', 15.5, 0.5) : []),
      ...hot(chord('chug', [midi(low) + 12], 'X..X..X...X..X..', 0.9, 0.8)),
    ]
    // Under the waterfall. Then the toms come closer.
    return [
      ...(i % 4 ? [] : hits('crickets', 'x.......x.......', 0.35)), ...chord('strings', CHORDS[high]!.split(' ').map(midi), 'x', 15.8, 0.65), ...hits('sub', 'x', 0.5, midi(high) + 12).map((x) => ({ ...x, len: 14 })),
      ...wood(high, n, 0.35 + i * 0.05), ...(i < 4 ? line('flute', ['F#5:10 E5:2 D5:4', 'E5:16', 'D5:6 F#5:6 B5:4', 'A5:12 .:4'][i]!, 0.75) : sing(HUNT[i]!, 0.55)),
      ...hits('tom', i < 2 ? 'x.....x.........' : i < 6 ? 'x..x..x...x..x..' : 'x.xxx.xxx.xxxxxx', 0.5 + i * 0.06), ...(i > 3 ? run(midi(high), n, 0.35 + i * 0.07) : []),
      ...(i === 7 ? [...hits('snare', 'x...x...x.x.XXXX', 0.8), ...hits('rise', '........X')] : []),
    ]
  },
}
