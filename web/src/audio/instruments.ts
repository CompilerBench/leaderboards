import { body, dice, draw, drive, filter, finish, hold, hz, mix, modes, noise, RATE, section, shape, silence, strike, string } from './dsp'
import type { Dice, Peak, Wave } from './dsp'

export interface Instrument {
  /** Drums are not tuned. Their note number picks one of a few slightly different hits. */
  drum?: true
  gain: number
  /** -1 left, 1 right */
  pan?: number
  /** How much goes to the room. */
  send?: number
  /** Seconds to die away once the note is let go. Struck things ring on by themselves. */
  release?: number
  make: (freq: number, rnd: Dice) => Wave
}

export const MOUTH: Record<'a' | 'o' | 'u' | 'i', Peak[]> = {
  a: [[730, 8, 1], [1090, 9, 0.55], [2440, 12, 0.3], [3400, 13, 0.2]],
  o: [[480, 8, 1], [850, 9, 0.5], [2600, 13, 0.14], [3300, 14, 0.1]],
  u: [[330, 7, 1], [700, 9, 0.3], [2400, 13, 0.08]],
  i: [[290, 7, 1], [2250, 12, 0.5], [3000, 13, 0.35]],
}
type Vowel = keyof typeof MOUTH

/** Slides from one vowel to another. Two vowels in a row already sound like a word. */
export function say(x: Wave, from: Vowel, to: Vowel, when: number, over = 0.06): Wave {
  const move = (t: number) => Math.min(1, Math.max(0, (t - when) / over))
  return mix(shape(body(x, MOUTH[from]), (t) => 1 - move(t)), shape(body(x, MOUTH[to]), move))
}

export const skin = (freq: number, secs: number, rnd: Dice, bend: number, stick: number) => {
  const x = modes(freq * (0.985 + rnd() * 0.03), secs, [[1, 1, secs], [1.59, 0.55, secs * 0.5], [2.14, 0.32, secs * 0.35], [2.65, 0.22, secs * 0.25], [3.6, 0.12, secs * 0.15]], bend)
  mix(x, shape(filter(noise(0.05, rnd), 'low', 2600), strike(0.03)), stick)
  return finish(drive(x, 1.5))
}

export const metal = (secs: number, rnd: Dice, low: number, count: number, t60: number) => {
  const x = silence(secs)
  for (let i = 0; i < count; i++) {
    const f = low * (1 + rnd() * 9)
    mix(x, modes(f, secs, [[1, 1 / Math.sqrt(count), t60 * (0.35 + rnd() * 0.65)]]))
  }
  return x
}

/** One syllable. The four vowels of a throat together make a voice. */
const syllable = (f: number, r: Dice, breath: number) => mix(section(f, 0.12, r, { players: 1, vibrato: 0, late: 0, glide: (t) => 1.06 - t * 0.9 }), noise(0.12, r), breath)
const throat = <T extends string>(name: T, gain: number, make: (f: number, r: Dice, mouth: Peak[]) => Wave) =>
  Object.fromEntries((Object.keys(MOUTH) as Vowel[]).map((v): [string, Instrument] => [`${name}-${v}`, {
    gain, send: 0.08, make: (f, r) => finish(shape(make(f, r, MOUTH[v]), (t) => Math.sin(Math.PI * Math.min(1, t / 0.12)) ** 0.6)),
  }])) as Record<`${T}-${Vowel}`, Instrument>

export const whoosh = (secs: number, rnd: Dice, from: number, to: number) => {
  const x = noise(secs, rnd)
  const out = silence(secs)
  // A few fixed bands that open one after another make a cheap, smooth sweep.
  for (let b = 0; b < 7; b++) {
    const at = (b + 0.5) / 7
    mix(out, shape(filter(x, 'band', from * (to / from) ** at, 2.2), (t) => Math.exp(-(((t / secs - at) * 5) ** 2))))
  }
  return finish(shape(out, (t) => Math.sin(Math.PI * Math.min(1, t / secs)) ** 0.7))
}

