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
  sub: { gain: 0.5, release: 0.05, make: (f) => finish(shape(draw(2, (t) => Math.tanh(1.7 * Math.sin(6.283 * f * t))), hold(0.006, 0.8))) },
  shime: { drum: true, gain: 0.34, pan: 0.3, send: 0.2, make: (_, r) => skin(330, 0.22, r, 0.12, 1.1) },
  tom: { drum: true, gain: 0.55, pan: -0.25, send: 0.25, make: (_, r) => skin(98 + r() * 60, 0.6, r, 0.35, 0.8) },
  timpani: { gain: 0.7, pan: -0.15, send: 0.45, make: (f, r) => finish(mix(modes(f, 2, [[1, 1, 1.9], [1.5, 0.6, 1.5], [1.99, 0.4, 1.1], [2.44, 0.25, 0.8]], 0.05), shape(filter(noise(0.06, r), 'low', 900), strike(0.05)), 1.1)) },
  kick: { drum: true, gain: 0.82, make: (_, r) => skin(50, 0.42, r, 2.1, 0.8) },
  snare: { drum: true, gain: 0.52, pan: 0.05, send: 0.16, make: (_, r) => finish(drive(mix(modes(186 + r() * 8, 0.3, [[1, 0.8, 0.16], [1.72, 0.5, 0.1]], 0.2), shape(body(noise(0.3, r), [[2200, 1, 0.6], [5200, 1, 0.8]], 0.3), strike(0.24)), 0.9), 1.6)) },
  hat: { drum: true, gain: 0.15, pan: 0.32, make: (_, r) => finish(shape(filter(mix(metal(0.09, r, 1400, 14, 0.09), noise(0.09, r), 0.4), 'high', 6200), strike(0.07))) },
  ohat: { drum: true, gain: 0.15, pan: 0.28, send: 0.05, make: (_, r) => finish(shape(filter(mix(metal(0.3, r, 1400, 18, 0.4), noise(0.3, r), 0.4), 'high', 5600), strike(0.3))) },
  shaker: { drum: true, gain: 0.1, pan: -0.4, send: 0.08, make: (_, r) => finish(shape(filter(noise(0.09, r), 'band', 6200, 1.2), (t) => Math.sin(Math.PI * Math.min(1, t / 0.09)) ** 2)) },
  ride: { drum: true, gain: 0.15, pan: -0.38, send: 0.15, make: (_, r) => finish(filter(mix(metal(1.1, r, 900, 26, 1), shape(noise(1.1, r), strike(0.03)), 0.5), 'high', 3000)) },
  crash: { drum: true, gain: 0.32, pan: 0.25, send: 0.3, make: (_, r) => finish(shape(filter(mix(metal(2.6, r, 620, 48, 2.6), shape(noise(2.6, r), strike(1.1)), 0.5), 'high', 900), (t) => Math.min(1, 0.5 + t * 18))) },
  clap: { drum: true, gain: 0.36, send: 0.3, make: (_, r) => { const x = silence(0.3); for (const at of [0, 0.011, 0.023, 0.034]) mix(x, shape(filter(noise(0.25, r), 'band', 1250, 1.3), strike(at > 0.03 ? 0.2 : 0.02)), 1, at); return finish(x) } },
  sleigh: { drum: true, gain: 0.16, pan: 0.4, send: 0.3, make: (_, r) => { const x = silence(0.35); for (let i = 0; i < 12; i++) mix(x, modes(4300 + r() * 5200, 0.25, [[1, 0.4 + r() * 0.6, 0.16]]), 1, r() * 0.05); return finish(x) } },
  relay: { drum: true, gain: 0.2, pan: 0.45, send: 0.12, make: (_, r) => finish(mix(modes(2300 + r() * 900, 0.05, [[1, 1, 0.02], [2.3, 0.6, 0.012]]), modes(1700, 0.04, [[1, 0.7, 0.02]]), 1, 0.009)) },
  yo: { drum: true, gain: 0.34, pan: -0.2, send: 0.6, make: (_, r) => finish(shape(say(section(205 + r() * 40, 0.75, r, { players: 2, detune: 22, vibrato: 0.012, glide: (t) => 0.86 + 0.5 * Math.sin(Math.min(1, t / 0.5) * 2.4) }), 'i', 'o', 0.05), (t) => Math.min(1, t / 0.03) * Math.max(0, 1 - t / 0.75) ** 0.8)) },
} satisfies Record<string, Instrument>

export const STUDIO: Record<keyof typeof BAND | keyof typeof EXTRAS, Instrument> = { ...BAND, ...EXTRAS }
export type Player = keyof typeof STUDIO
