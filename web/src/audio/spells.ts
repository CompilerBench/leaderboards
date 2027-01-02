import type { Cue, EffectName } from '../motion/show'
import { body, draw, drive, filter, finish, mix, modes, noise, RATE, section, shape, silence, strike, string } from './dsp'
import type { Ultimate } from '../motion/ultimate'
import type { Dice, Wave } from './dsp'
import type { Hit } from './effects'
import { BAND, metal, MOUTH, whoosh } from './instruments'
import type { Instrument } from './instruments'

const TAU = Math.PI * 2
const sine = (p: number) => Math.sin(TAU * p)
const saw = (p: number) => 2 * (p % 1) - 1
const square = (p: number) => Math.tanh(4 * Math.sin(TAU * p))
/** A tone whose pitch moves. */
function glide(secs: number, freq: (t: number) => number, tone = sine, loud: (t: number) => number = swell(secs)): Wave {
  let phase = 0
  return draw(secs, (t) => { phase += freq(t) / RATE; return tone(phase) * loud(t) })
}
/** In and out without a click. */
const swell = (secs: number, power = 0.6) => (t: number) => Math.sin(Math.PI * Math.min(1, Math.max(0, t / secs))) ** power
const fade = (secs: number, attack = 0.004) => (t: number) => Math.min(1, t / attack) * Math.max(0, 1 - t / secs) ** 1.5
/** Many small sounds in a row. */
const many = (secs: number, n: number, when: (i: number) => number, make: (i: number) => Wave, loud: (i: number) => number = () => 1) => {
  const x = silence(secs)
  for (let i = 0; i < n; i++) mix(x, make(i), loud(i), when(i))
  return x
}
const hiss = (secs: number, r: Dice, kind: 'low' | 'high' | 'band', f: number, q = 0.7) => filter(noise(secs, r), kind, f, q)
const click = (r: Dice, f: number, secs = 0.03) => shape(hiss(secs, r, 'high', f), strike(secs * 0.7))
const make = (gain: number, send: number, sound: (r: Dice) => Wave): Instrument => ({ drum: true, gain, send, make: (_, r) => finish(sound(r)) })

