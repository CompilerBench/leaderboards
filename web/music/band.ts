import { body, draw, drive, filter, finish, hold, mix, modes, noise, RATE, section, shape, silence, strike, string } from '../src/audio/dsp'
import type { Dice, Wave } from '../src/audio/dsp'
import { BAND, metal, MOUTH, say, skin } from '../src/audio/instruments'
import type { Instrument } from '../src/audio/instruments'

/** Power chord into a hot amp. The notes meet before the distortion, which is where the growl comes from. */
function amp(freq: number, secs: number, rnd: Dice, t60: number, soft: number): Wave {
  const x = string(freq, secs, rnd, { t60, soft, bright: 0.8 })
  mix(x, string(freq * 1.4983, secs, rnd, { t60, soft, bright: 0.8 }), 0.8)
  mix(x, string(freq * 2, secs, rnd, { t60, soft, bright: 0.8 }), 0.5)
  const hot = drive(filter(x, 'high', 110), 14)
  return filter(filter(body(hot, [[2100, 1.2, 0.7], [420, 1, 0.4]], 0.7), 'low', 4300), 'low', 5200)
}

/** A filter that moves while the note sounds, and sings at the edge. */
function sweep(x: Wave, edge: (t: number) => number, q: number): Wave {
  let low = 0, band = 0
  return x.map((v, i) => {
    const f = 2 * Math.sin(Math.PI * Math.min(edge(i / RATE), RATE / 7) / RATE)
    low += f * band
    band += f * (v - low - band / q)
    return low
  })
}

/** A clay whistle: almost a pure tone, with a tongue in front and a quick shake. Two of them are never quite in tune, and that is the point. */
const clay = (pan: number, off: number): Instrument => ({ gain: 0.3, pan, send: 0.4, release: 0.05, make: (f, r) => {
  let phase = 0
  const tone = draw(2.6, (t) => {
    phase += 6.283 * f * off * (1 - 0.03 * Math.exp(-t * 60) + 0.007 * Math.min(1, Math.max(0, t - 0.2) * 4) * Math.sin(6.283 * 6.8 * t)) / RATE
    return Math.sin(phase) + 0.14 * Math.sin(2 * phase) + 0.1 * Math.sin(3 * phase)
  })
  return finish(shape(mix(tone, shape(body(noise(2.6, r), [[f, 5, 1], [4200, 0.8, 0.3]]), (t) => 0.3 + 2 * Math.exp(-t * 40))), hold(0.01, 0.85)))
} })
/** Six seconds of insects in one tree. They swell, and then the next tree takes over. */
const insects = (pan: number, high: number, beat: number): Instrument => ({ drum: true, gain: 0.2, pan, send: 0.1, make: (_, r) => {
  const x = mix(filter(noise(6, r), 'band', high, 9), filter(noise(6, r), 'band', high * 1.46, 11), 0.6)
  return finish(shape(x, (t) => (0.55 + 0.45 * Math.sin(6.283 * beat * t)) * (0.7 + 0.3 * Math.sin(6.283 * 1.7 * t)) * Math.sin(Math.PI * Math.min(1, t / 6)) ** 0.7))
} })
/** A whistle that follows a line through time: [seconds, pitch], and silence where the pitch is 0. */
const call = (secs: number, path: (t: number) => number) => {
  let phase = 0, loud = 0
  return draw(secs, (t) => { const f = path(t); phase += 6.283 * f / RATE; loud += 0.004 * ((f ? 1 : 0) - loud); return (Math.sin(phase) + 0.12 * Math.sin(2 * phase)) * loud })
}