const crowd = (secs: number, rnd: Dice, from: number, to: number, vowel: Vowel, people: number) => {
  const x = silence(secs)
  for (let p = 0; p < people; p++) {
    const f = (p % 3 ? 150 : 270) * 2 ** (rnd() * 0.9 - 0.3)
    mix(x, section(f, secs, rnd, { players: 1, vibrato: 0.02, late: 0.28, glide: (t) => from + (to - from) * Math.min(1, t / (secs * 0.6)) }), 1 / Math.sqrt(people))
  }
  mix(x, noise(secs, rnd), 0.28)
  return finish(shape(body(x, MOUTH[vowel], 0.03), (t) => Math.min(1, t / 0.12) * Math.max(0, 1 - t / secs) ** 1.1))
}

const applause = (secs: number, rnd: Dice, claps: number) => {
  const x = silence(secs + 0.1)
  for (let i = 0; i < claps; i++) {
    const at = rnd() * secs
    mix(x, shape(filter(noise(0.04, rnd), 'band', 900 + rnd() * 1300, 2), strike(0.035)), (0.4 + rnd() * 0.6) * (1 - at / secs), at)
  }
  return finish(x)
}

const BELL: [number, number, number][] = [[0.5, 0.5, 5], [1, 1, 3.4], [1.19, 0.55, 2.6], [1.5, 0.35, 2], [2, 0.6, 1.8], [2.52, 0.25, 1.1], [2.66, 0.25, 1], [3.01, 0.2, 0.8], [4.17, 0.15, 0.5]]