/** What every effect of motion/show.ts sounds like. A test checks that no two of them are alike. */
const SOUNDS: Record<EffectName, Instrument> = {
  gather: make(0.34, 0.4, (r) => many(0.6, 16, (i) => i * 0.03, () => { const f = 1300 + r() * 1500; return glide(0.12, (t) => f * (1 + t * 7)) }, (i) => 0.2 + i / 16)),
  aura: make(0.6, 0.2, (r) => mix(shape(hiss(0.9, r, 'low', 480), (t) => (0.55 + 0.45 * sine(23 * t)) * (t / 0.9) * swell(0.9)(t)), glide(0.9, (t) => 58 + 90 * t, saw), 0.35)),
  runes: make(0.42, 0.6, () => many(1.3, 3, (i) => i * 0.17, (i) => modes([330, 392, 523][i]!, 0.9, [[1, 1, 0.9], [2.71, 0.5, 0.6], [5.2, 0.2, 0.3]]))),
  orbit: make(0.36, 0.25, () => glide(0.7, (t) => 640 + 270 * sine(5.2 * t), sine, (t) => swell(0.7)(t) * (0.6 + 0.4 * sine(5.2 * t + 0.25)))),
  shell: make(0.45, 0.4, () => mix(glide(0.5, (t) => 190 + 760 * sine(t)), modes(1420, 0.6, [[1, 0.35, 0.5], [2.9, 0.2, 0.2]]))),
  static: make(0.42, 0.1, (r) => { const gate = Array.from({ length: 40 }, () => (r() > 0.45 ? 1 : 0)); return shape(mix(glide(0.6, () => 118, square), hiss(0.6, r, 'high', 3600), 0.9), (t) => (gate[Math.floor(t * 66)] ?? 0) * swell(0.6)(t)) }),
  countdown: make(0.34, 0.2, () => many(0.85, 3, (i) => i * 0.24, (i) => glide(i === 2 ? 0.3 : 0.12, () => (i === 2 ? 880 : 440), square, fade(i === 2 ? 0.3 : 0.12)))),
  scroll: make(0.5, 0.08, (r) => many(0.7, 9, (i) => i * 0.075, (i) => modes(i % 2 ? 420 : 560, 0.05, [[1, 1, 0.03], [3.1, 0.3, 0.008]]), (i) => 1 - i * 0.05 + r() * 0.1)),
  steam: make(0.5, 0.2, (r) => many(0.75, 2, (i) => i * 0.32, () => shape(hiss(0.36, r, 'high', 5200), fade(0.36, 0.02)))),
  spotlight: make(0.5, 0.45, (r) => mix(mix(modes(210, 0.75, [[1, 1, 0.1], [2.4, 0.7, 0.07]], 0.3), click(r, 1800), 1.5), glide(0.75, () => 240, saw, (t) => (t > 0.12 ? swell(0.75)(t) : 0)), 0.25)),
  heartbeat: make(0.95, 0.15, () => many(0.8, 4, (i) => [0, 0.15, 0.4, 0.55][i]!, (i) => modes(i % 2 ? 61 : 49, 0.2, [[1, 1, 0.14], [2, 0.3, 0.06]], 0.6))),
  clones: make(0.42, 0.35, (r) => many(0.9, 5, (i) => i * 0.1, (i) => string(294 * 1.19 ** i, 0.4, r, { t60: 0.3 }), (i) => 1 - i * 0.12)),
  glitch: make(0.28, 0.1, (r) => { const steps = Array.from({ length: 24 }, () => 140 + r() ** 2 * 4200); return glide(0.48, (t) => steps[Math.floor(t * 48)] ?? 200, square, (t) => (Math.floor(t * 48) % 5 ? 1 : 0) * swell(0.48, 0.3)(t)) }),
  orb: make(0.5, 0.35, (r) => mix(glide(0.62, (t) => 130 + 520 * t * t, (p) => sine(p) + 0.35 * sine(3.01 * p), (t) => (t / 0.62) * swell(0.62)(t) * (0.62 + 0.38 * sine((10 + 34 * t) * t))), shape(hiss(0.62, r, 'band', 3400, 1.2), (t) => (t / 0.62) ** 2 * swell(0.62)(t)), 0.4)),
  sunball: make(0.5, 0.6, (r) => mix(glide(0.85, (t) => 65 * (1 + t), (p) => sine(p) + 0.4 * sine(3 * p), (t) => (t / 0.85) * swell(0.85)(t) * (0.7 + 0.3 * sine(7 * t))), shape(hiss(0.85, r, 'high', 6800), (t) => (t / 0.85) ** 3 * swell(0.85)(t)), 0.3)),
  uplift: make(0.75, 0.25, (r) => mix(shape(hiss(0.62, r, 'low', 170), (t) => (t / 0.62) * swell(0.62)(t)), many(0.62, 15, (i) => 0.1 + i * 0.03, () => modes(700 + r() * 500, 0.04, [[1, 1, 0.02], [2.3, 0.4, 0.01]]), (i) => 0.05 + i * 0.012), 0.9)),
  trace: make(0.45, 0.45, (r) => many(0.72, 2, (i) => i * 0.24, (i) => shape(whoosh(0.4, r, 700 + i * 700, 2600 + i * 900), (t) => swell(0.4)(t)))),
  echoes: make(0.5, 0.5, (r) => many(0.6, 3, (i) => i * 0.13, (i) => mix(shape(hiss(0.1, r, 'high', 5600 - i * 900), fade(0.1, 0.05)), glide(0.1, (t) => 1500 - 9000 * t, sine, fade(0.1)), 0.5), (i) => 0.5 + i * 0.25)),
  spiral: make(0.7, 0.3, (r) => mix(shape(whoosh(0.7, r, 240, 3400), (t) => 0.55 + 0.45 * sine(11 * t)), glide(0.7, (t) => 98 * 2 ** (t * 3.2), saw, (t) => 0.5 * swell(0.7)(t)), 0.55)),
  gale: make(0.62, 0.25, (r) => many(0.8, 4, (i) => i * 0.16, () => shape(whoosh(0.22, r, 520, 1900), swell(0.22, 1.2)))),
  barrage: make(0.62, 0.15, (r) => many(0.85, 13, (i) => i * 0.056, (i) => mix(modes(165 + (i % 3) * 32, 0.05, [[1, 1, 0.03]], 0.5), shape(hiss(0.035, r, 'band', 2300 + (i % 4) * 500, 0.9), strike(0.018)), 0.9), (i) => 0.55 + i * 0.035)),
  crescent: make(0.55, 0.45, (r) => mix(glide(0.5, (t) => 560 + 2700 * Math.sin(t * 5), sine, fade(0.5, 0.03)), shape(whoosh(0.34, r, 2600, 8200), swell(0.34)), 0.8)),
  driller: make(0.8, 0.25, (r) => mix(mix(shape(hiss(0.62, r, 'band', 700, 0.9), (t) => (0.5 + 0.5 * sine((9 + 26 * t) * t)) * (t / 0.62)), glide(0.62, (t) => 70 + 130 * t, saw, (t) => 0.3 * (t / 0.62))), modes(41, 0.6, [[1, 1, 0.45], [2.1, 0.5, 0.2]], 1), 1.6, 0.6)),
  eclipse: make(0.6, 0.7, () => mix(glide(0.16, (t) => 3600 - 15000 * t, sine, fade(0.16)), mix(glide(1.1, () => 55, (p) => sine(p) + 0.3 * sine(2 * p), (t) => fade(1.1, 0.05)(t)), modes(2640, 0.9, [[1, 0.5, 0.7], [1.5, 0.3, 0.5]]), 0.4), 1, 0.1)),

  surge: make(0.75, 0.4, (r) => mix(shape(whoosh(0.62, r, 420, 2400), (t) => 0.6 + 0.4 * sine(31 * t)), drive(glide(0.62, (t) => 300 - 300 * t, (p) => sine(p) + 0.5 * sine(2.02 * p), fade(0.62, 0.02)), 1.8), 0.8)),
  laser: make(0.42, 0.3, () => drive(glide(0.55, (t) => 230 + 1900 * Math.exp(-t * 9), saw, fade(0.55)), 2)),
  fireball: make(0.65, 0.3, (r) => shape(whoosh(0.55, r, 160, 950), (t) => 0.7 + 0.3 * sine(19 * t))),
  volley: make(0.4, 0.2, () => many(0.5, 7, (i) => i * 0.055, (i) => glide(0.07, (t) => 900 + i * 90 + t * 26000, sine, fade(0.07)))),
  wave: make(0.6, 0.4, () => glide(0.6, (t) => 92 + 260 * t, (p) => sine(p) + 0.4 * sine(2 * p), (t) => (0.5 + 0.5 * sine(9 * t)) * swell(0.6)(t))),
  swarm: make(0.42, 0.2, (r) => shape(body(section(118, 0.8, r, { players: 9, detune: 130, vibrato: 0.05, late: 0.02 }), [[520, 3, 1], [2900, 4, 0.8]]), (t) => (t / 0.8) ** 1.2 * swell(0.8)(t))),
  boomerang: make(0.55, 0.25, (r) => shape(whoosh(0.7, r, 420, 1300), (t) => (0.5 + 0.5 * sine((6 + 14 * t) * t)) ** 2)),
  throw: make(0.4, 0.25, () => glide(0.5, (t) => 520 + 1700 * t * (1 - t) * 2 + 24 * sine(13 * t))),
  drop: make(0.34, 0.35, () => glide(0.5, (t) => 2100 * Math.exp(-t * 2.7))),
  rain: make(0.42, 0.3, (r) => many(0.95, 18, () => r() * 0.75, () => modes(520 + r() * 1900, 0.16, [[1, 1, 0.1], [2.76, 0.4, 0.05]]))),
  roller: make(0.85, 0.2, (r) => mix(shape(hiss(0.75, r, 'low', 260), (t) => (t / 0.75) ** 0.8 * swell(0.75)(t)), many(0.75, 7, (i) => i * 0.095, () => modes(150, 0.1, [[1, 1, 0.07], [1.5, 0.4, 0.05]])), 0.7)),
  snake: make(0.4, 0.15, (r) => shape(hiss(0.65, r, 'band', 6200, 1.6), (t) => (0.5 + 0.5 * sine(27 * t)) * swell(0.65)(t))),
  chain: make(0.4, 0.25, (r) => many(0.6, 17, (i) => i * 0.028 + r() * 0.015, () => modes(1700 + r() * 900, 0.12, [[1, 1, 0.08], [1.47, 0.7, 0.05], [2.1, 0.4, 0.03]]))),
  whip: make(0.6, 0.35, (r) => mix(shape(whoosh(0.2, r, 1800, 8000), () => 0.5), shape(noise(0.09, r), strike(0.06)), 1.4, 0.19)),
  crack: make(0.75, 0.2, (r) => many(0.65, 13, (i) => i * 0.036, () => shape(hiss(0.09, r, 'low', 900), strike(0.05)), (i) => 0.25 + (i / 13) ** 1.5)),
  stream: make(0.26, 0.1, (r) => { const bits = Array.from({ length: 60 }, () => (r() > 0.5 ? 2200 : 1200)); return glide(0.55, (t) => bits[Math.floor(t * 100)] ?? 1200, sine, swell(0.55, 0.25)) }),
  tornado: make(0.6, 0.35, (r) => mix(shape(whoosh(1, r, 300, 420), (t) => 0.5 + 0.5 * sine(3.1 * t)), glide(1, (t) => 420 + 330 * sine(3.1 * t), sine, (t) => 0.4 * swell(1)(t)), 0.9)),
  bounce: make(0.5, 0.2, () => many(0.75, 4, (i) => i * 0.16, (i) => glide(0.15, (t) => (150 + i * 40) * (1 + t * 11), sine, fade(0.15, 0.006)))),
  fork: make(0.38, 0.3, () => many(0.7, 3, (i) => i * 0.07, (i) => glide(0.45, (t) => [220, 330, 440][i]! * (1 + t * 0.6), saw, fade(0.45)))),

  blast: make(0.95, 0.45, (r) => mix(drive(mix(shape(hiss(1.2, r, 'low', 850), strike(0.85)), modes(47, 1.2, [[1, 1, 0.9]], 1.2), 1.2), 2.6), many(1.2, 14, () => 0.12 + r() * 0.7, () => shape(hiss(0.05, r, 'band', 1400, 1), strike(0.03))), 0.3)),
  shockwave: make(0.95, 0.4, () => glide(1, (t) => 31 + 140 * Math.exp(-t * 7), sine, fade(1))),
  slash: make(0.5, 0.35, (r) => mix(modes(3080, 0.5, [[1, 1, 0.4], [1.35, 0.8, 0.3], [1.71, 0.6, 0.22]]), shape(hiss(0.08, r, 'high', 5200), strike(0.06)), 1.4)),
  shatter: make(0.5, 0.4, (r) => mix(many(0.95, 34, () => r() ** 2 * 0.7, () => modes(2400 + r() * 4600, 0.2, [[1, 1, 0.14], [1.6, 0.4, 0.06]])), shape(hiss(0.06, r, 'high', 2600), strike(0.04)), 2)),
  pillar: make(0.55, 0.7, (r) => many(1, 3, () => 0, (i) => shape(body(section([262, 330, 392][i]!, 1, r, { players: 5, vibrato: 0.006 }), MOUTH.a, 0.04), swell(1)))),
  spikes: make(0.75, 0.2, () => many(0.55, 7, (i) => i * 0.042, (i) => modes(215 * 1.17 ** i, 0.12, [[1, 1, 0.07], [2.2, 0.8, 0.04], [3.4, 0.5, 0.02]]))),
  implode: make(0.7, 0.4, (r) => mix(shape(whoosh(0.66, r, 4200, 180), (t) => (t / 0.66) ** 2.2), modes(68, 0.4, [[1, 1, 0.3]], 1), 1.3, 0.62)),
  freeze: make(0.36, 0.55, (r) => mix(many(1, 11, (i) => i * 0.045, (i) => modes(2093 * 1.09 ** i, 0.5, [[1, 1, 0.4], [3.01, 0.3, 0.12]])), shape(hiss(0.6, r, 'high', 7000), swell(0.6)), 0.14)),
  burn: make(0.6, 0.15, (r) => mix(shape(hiss(1.1, r, 'low', 620), (t) => swell(1.1)(t) * (0.7 + 0.3 * sine(7 * t))), many(1.1, 34, () => r(), () => click(r, 1500, 0.014), () => 0.4 + r()), 0.9)),
  zap: make(0.6, 0.35, (r) => mix(drive(shape(mix(glide(0.4, () => 60, square), hiss(0.4, r, 'band', 2600, 0.6), 1.2), (t) => (sine(60 * t) > 0 ? 1 : 0.2) * fade(0.4)(t)), 2), click(r, 900, 0.05), 1.6)),
  stamp: make(0.9, 0.2, (r) => mix(mix(modes(128, 0.3, [[1, 1, 0.16], [1.9, 0.4, 0.06]], 0.8), shape(hiss(0.05, r, 'band', 780, 0.8), strike(0.03)), 1.6), glide(0.12, (t) => 700 - 2600 * t), 0.18, 0.15)),
  fireworks: make(0.5, 0.45, (r) => mix(glide(0.24, (t) => 820 + 6400 * t), many(1.1, 3, (i) => 0.26 + i * 0.2, () => mix(shape(hiss(0.4, r, 'band', 1900, 0.5), strike(0.22)), many(0.4, 12, () => 0.05 + r() * 0.3, () => click(r, 4000, 0.01)), 0.6)), 1.2)),
  splash: make(0.55, 0.3, (r) => mix(shape(hiss(0.6, r, 'band', 1500, 0.6), fade(0.6, 0.02)), many(0.7, 9, (i) => 0.08 + i * 0.055, () => { const f = 380 + r() * 380; return glide(0.06, (t) => f * (1 + t * 17)) }), 0.7)),
  fountain: make(0.34, 0.35, (r) => many(1.1, 12, (i) => i * 0.075 + r() * 0.02, () => modes(1480 + r() * 380, 0.3, [[1, 1, 0.24], [1.505, 0.7, 0.28]]))),
  dizzy: make(0.3, 0.3, () => many(1.15, 4, (i) => i * 0.27, (i) => mix(glide(0.09, (t) => 2500 + 9000 * t), glide(0.12, (t) => 3400 - 7000 * t), 1, i % 2 ? 0.09 : 0.11))),
  cage: make(0.6, 0.4, (r) => mix(many(1.1, 7, (i) => i * 0.036, (i) => modes(305 * (1 + i * 0.06), 0.7, [[1, 1, 0.5], [2.74, 0.7, 0.35], [5.1, 0.4, 0.15]])), shape(hiss(0.08, r, 'low', 1200), strike(0.06)), 1.4, 0.26)),
  press: make(0.75, 0.3, (r) => mix(shape(hiss(0.24, r, 'band', 4200, 0.7), swell(0.24)), mix(metal(0.5, r, 170, 16, 0.4), modes(92, 0.4, [[1, 1, 0.25]], 0.6)), 1.8, 0.17)),
  sweep: make(0.55, 0.2, (r) => many(0.75, 3, (i) => i * 0.2, () => shape(hiss(0.22, r, 'band', 2600, 0.5), swell(0.22, 1.4)))),
  bubbles: make(0.4, 0.25, (r) => many(0.95, 13, (i) => i * 0.062 + r() * 0.02, () => { const f = 210 + r() * 260; return glide(0.08, (t) => f * (1 + t * 15), sine, fade(0.08, 0.01)) })),
  ripple: make(0.6, 0.7, () => glide(0.9, (t) => 150 + 210 * Math.exp(-t * 5) * (1 + 0.5 * sine(9 * t)), (p) => sine(p) + 0.2 * sine(4 * p), (t) => fade(0.9, 0.08)(t) * (0.6 + 0.4 * sine(9 * t)))),
  crater: make(0.95, 0.35, (r) => mix(modes(38, 1.1, [[1, 1, 0.6], [1.7, 0.6, 0.3]], 1.1), many(1.1, 24, () => 0.05 + r() ** 1.5 * 0.9, () => modes(190 + r() * 420, 0.09, [[1, 1, 0.045], [2.4, 0.5, 0.02]]), () => 0.15 + r() * 0.35), 0.9)),

  dark: make(0.6, 0.5, () => filter(mix(glide(1.5, () => 44, saw), glide(1.5, () => 46.5, saw)), 'low', 210)),
  tint: make(0.32, 0.6, () => many(1.2, 3, () => 0, (i) => glide(1.2, () => [131, 156, 233][i]!, (p) => sine(p) + 0.25 * sine(3 * p), (t) => (t / 1.2) ** 2 * (1 - (t / 1.2) ** 12)))),
  embers: make(0.3, 0.4, (r) => mix(many(1.2, 12, () => r() * 1.1, () => shape(hiss(0.03, r, 'band', 3000, 2), strike(0.02)), () => 0.5 + r() * 0.5), shape(hiss(1.2, r, 'low', 300), swell(1.2)), 0.12)),
  snow: make(0.3, 0.5, (r) => many(1.1, 9, (i) => i * 0.115, () => metal(0.16, r, 3100, 9, 0.12), (i) => (i % 3 ? 0.6 : 1))),
  coderain: make(0.24, 0.35, () => many(0.95, 15, (i) => i * 0.055, (i) => glide(0.07, () => 1760 * 2 ** (-[0, 2, 5, 7, 9][i % 5]! / 12 - Math.floor(i / 5) * 0.5), square, fade(0.07)))),
  grid: make(0.3, 0.35, () => many(0.7, 6, (i) => i * 0.07, (i) => glide(0.3, () => [110, 165, 220, 330, 440, 660][i]!, square, fade(0.3)))),
  quake: make(0.95, 0.3, (r) => shape(mix(hiss(0.8, r, 'low', 95), glide(0.8, () => 33), 0.6), (t) => (0.6 + 0.4 * sine(13 * t)) * swell(0.8)(t))),
  slowmo: make(0.5, 0.5, () => glide(1, (t) => 58 + 560 * Math.exp(-t * 3.4), (p) => sine(p) + 0.3 * saw(p), (t) => (0.65 + 0.35 * sine(16 * t * (1 - t * 0.5))) * swell(1)(t))),
  speedlines: make(0.5, 0.25, (r) => shape(whoosh(0.95, r, 340, 9000), (t) => 0.4 + t)),
  warp: make(0.5, 0.5, (r) => mix(glide(1.1, (t) => 90 * 2 ** (t * 3.6), (p) => saw(p) * 0.5 + sine(p * 1.5), (t) => (t / 1.1) ** 1.3 * Math.min(1, (1.1 - t) * 9)), many(1.1, 7, (i) => 0.3 + i * 0.09, () => shape(hiss(0.1, r, 'high', 6000), strike(0.05))), 0.5)),
  aurora: make(0.34, 0.9, () => many(1.7, 4, (i) => i * 0.2, (i) => glide(1.1, (t) => [587, 880, 1109, 1480][i]! * (1 + 0.006 * sine(5 * t)), (p) => sine(p) + 0.15 * sine(2 * p)))),
  disco: make(0.5, 0.2, (r) => many(1.5, 9, (i) => i * 0.16, (i) => (i % 2 ? shape(hiss(0.09, r, 'high', 7500), strike(0.05)) : mix(modes(56, 0.2, [[1, 1, 0.12]], 1.4), glide(0.13, () => [110, 131, 110, 165, 147][i / 2]!, square, fade(0.13)), 0.4)), (i) => (i % 2 ? 0.55 : 1))),
  petals: make(0.42, 0.6, (r) => many(1.5, 7, (i) => [0, 0.14, 0.26, 0.46, 0.6, 0.84, 1.02][i]!, (i) => string([1175, 932, 784, 622, 587, 466, 392][i]!, 0.7, r, { t60: 0.5 }), (i) => 1 - i * 0.07)),
  fog: make(0.7, 0.8, (r) => mix(many(1.6, 2, (i) => i * 0.75, (i) => glide(0.75, () => (i ? 78 : 98), (p) => sine(p) + 0.5 * sine(2 * p) + 0.3 * sine(3 * p), swell(0.75, 0.3))), shape(hiss(1.6, r, 'low', 400), swell(1.6)), 0.2)),
}