/** Players who are only needed in the studio. The page never loads these. */
const EXTRAS = {
  clav: { gain: 0.2, pan: 0.42, send: 0.12, release: 0.03, make: (f, r) => finish(filter(drive(string(f, 0.5, r, { t60: 0.35, soft: 0.1, bright: 1, pick: 0.06 }), 3), 'high', 300)) },
  slap: { gain: 0.62, release: 0.05, make: (f, r) => finish(filter(mix(drive(string(f, 1.4, r, { t60: 1.6, soft: 0.35, bright: 0.75, pick: 0.2 }), 2.6), shape(filter(noise(0.02, r), 'band', 2400, 1.4), strike(0.014)), 0.5), 'low', 5200)) },
  chug: { gain: 0.34, pan: -0.22, send: 0.06, release: 0.03, make: (f, r) => finish(shape(amp(f, 0.4, r, 0.5, 0.5), strike(0.32))) },
  guitar: { gain: 0.3, pan: 0.2, send: 0.2, release: 0.1, make: (f, r) => finish(amp(f, 3, r, 6, 0.3)) },
  hum: { gain: 0.36, send: 0.6, release: 0.4, make: (f, r) => finish(shape(body(filter(section(f, 4, r, { players: 7, detune: 12, vibrato: 0.006, late: 0.12 }), 'low', 900), MOUTH.u, 0.05), hold(0.25, 0.9))) },
  cello: { gain: 0.36, pan: -0.35, send: 0.25, release: 0.06, make: (f, r) => finish(shape(body(mix(section(f, 0.6, r, { players: 6, detune: 11, late: 0.012 }), shape(noise(0.6, r), strike(0.05)), 0.5), [[260, 3, 0.7], [470, 3, 0.7], [1100, 2, 0.5], [2700, 2, 0.4]], 0.25), strike(0.55, 0.012))) },
  strings: { gain: 0.3, pan: 0.25, send: 0.45, release: 0.3, make: (f, r) => finish(shape(filter(body(section(f, 4, r, { players: 8, detune: 13, vibrato: 0.005, late: 0.06 }), [[290, 3, 0.5], [700, 2, 0.6], [2500, 1.6, 0.5]], 0.3), 'low', 5000), hold(0.13, 0.9))) },
  pluck: { gain: 0.3, pan: 0.15, send: 0.3, release: 0.06, make: (f, r) => finish(sweep(section(f, 0.7, r, { players: 3, detune: 14, vibrato: 0, late: 0 }), (t) => f * 1.2 + 4200 * Math.exp(-t * 13), 1.6)) },
  bass: { gain: 0.42, send: 0.02, release: 0.03, make: (f, r) => finish(drive(mix(sweep(section(f * 2, 1, r, { players: 3, detune: 16, vibrato: 0, late: 0 }), (t) => 380 + 1500 * Math.exp(-t * 11), 1.8), draw(1, (t) => Math.sin(6.283 * f * t)), 1.3), 1.9)) },
  pad: { gain: 0.2, send: 0.35, release: 0.09, make: (f, r) => finish(shape(filter(section(f, 4, r, { players: 7, detune: 19, vibrato: 0.001, late: 0.01 }), 'low', 3200), hold(0.03, 0.9))) },
  // The jungle
  ocarina: clay(-0.3, 1),
  ocarina2: clay(0.35, 1.008),
  chant: { gain: 0.3, send: 0.3, release: 0.1, make: (f, r) => finish(shape(body(section(f, 2, r, { players: 7, detune: 24, vibrato: 0.006, late: 0.03 }), MOUTH.a, 0.05), hold(0.03, 0.8))) },
  huehuetl: { drum: true, gain: 1.1, pan: -0.05, send: 0.35, make: (_, r) => skin(64, 0.9, r, 0.4, 0.9) },
  // A clay pot with a hole in its side. The air inside it gulps.
  udu: { drum: true, gain: 0.6, pan: 0.3, send: 0.3, make: (_, r) => { const low = 78 + r() * 26; let phase = 0; return finish(mix(draw(0.5, (t) => { phase += 6.283 * low * (1 + 1.1 * Math.min(1, t / 0.16)) / RATE; return Math.sin(phase) * Math.min(1, t / 0.01) * Math.exp(-t * 9) }), shape(filter(noise(0.04, r), 'band', 1300, 1.5), strike(0.02)), 0.5)) } },
  cicada: insects(-0.7, 4700, 41),
  cicada2: insects(0.7, 5600, 29),
  stream: { drum: true, gain: 0.22, pan: 0.1, send: 0.15, make: (_, r) => { const x = mix(silence(6), filter(filter(noise(6, r), 'low', 1400), 'high', 300), 0.35); for (let k = 0; k < 260; k++) mix(x, modes(380 + r() * 1100, 0.09, [[1, 1, 0.05]], -0.35), 0.15 + r() * 0.5, r() * 5.8); return finish(shape(x, (t) => Math.sin(Math.PI * Math.min(1, t / 6)) ** 0.5)) } },
  // The loudest bird of the Amazon: up, up, and then a long fall.
  piha: { drum: true, gain: 0.34, pan: -0.5, send: 0.7, make: (_, r) => { const f = 1850 + r() * 350; return finish(call(1.25, (t) => (t < 0.16 ? f * (1 + t * 1.2) : t < 0.3 ? 0 : t < 0.62 ? f * (1.1 + (t - 0.3) * 2.3) : t < 1.1 ? f * (1.84 - (t - 0.62) * 1.5) : 0))) } },
  parrot: { drum: true, gain: 0.26, pan: 0.6, send: 0.5, make: (_, r) => { const x = silence(0.9); const n = 2 + Math.floor(r() * 2); for (let k = 0; k < n; k++) mix(x, shape(body(drive(mix(section(760 + r() * 240, 0.2, r, { players: 2, detune: 60, vibrato: 0.05, glide: (t) => 1.2 - t * 1.8 }), noise(0.2, r), 0.5), 3), [[1500, 3, 1], [2900, 4, 0.8], [4300, 4, 0.4]], 0.1), (t) => Math.sin(Math.PI * Math.min(1, t / 0.2)) ** 0.5), 1, k * 0.27); return finish(x) } },
  frog: { drum: true, gain: 0.3, pan: -0.25, send: 0.3, make: (_, r) => { const f = 420 + r() * 420, rate = 34 + r() * 22; return finish(draw(0.5, (t) => { const k = t % 0.25; return Math.sin(6.283 * f * (1 + k) * t) * Math.max(0, Math.sin(6.283 * rate * t)) ** 2 * Math.sin(Math.PI * Math.min(1, k / 0.17)) })) } },
  howler: { drum: true, gain: 0.45, pan: 0.45, send: 0.8, make: (_, r) => finish(shape(say(drive(mix(section(104, 3.4, r, { players: 4, detune: 70, vibrato: 0.03, late: 0.2, glide: (t) => 0.8 + 0.35 * Math.sin(Math.PI * Math.min(1, t / 3.4)) }), noise(3.4, r), 0.5), 2.5), 'u', 'o', 0.9, 0.9), (t) => Math.sin(Math.PI * Math.min(1, t / 3.4)) ** 1.3)) },
  // A synth as wide as the valley. It opens slowly and never quite gets bright.
  mist: { gain: 0.26, send: 0.6, release: 0.7, make: (f, r) => finish(shape(sweep(section(f, 5, r, { players: 7, detune: 16, vibrato: 0.002, late: 0.3 }), (t) => 260 + 900 * Math.sin(Math.PI * Math.min(1, t / 4)) ** 2, 1.1), hold(0.7, 0.95))) },
  log: { gain: 1, pan: 0.28, send: 0.35, make: (f, r) => finish(mix(modes(f, 0.6, [[1, 1, 0.42], [2.71, 0.3, 0.1], [5.2, 0.12, 0.03]], 0.04), shape(filter(noise(0.03, r), 'low', 1500), strike(0.016)), 0.6)) },
  rattle: { drum: true, gain: 0.42, pan: -0.42, send: 0.25, make: (_, r) => { const x = silence(0.24); for (let i = 0; i < 22; i++) mix(x, shape(filter(noise(0.03, r), 'band', 2600 + r() * 4200, 3), strike(0.018)), 0.4 + r() * 0.6, r() ** 1.6 * 0.18); return finish(x) } },
  bird: { drum: true, gain: 0.26, pan: 0.5, send: 0.9, make: (_, r) => { const from = 1500 + r() * 900, calls = 2 + Math.floor(r() * 3); let phase = 0; return finish(draw(1, (t) => { const k = (t * calls) % 1; phase += 6.283 * from * (1 + 0.5 * Math.sin(Math.PI * k) + 0.06 * Math.sin(6.283 * 31 * t)) / RATE; return Math.sin(phase) * Math.sin(Math.PI * Math.min(1, k / 0.6)) * (k < 0.6 ? 1 : 0) * (1 - t * 0.6) })) } },
  sub: { gain: 0.5, release: 0.05, make: (f) => finish(shape(draw(2, (t) => Math.tanh(1.7 * Math.sin(6.283 * f * t))), hold(0.006, 0.8))) },
  shime: { drum: true, gain: 0.34, pan: 0.3, send: 0.2, make: (_, r) => skin(330, 0.22, r, 0.12, 1.1) },
  tom: { drum: true, gain: 0.55, pan: -0.25, send: 0.25, make: (_, r) => skin(98 + r() * 60, 0.6, r, 0.35, 0.8) },
  timpani: { gain: 0.7, pan: -0.15, send: 0.45, make: (f, r) => finish(mix(modes(f, 2, [[1, 1, 1.9], [1.5, 0.6, 1.5], [1.99, 0.4, 1.1], [2.44, 0.25, 0.8]], 0.05), shape(filter(noise(0.06, r), 'low', 900), strike(0.05)), 1.1)) },
  kick: { drum: true, gain: 0.82, make: (_, r) => skin(50, 0.42, r, 2.1, 0.8) },
  snare: { drum: true, gain: 0.52, pan: 0.05, send: 0.16, make: (_, r) => finish(drive(mix(modes(186 + r() * 8, 0.3, [[1, 0.8, 0.16], [1.72, 0.5, 0.1]], 0.2), shape(body(noise(0.3, r), [[2200, 1, 0.6], [5200, 1, 0.8]], 0.3), strike(0.24)), 0.9), 1.6)) },
  hat: { drum: true, gain: 0.15, pan: 0.32, make: (_, r) => finish(shape(filter(mix(metal(0.09, r, 1400, 14, 0.09), noise(0.09, r), 0.4), 'high', 6200), strike(0.07))) },
  ohat: { drum: true, gain: 0.15, pan: 0.28, send: 0.05, make: (_, r) => finish(shape(filter(mix(metal(0.3, r, 1400, 18, 0.4), noise(0.3, r), 0.4), 'high', 5600), strike(0.3))) },
  ride: { drum: true, gain: 0.15, pan: -0.38, send: 0.15, make: (_, r) => finish(filter(mix(metal(1.1, r, 900, 26, 1), shape(noise(1.1, r), strike(0.03)), 0.5), 'high', 3000)) },
  crash: { drum: true, gain: 0.32, pan: 0.25, send: 0.3, make: (_, r) => finish(shape(filter(mix(metal(2.6, r, 620, 48, 2.6), shape(noise(2.6, r), strike(1.1)), 0.5), 'high', 900), (t) => Math.min(1, 0.5 + t * 18))) },
  clap: { drum: true, gain: 0.36, send: 0.3, make: (_, r) => { const x = silence(0.3); for (const at of [0, 0.011, 0.023, 0.034]) mix(x, shape(filter(noise(0.25, r), 'band', 1250, 1.3), strike(at > 0.03 ? 0.2 : 0.02)), 1, at); return finish(x) } },
  sleigh: { drum: true, gain: 0.16, pan: 0.4, send: 0.3, make: (_, r) => { const x = silence(0.35); for (let i = 0; i < 12; i++) mix(x, modes(4300 + r() * 5200, 0.25, [[1, 0.4 + r() * 0.6, 0.16]]), 1, r() * 0.05); return finish(x) } },
  relay: { drum: true, gain: 0.2, pan: 0.45, send: 0.12, make: (_, r) => finish(mix(modes(2300 + r() * 900, 0.05, [[1, 1, 0.02], [2.3, 0.6, 0.012]]), modes(1700, 0.04, [[1, 0.7, 0.02]]), 1, 0.009)) },
  yo: { drum: true, gain: 0.34, pan: -0.2, send: 0.6, make: (_, r) => finish(shape(say(section(205 + r() * 40, 0.75, r, { players: 2, detune: 22, vibrato: 0.012, glide: (t) => 0.86 + 0.5 * Math.sin(Math.min(1, t / 0.5) * 2.4) }), 'i', 'o', 0.05), (t) => Math.min(1, t / 0.03) * Math.max(0, 1 - t / 0.75) ** 0.8)) },
} satisfies Record<string, Instrument>

export const STUDIO: Record<keyof typeof BAND | keyof typeof EXTRAS, Instrument> = { ...BAND, ...EXTRAS }
export type Player = keyof typeof STUDIO