export const BAND = {
  // Players who can introduce a fighter
  koto: { gain: 0.42, pan: -0.3, send: 0.35, make: (f, r) => finish(body(string(f, 2.4, r, { t60: 2.6, soft: 0.22, bright: 0.85, pick: 0.09 }), [[240, 3, 0.5], [610, 4, 0.4], [1500, 3, 0.35]], 0.7)) },
  shamisen: { gain: 0.4, pan: 0.35, send: 0.25, make: (f, r) => finish(mix(drive(body(string(f, 0.9, r, { t60: 0.7, soft: 0.12, bright: 0.95, pick: 0.05 }), [[900, 3, 0.9], [2300, 3, 0.6]], 0.6), 2.2), shape(filter(noise(0.03, r), 'band', 1500, 1), strike(0.02)), 0.7)) },
  vibes: { gain: 0.4, pan: 0.15, send: 0.35, make: (f) => finish(shape(modes(f, 2.6, [[1, 1, 2.6], [4, 0.3, 0.9], [10, 0.12, 0.2]]), (t) => 0.82 + 0.18 * Math.cos(6.283 * 5.4 * t))) },
  celesta: { gain: 0.3, pan: 0.3, send: 0.5, make: (f) => finish(modes(f, 1.8, [[1, 1, 1.7], [3.01, 0.3, 0.6], [6.3, 0.18, 0.2], [9.1, 0.08, 0.08]])) },
  marimba: { gain: 0.5, pan: -0.2, send: 0.25, make: (f, r) => finish(mix(modes(f, 1.1, [[1, 1, 0.9], [3.93, 0.3, 0.16], [9.3, 0.12, 0.05]]), shape(filter(noise(0.02, r), 'low', 1800), strike(0.012)), 0.35)) },
  // A synth from a 16-bit console: two thin waves, and it starts to shake when a note stays.
  lead: { gain: 0.3, pan: 0.06, send: 0.3, release: 0.08, make: (f) => {
    let phase = 0
    return finish(shape(filter(draw(2.4, (t) => {
      phase += 6.283 * f * (1 - 0.03 * Math.exp(-t * 40) + 0.008 * Math.min(1, Math.max(0, t - 0.22) * 4) * Math.sin(6.283 * 5.8 * t)) / RATE
      return Math.tanh(3.5 * (Math.sin(phase) + 0.45)) + 0.5 * Math.tanh(2 * Math.sin(phase * 1.004 + 0.6)) + 0.22 * Math.sin(2 * phase)
    }), 'low', 4600), hold(0.006, 0.7)))
  } },
  // Seven saws, none of them quite in tune. One would be a buzz, seven are a wall.
  saw: { gain: 0.3, send: 0.3, release: 0.07, make: (f, r) => finish(shape(filter(mix(section(f, 1.6, r, { players: 7, detune: 17, vibrato: 0, late: 0 }), section(f * 2, 1.6, r, { players: 4, detune: 13, vibrato: 0, late: 0 }), 0.3), 'high', f * 0.8), hold(0.004, 0.75))) },
  bell: { gain: 0.34, pan: -0.25, send: 0.6, make: (f) => finish(modes(f, 4, BELL)) },
  gong: { drum: true, gain: 0.5, send: 0.6, make: (_, r) => finish(shape(mix(metal(4.5, r, 95, 46, 4.5), modes(78, 4.5, [[1, 0.8, 4.5], [1.52, 0.5, 3]])), (t) => Math.min(1, 0.35 + t * 3))) },
  flute: { gain: 0.4, pan: 0.1, send: 0.5, release: 0.14, make: (f, r) => {
    // Bamboo: arrives under the note, breathes through it, and shakes only when it stays.
    let phase = 0
    const tone = draw(3.2, (t) => {
      phase += 6.283 * f * (1 - 0.075 * Math.exp(-t * 22) + 0.009 * Math.min(1, Math.max(0, t - 0.35) * 2) * Math.sin(6.283 * 5.1 * t)) / RATE
      return Math.sin(phase) + 0.36 * Math.sin(2 * phase + 0.4) + 0.13 * Math.sin(3 * phase) + 0.05 * Math.sin(5 * phase)
    })
    const air = body(noise(3.2, r), [[f, 14, 2.4], [f * 2, 12, 1.4], [3300, 1, 0.12]])
    return finish(shape(mix(tone, shape(air, (t) => 0.35 + 1.5 * Math.exp(-t * 16))), hold(0.045, 0.8)))
  } },
  brass: { gain: 0.36, pan: -0.1, send: 0.35, release: 0.1, make: (f, r) => {
    // Louder is brighter, and every note starts with a small lip slip.
    const raw = section(f, 3, r, { players: 4, detune: 8, vibrato: 0.003, late: 0.018, glide: (t) => 1 - 0.035 * Math.exp(-t * 45) })
    const dark = filter(raw, 'low', Math.min(f * 2.2, 2400))
    const loud = body(raw, [[1250, 1.3, 1], [2300, 2, 0.6]], 0.35)
    return finish(drive(mix(shape(dark, hold(0.03, 0.8)), shape(loud, (t) => Math.min(1, t / 0.05) ** 2 * (0.42 + 0.58 * Math.exp(-t * 7)))), 1.4))
  } },
  choir: { gain: 0.4, send: 0.6, release: 0.35, make: (f, r) => finish(shape(body(mix(filter(section(f, 4, r, { players: 9, detune: 15, vibrato: 0.007, late: 0.09 }), 'low', 1800), noise(4, r), 0.02), MOUTH.a, 0.03), hold(0.14, 0.85))) },
  taiko: { drum: true, gain: 0.85, send: 0.35, make: (_, r) => skin(62, 1.5, r, 0.55, 0.9) },

  // Ringside
  ring: { drum: true, gain: 0.5, send: 0.3, make: () => finish(modes(1040, 1.6, [[1, 1, 1.5], [1.48, 0.5, 1.1], [2.09, 0.6, 0.9], [2.56, 0.4, 0.6], [3.9, 0.3, 0.3], [5.3, 0.25, 0.14]])) },
  thud: { drum: true, gain: 0.95, send: 0.12, make: (_, r) => finish(drive(mix(mix(modes(74, 0.35, [[1, 1, 0.26], [1.7, 0.4, 0.12]], 1.6), shape(filter(noise(0.12, r), 'low', 1500), strike(0.08)), 1.5), shape(filter(noise(0.05, r), 'high', 2200), strike(0.025)), 0.7), 2.2)) },
  glove: { drum: true, gain: 0.95, send: 0.08, make: (_, r) => finish(mix(shape(filter(noise(0.14, r), 'low', 800), strike(0.09)), modes(120, 0.14, [[1, 0.5, 0.1]], 0.6))) },
  swish: { drum: true, gain: 0.4, send: 0.1, make: (_, r) => whoosh(0.26, r, 500, 3200) },
  // Defense. Every way of not getting hit has its own.
  pad: { drum: true, gain: 0.9, send: 0.06, make: (_, r) => finish(mix(mix(shape(filter(noise(0.22, r), 'low', 380), strike(0.16, 0.004)), modes(88, 0.22, [[1, 0.9, 0.16], [2.1, 0.25, 0.06]], 0.4)), shape(filter(noise(0.03, r), 'band', 1100, 1), strike(0.02)), 0.5)) },
  whiff: { drum: true, gain: 0.55, send: 0.2, make: (_, r) => whoosh(0.42, r, 2600, 240) },
  flutter: { drum: true, gain: 0.5, send: 0.2, make: (_, r) => finish(shape(whoosh(0.46, r, 700, 1900), (t) => (0.5 + 0.5 * Math.sin(6.283 * 15 * t)) ** 2)) },
  slowmo: { drum: true, gain: 0.6, send: 0.5, make: (_, r) => finish(shape(mix(whoosh(1.1, r, 1500, 130), draw(1.1, (t) => Math.sin(6.283 * (150 * t - 48 * t * t))), 0.55), (t) => Math.sin(Math.PI * Math.min(1, t / 1.1)) ** 0.7)) },
  squeak: { drum: true, gain: 0.3, send: 0.1, make: (_, r) => finish(shape(section(1150, 0.17, r, { players: 2, detune: 35, vibrato: 0.04, glide: (t) => 0.8 + t * 3.4 }), (t) => Math.sin(Math.PI * Math.min(1, t / 0.17)))) },
  spring: { drum: true, gain: 0.45, send: 0.2, make: () => { let phase = 0; return finish(draw(0.4, (t) => { phase += (170 + 640 * t + 40 * Math.sin(6.283 * 21 * t)) / RATE; return Math.sin(6.283 * phase) * Math.min(1, t / 0.008) * 10 ** (-2.2 * t / 0.4) })) } },
  wood: { drum: true, gain: 0.8, send: 0.12, make: (_, r) => finish(mix(modes(290 + r() * 30, 0.2, [[1, 1, 0.13], [2.7, 0.5, 0.05], [5.2, 0.3, 0.02]]), shape(filter(noise(0.02, r), 'low', 2600), strike(0.012)), 0.6)) },
  poof: { drum: true, gain: 0.5, send: 0.45, make: (_, r) => finish(shape(mix(whoosh(0.5, r, 6000, 1600), modes(1900, 0.5, [[1, 0.3, 0.4], [1.33, 0.25, 0.35], [1.78, 0.2, 0.3]]), 0.4), (t) => (t < 0.12 ? (t / 0.12) ** 3 : 1 - (t - 0.12) / 0.38))) },
  broom: { drum: true, gain: 0.5, send: 0.15, make: (_, r) => finish(shape(whoosh(0.5, r, 5200, 700), (t) => 0.55 + 0.45 * Math.sin(6.283 * 34 * t))) },
  rise: { drum: true, gain: 0.5, send: 0.3, make: (_, r) => finish(shape(mix(whoosh(0.7, r, 260, 6500), metal(0.7, r, 500, 20, 9), 0.5), (t) => (t / 0.7) ** 2)) },
  boom: { drum: true, gain: 1, send: 0.5, make: (_, r) => finish(drive(mix(modes(41, 2.4, [[1, 1, 2.2], [1.6, 0.4, 0.9]], 1.4), shape(filter(noise(2.4, r), 'low', 420), strike(1.1)), 1.8), 1.8)) },
  thunder: { drum: true, gain: 0.7, send: 0.4, make: (_, r) => { const x = shape(filter(noise(1.1, r), 'low', 700), strike(1)); for (let i = 0; i < 26; i++) mix(x, shape(filter(noise(0.05, r), 'high', 1200), strike(0.03)), r() ** 2, r() ** 2 * 0.4); return finish(drive(x, 2)) } },
  fire: { drum: true, gain: 0.55, send: 0.15, make: (_, r) => { const x = shape(filter(noise(0.9, r), 'low', 1100), (t) => Math.sin(Math.PI * Math.min(1, t / 0.9)) * (0.6 + 0.4 * Math.sin(6.283 * 17 * t))); for (let i = 0; i < 40; i++) mix(x, shape(noise(0.012, r), strike(0.008)), r() * 0.8, r() * 0.8); return finish(x) } },
  clang: { drum: true, gain: 0.6, send: 0.4, make: (_, r) => finish(mix(modes(1180 + r() * 160, 1.3, [[1, 0.8, 1.1], [1.41, 0.7, 0.9], [2.23, 0.7, 0.7], [3.17, 0.6, 0.4], [4.6, 0.5, 0.25]]), shape(filter(noise(0.04, r), 'high', 3000), strike(0.02)))) },
  scrape: { drum: true, gain: 0.42, send: 0.2, make: (_, r) => finish(shape(section(1500, 0.45, r, { players: 3, detune: 60, vibrato: 0.03, glide: (t) => Math.exp(-t * 6.5) + 0.06 }), (t) => Math.min(1, t / 0.01) * (1 - t / 0.45))) },
  huh: { drum: true, gain: 0.5, send: 0.15, make: (_, r) => finish(shape(say(mix(section(128, 0.42, r, { players: 1, vibrato: 0, glide: (t) => 0.92 + (t / 0.42) ** 2 * 0.95 }), noise(0.42, r), 0.07), 'o', 'a', 0.1, 0.12), (t) => Math.min(1, t / 0.03) * (1 - (t / 0.42) ** 3))) },
  wobble: { drum: true, gain: 0.36, send: 0.2, make: () => { let phase = 0; return finish(draw(0.6, (t) => { phase += 420 * 2 ** (Math.sin(6.283 * 6 * t) * 0.6 + t) / RATE; return (Math.sin(6.283 * phase) + 0.3 * Math.sin(12.566 * phase)) * Math.min(1, t / 0.02) * (1 - t / 0.6) })) } },
  ooh: { drum: true, gain: 0.55, send: 0.3, make: (_, r) => crowd(1.1, r, 0.95, 1.25, 'o', 16) },
  roar: { drum: true, gain: 0.55, send: 0.3, make: (_, r) => mix(crowd(3.2, r, 1.1, 1.35, 'a', 22), applause(3, r, 260), 0.35) },
  clapping: { drum: true, gain: 0.75, send: 0.2, make: (_, r) => applause(1.8, r, 110) },
  crickets: { drum: true, gain: 0.42, pan: 0.3, send: 0.3, make: () => finish(draw(0.95, (t) => Math.sin(6.283 * 4300 * t) * Math.max(0, Math.sin(6.283 * 27 * t)) * ((t % 0.48) < 0.2 ? 1 : 0))) },
  // Voices. Nobody says any words.
  ...throat('chirp', 0.42, (f, r, mouth) => body(syllable(f * 2, r, 0.03), mouth.map(([at, q, g]): Peak => [at * 1.35, q, g]), 0.05)),
  ...throat('reed', 0.4, (f, r, mouth) => body(drive(syllable(f, r, 0.05), 2.5), mouth, 0.04)),
  ...throat('hum', 0.5, (f, r, mouth) => body(filter(syllable(f, r, 0.02), 'low', 1300), mouth.map(([at, q, g]): Peak => [at * 0.8, q, g]), 0.2)),
  ...throat('whisper', 0.4, (_, r, mouth) => body(noise(0.12, r), mouth)),
  bleep: { gain: 0.24, send: 0.05, make: (f) => finish(draw(0.07, (t) => Math.tanh(3 * Math.sin(6.283 * f * 2 * t)) * Math.min(1, t / 0.004) * Math.min(1, (0.07 - t) / 0.012))) },
  tick: { drum: true, gain: 0.2, make: () => finish(modes(1450, 0.05, [[1, 1, 0.035], [2.6, 0.4, 0.015]])) },
  knock: { drum: true, gain: 0.5, make: () => finish(modes(620, 0.1, [[1, 1, 0.07], [2.4, 0.6, 0.03], [3.9, 0.3, 0.015]])) },
} satisfies Record<string, Instrument>

export type Name = keyof typeof BAND

/** Notes share a recording with their neighbours a semitone away. Drums keep three takes. */
export const take = (it: Instrument, midi: number) => (it.drum ? ((midi % 3) + 3) % 3 : Math.round(midi / 3) * 3)

export function record(name: string, it: Instrument, which: number): Wave {
  let seed = which * 7919
  for (const c of name) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619)
  return it.make(hz(which), dice(seed))
}