type SpellName = `fx-${EffectName}`
/** Every sound there is: the band, the ringside, and one for each effect. */
/** What fills the whole page is bigger and longer. `omen` is the page that feels it coming. */
const ULTS: Record<`ult-${Ultimate | 'omen'}`, Instrument> = {
  'ult-omen': make(0.7, 0.6, (r) => mix(glide(2.1, (t) => 34 + 46 * (t / 2.1) ** 2, (p) => sine(p) + 0.4 * saw(p), (t) => (t / 2.1) ** 1.6 * Math.min(1, (2.1 - t) * 14)), shape(hiss(2.1, r, 'band', 1500, 0.8), (t) => (t / 2.1) ** 3 * Math.min(1, (2.1 - t) * 14)), 0.9)),
  'ult-shards': make(0.8, 0.7, (r) => mix(many(2.4, 14, (i) => 0.1 + i * 0.1, (i) => mix(glide(0.34, (t) => 1900 - 4600 * t - (i % 4) * 110, sine, (t) => swell(0.34)(t) * 0.5), modes(58 + (i % 3) * 9, 0.5, [[1, 1, 0.24], [2.3, 0.4, 0.1]], 1), 1, 0.3), (i) => 0.55 + 0.45 * r() * (i % 2)), many(2.4, 5, (i) => i * 0.07, (i) => modes([523, 659, 784, 988, 1319][i]!, 1.6, [[1, 0.5, 0.9], [2.01, 0.2, 0.5]])), 0.5)),
  'ult-bolt': make(1, 0.6, (r) => mix(many(2.6, 9, (i) => [0, 0.03, 0.05, 0.09, 0.16, 0.36, 0.39, 0.47, 0.6][i]!, () => shape(hiss(0.24, r, 'high', 1400), strike(0.05)), (i) => 1.1 - i * 0.09), shape(hiss(2.6, r, 'low', 150), (t) => fade(2.6, 0.03)(t) * (0.6 + 0.4 * sine(3.1 * t) * sine(1.3 * t))), 2.4)),
  'ult-crack': make(1, 0.4, (r) => mix(shape(hiss(2.5, r, 'low', 90), (t) => fade(2.5, 0.02)(t) * (0.55 + 0.45 * sine(6.5 * t))), many(2.5, 34, (i) => 0.02 + (i / 34) ** 1.4 * 2, () => modes(90 + r() * 260, 0.16, [[1, 1, 0.07], [2.7, 0.5, 0.03]]), () => 0.2 + r() * 0.5), 0.9)),
  'ult-cut': make(0.85, 0.6, (r) => many(2, 3, (i) => i * 0.14, (i) => mix(shape(whoosh(0.3, r, 2200 + i * 600, 9000), swell(0.3, 1.5)), modes(1240 * 1.34 ** i, 1.5, [[1, 0.5, 0.9], [2.76, 0.35, 0.6], [5.4, 0.2, 0.3]]), 0.5, 0.08), (i) => 1 - i * 0.12)),
  'ult-fire': make(0.95, 0.35, (r) => mix(mix(shape(whoosh(0.7, r, 90, 1500), swell(0.7)), glide(0.7, (t) => 46 + 50 * t, (p) => sine(p) + 0.4 * saw(p), swell(0.7)), 0.9), shape(hiss(2.5, r, 'low', 240), (t) => Math.min(1, t * 2.5) * Math.max(0, 1 - t / 2.5) * (0.7 + 0.3 * sine(8.3 * t) * sine(2.9 * t))), 2.2)),
  'ult-frost': make(0.7, 0.75, (r) => mix(many(2.3, 60, (i) => 1.5 * (i / 60) ** 1.5, () => modes(2100 + r() * 3600, 0.3, [[1, 0.6, 0.12], [1.62, 0.4, 0.07]]), () => 0.2 + r() * 0.5), shape(hiss(2.3, r, 'high', 5600), (t) => Math.min(1, t * 3) * Math.max(0, 1 - t / 1.7) ** 2), 0.5)),
  'ult-wave': make(0.95, 0.5, (r) => mix(many(2.4, 4, (i) => i * 0.17, (i) => glide(0.9, (t) => (78 - i * 9) * 2 ** (-t * 0.9), sine, fade(0.9, 0.02)), (i) => 1 - i * 0.18), shape(whoosh(2.2, r, 1500, 130), (t) => Math.min(1, t * 6) * Math.max(0, 1 - t / 2.2) ** 1.5 * (0.7 + 0.3 * sine(5.9 * t))), 0.8)),
  'ult-pixel': make(0.6, 0.35, (r) => { const steps = Array.from({ length: 60 }, (_, i) => 1320 * 2 ** (-Math.floor(i / 3) / 5) * [1, 1.5, 2][i % 3]!); return mix(glide(2.1, (t) => steps[Math.min(59, Math.floor(t * 30))]!, square, (t) => fade(2.1)(t) * (t * 30 % 1 < 0.8 ? 1 : 0)), many(2.1, 10, (i) => i * 0.13, () => shape(hiss(0.07, r, 'band', 700 + r() * 1500, 2), strike(0.04))), 0.8) }),
  'ult-peel': make(0.8, 0.35, (r) => many(2.2, 6, (i) => i * 0.13, (i) => { const long = 0.5 + r() * 0.3; return shape(hiss(long, r, 'band', 1700 + i * 350, 0.9), (t) => swell(long)(t) * (0.35 + 0.65 * Math.abs(sine((31 + i * 7) * t + sine(9 * t))) ** 3)) })),
  'ult-melt': make(0.85, 0.5, (r) => mix(many(2.4, 9, (i) => i * 0.2 + r() * 0.06, () => { const f = 130 + r() * 150; return glide(0.34, (t) => f * (1 - 1.5 * t + 4 * t * t), (p) => sine(p) + 0.3 * sine(2 * p)) }), shape(hiss(2.4, r, 'low', 330), swell(2.4)), 0.5)),
  'ult-dent': make(1, 0.55, (r) => mix(many(2.2, 2, (i) => i * 1.35, (i) => mix(metal(1.1, r, i ? 320 : 118, 14, i ? 0.25 : 0.8), modes(i ? 150 : 64, 0.7, [[1, 1, 0.35], [2.32, 0.7, 0.3], [4.1, 0.4, 0.2]], 0.5), 1.1), (i) => (i ? 0.5 : 1)), glide(1.1, (t) => 210 + 26 * sine(5.5 * t), sine, fade(1.1, 0.02)), 0.35, 0.1)),
  'ult-void': make(0.85, 0.8, (r) => mix(mix(glide(1.34, (t) => 220 * 2 ** (-t * 2.4), (p) => sine(p) + 0.3 * saw(p), (t) => Math.min(1, t * 9) * Math.min(1, (1.34 - t) * 30)), shape(whoosh(1.34, r, 2600, 140), (t) => t / 1.34), 1.1), mix(modes(44, 1.2, [[1, 1, 0.6], [1.9, 0.5, 0.3]], 1.4), shape(hiss(1, r, 'band', 900, 0.5), strike(0.3)), 0.7), 1.1, 1.34)),
}

export const BOX = { ...BAND, ...Object.fromEntries(Object.entries(SOUNDS).map(([name, it]) => [`fx-${name}`, it])), ...ULTS } as typeof BAND & Record<SpellName, Instrument> & typeof ULTS
export type Sound = keyof typeof BOX

/** The sounds of a move, on the same clock as the picture. `side` is where the attacker stands, -1 or 1. */
export const spells = (cues: Cue[], side: number): Hit[] => cues.map(({ name, at, size, place }) => ({
  inst: `fx-${name}` as Sound, at: at / 1000, vel: Math.min(1.1, 0.7 + size * 0.2), pan: (place === 'me' || place === 'feet' ? side : place === 'mid' ? 0 : -side) * 0.55,
}))
