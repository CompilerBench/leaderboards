import type { ArenaData, Fighter } from '../lib/types'
import type { Clip } from './clip'
import type { Bit, Show, Spot } from './particles'

/** One blow, in page pixels. `scale` is 1 when a fighter is as wide as on a desktop. */
export interface Blow { from: Spot; to: Spot; floor: number; color: string; way: 1 | -1; power: number; rival?: string; scale?: number }
/** The room an effect plays in. */
export interface Room extends Show {
  wide: number
  tall: number
  /** Moves the camera. 1 is an earthquake. */
  shake(power: number, ms?: number): void
  /** Slow motion. */
  slow(ms: number, speed: number): void
  /** Where the attacker's chest is right now, and not where it stood before it ran off. */
  body?(): Spot
  /** Bends the picture around a spot, like a stone dropped in water. Only the 3D stage can. */
  ripple?(p: Spot, power: number): void
  /** The outline behind a name from effects.json, from the language's own shapes, or its logo. */
  outline(name: string): string
}
/** Finds the outline behind a name: the language's own, everybody's, or its logo. */
export const outlines = (data: Pick<ArenaData, 'effects'>, { logo, shapes = {} }: Pick<Fighter, 'logo' | 'shapes'>) =>
  (name: string) => (name === 'logo' ? logo?.path : shapes[name] ?? data.effects.shapes[name]) ?? data.effects.shapes.box!
interface Look {
  /** Where it happens. */
  p: Spot
  ms: number
  /** `size` times the size of the fighters. Multiply every distance with it. */
  k: number
  n: number
  text: string
  shape: string
  /** One of its colours. Pass a number to walk through them. */
  color(i?: number): string
}
type Role = 'windup' | 'travel' | 'payoff' | 'mood'
type Place = 'me' | 'them' | 'mid' | 'sky' | 'feet' | 'floor'
interface Effect {
  /** windup: before the blow. travel: flies over and arrives with it. payoff: the blow lands. mood: the whole room. */
  role: Role
  at: Place
  ms: number
  n: number
  draw(s: Room, b: Blow, o: Look): void
  color?: string
  text?: string
  shape?: string
}

const TAU = Math.PI * 2
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const any = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]!
export const COLORS: Record<string, string[]> = {
  fire: ['#fff0c0', '#ffc648', '#ff8a3c', '#e8512e'], ice: ['#f2fcff', '#bdeaff', '#86d5ff'], gold: ['#fff3c4', '#ffd35c', '#e8a92e'], toxic: ['#e6ffc2', '#9dff57', '#3fcf5a'],
  void: ['#c9a6ff', '#7a3df0', '#2a1158'], blood: ['#ffb3a8', '#ff4b3e', '#b5121b'], sky: ['#e8f7ff', '#7cd0ff', '#2f8dff'], white: ['#ffffff'], steel: ['#e8eef5', '#9fb0c3', '#66788c'],
  aurora: ['#9dffcf', '#3fe0b0', '#5a8cff', '#a86bff'], pink: ['#ffe3ee', '#ffb3cf', '#f47aa8'],
  rainbow: ['#ff6b8b', '#ffc648', '#7ce38b', '#5cc8ff', '#b58cff'],
}
const each = (n: number, act: (i: number, t: number) => void) => { for (let i = 0; i < n; i++) act(i, n > 1 ? i / (n - 1) : 0) }
const spread = (s: Show, n: number, ms: number, act: (i: number, t: number) => void) => each(n, (i, t) => s.after(t * ms, () => act(i, t)))
/** Something solid, cut out of an outline. */
const thing = (s: Room, name: string, p: Spot, color: string, size: number, more: Partial<Bit>) => s.add('prop', p, color, { text: s.outline(name), size, lit: false, ...more })
const letters = (text: string) => text.split(/\s+/).filter(Boolean)
/** The hand that throws. */
const hand = (b: Blow, k: number): Spot => ({ x: b.from.x + 70 * k * b.way, y: b.from.y - 10 * k, z: 40 })
/** The speed that gets from a to b in `ms`, and with `g` in an arc. */
const aim = (a: Spot, c: Spot, ms: number, g = 0) => ({ vx: (c.x - a.x) / ms * 1000, vy: (c.y - a.y) / ms * 1000 - g * ms / 2000, g, life: ms })

/** A rounded square, like a fighter. */
const frame = ({ x, y }: Spot, r: number, turn = 0): Spot[] => Array.from({ length: 21 }, (_, i) => {
  const a = (i / 20) * TAU
  const d = r / (Math.abs(Math.cos(a)) ** 5 + Math.abs(Math.sin(a)) ** 5) ** 0.2
  return { x: x + Math.cos(a + turn) * d, y: y + Math.sin(a + turn) * d, z: -20 }
})
/** Calls with the place of the attacker again and again, so the effect runs along with it. */
const follow = (s: Room, b: Blow, n: number, ms: number, act: (p: Spot, i: number, t: number) => void) => spread(s, n, ms, (i, t) => act(s.body?.() ?? b.from, i, t))

const windup = (ms: number, n: number, draw: Effect['draw'], more: Partial<Effect> = {}): Effect => ({ role: 'windup', at: 'me', ms, n, draw, ...more })
const travel = (ms: number, n: number, draw: Effect['draw'], more: Partial<Effect> = {}): Effect => ({ role: 'travel', at: 'them', ms, n, draw, ...more })
const payoff = (ms: number, n: number, draw: Effect['draw'], more: Partial<Effect> = {}): Effect => ({ role: 'payoff', at: 'them', ms, n, draw, ...more })
const mood = (ms: number, n: number, draw: Effect['draw'], more: Partial<Effect> = {}): Effect => ({ role: 'mood', at: 'mid', ms, n, draw, ...more })

/**
 * What a move can be made of. Every one looks, moves and sounds different: the sounds are in audio/spells.ts.
 * Adding an effect means one entry here and one there. Languages only name them.
 */
export const EFFECTS = {
  // Before the blow
  gather: windup(500, 46, (s, _, { p, k, ms, n, color }) => spread(s, n, ms * 0.75, (i) => {
    const a = rand(0, TAU)
    const d = rand(90, 190) * k
    s.add('dot', { x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, z: rand(-80, 80) }, color(i), { vx: -Math.cos(a) * d * 2.8, vy: -Math.sin(a) * d * 2.8, life: 340, size: rand(3, 7) * k })
  })),
  aura: windup(700, 70, (s, _, { p, k, ms, n, color }) => spread(s, n, ms, (i) => {
    const side = rand(-1, 1)
    s.add('spark', { x: p.x + side * 78 * k, y: p.y + rand(20, 95) * k, z: rand(-40, 50) }, color(i), { vy: -rand(320, 620) * k, vx: -side * 60, life: rand(260, 460), size: rand(3, 8) * k })
    if (i % 9 === 0) s.add('glow', p, color(1), { size: 90 * k, grow: 60 * k, life: 380 })
  })),
  runes: windup(700, 12, (s, b, { p, k, ms, n, color, text }) => {
    const [marks, start] = [letters(text), rand(0, TAU)]
    s.ring({ x: p.x, y: b.floor }, color(1), 150 * k, ms, 0.22)
    spread(s, 14, ms, (step) => each(n, (i) => {
      const a = start + (i / n) * TAU + step * 0.16
      s.add('glyph', { x: p.x + Math.cos(a) * 118 * k, y: p.y + 40 * k - step * 5 * k, z: Math.sin(a) * 118 * k }, color(i), { text: marks[i % marks.length], life: 150, size: 24 * k })
    }))
  }, { text: '{ } ; < >' }),
  orbit: windup(650, 6, (s, _, { p, k, ms, n, color, shape }) => spread(s, 26, ms, (step) => each(n, (i) => {
    const a = (i / n) * TAU + step * 0.34
    const spot = { x: p.x + Math.cos(a) * 112 * k, y: p.y + Math.sin(a * 0.7) * 26 * k, z: Math.sin(a) * 112 * k }
    if (shape) thing(s, shape, spot, color(i), 34 * k, { life: 122, age: 90, turn: a })
    else s.add('dot', spot, color(i), { life: 130, size: 13 * k })
  }))),
  shell: windup(600, 3, (s, _, { p, k, ms, n, color, shape }) => {
    each(n, (i) => s.after(i * ms * 0.2, () => s.ring(p, i % 2 ? '#fff' : color(i), (70 + i * 30) * k, ms * 0.8)))
    if (shape) thing(s, shape, { ...p, z: 95 }, color(1), 170 * k, { life: ms, grow: 26 * k })
    s.add('glow', p, color(0), { size: 130 * k, life: ms })
  }),
  static: windup(600, 16, (s, _, { p, k, ms, n, color }) => spread(s, n, ms, (i) => {
    const a = rand(0, TAU)
    const end = { x: p.x + Math.cos(a) * rand(80, 130) * k, y: p.y + Math.sin(a) * rand(70, 110) * k, z: 40 }
    const points = [0, 0.3, 0.55, 0.8, 1].map((t) => ({ x: p.x + (end.x - p.x) * (0.45 + t * 0.55) + rand(-13, 13) * k, y: p.y + (end.y - p.y) * (0.45 + t * 0.55) + rand(-13, 13) * k, z: 40 }))
    s.add('path', p, color(i), { points, size: 3 * k, life: 120 })
  }), { color: 'sky' }),
  countdown: windup(720, 3, (s, _, { p, k, ms, n, color, text }) => {
    const marks = letters(text)
    each(n, (i) => s.after(i * ms / n, () => s.add('glyph', { x: p.x, y: p.y - 120 * k, z: 60 }, color(i), { text: marks[i % marks.length], life: ms / n + 60, size: 96 * k, grow: -46 * k })))
  }, { text: '3 2 1' }),
  scroll: windup(650, 22, (s, _, { p, k, ms, n, color, text }) => {
    const marks = letters(text)
    spread(s, n, ms, (i) => s.add('glyph', { x: p.x + ((i % 3) - 1) * 74 * k, y: p.y + 90 * k, z: -50 }, color(i), { text: marks[i % marks.length], vy: -330 * k, life: 640, size: 21 * k }))
  }, { text: 'let if for => ; {}' }),
  steam: windup(520, 26, (s, _, { p, k, ms, n, color }) => spread(s, n, ms, (i) => {
    const side = i % 2 ? 1 : -1
    s.add('smoke', { x: p.x + side * 62 * k, y: p.y - 40 * k, z: 20 }, color(i), { vx: side * rand(240, 380) * k, vy: rand(-140, -40), drag: 0.9, life: 620, size: 12 * k, grow: 46 * k, lit: false })
  }), { color: 'white' }),
  spotlight: windup(800, 9, (s, b, { p, k, ms, n, color }) => {
    each(n, (i) => s.add('line', p, color(i), { points: [{ x: p.x + (i / n - 0.5) * 24 * k, y: -20, z: -10 }, { x: p.x + (i / (n - 1) - 0.5) * 170 * k, y: b.floor, z: -10 }], size: 5 * k, life: ms }))
    s.ring({ x: p.x, y: b.floor }, color(0), 110 * k, ms, 0.22)
  }, { color: 'white' }),
  heartbeat: windup(760, 4, (s, _, { p, k, ms, n, color }) => each(n, (i) => s.after(i * ms / n + (i % 2) * -60, () => {
    s.ring(p, color(i), (i % 2 ? 190 : 120) * k, 420)
    s.add('glow', p, color(1), { size: 110 * k, grow: 50 * k, life: 260 })
  }))),
  clones: windup(560, 5, (s, b, { p, k, ms, n, color }) => each(n, (i) => s.after(i * ms / n, () => {
    const x = p.x + (i - (n - 1) / 2) * 92 * k
    thing(s, 'logo', { x, y: p.y, z: -70 }, color(i), 92 * k, { life: 420, vx: (b.from.x - x) * 1.4 })
    s.add('smoke', { x, y: b.floor }, '#cfc4e6', { life: 420, size: 20 * k, grow: 40 * k, lit: false })
  }))),
  glitch: windup(460, 30, (s, _, { p, k, ms, n, color }) => spread(s, n, ms, (i) => {
    const y = p.y + rand(-90, 90) * k
    const w = rand(30, 120) * k
    const x = p.x + rand(-60, 60) * k
    s.add('line', p, color(i), { points: [{ x: x - w / 2, y, z: 50 }, { x: x + w / 2, y, z: 50 }], size: rand(3, 10) * k, life: 70 })
  }), { color: 'rainbow' }),
  orb: windup(560, 30, (s, b, { k, ms, n, color }) => follow(s, b, n, ms, (q, i, t) => {
    // Between two hands at the hip, a little bigger every moment.
    const p = { x: q.x - 62 * k * b.way, y: q.y + 26 * k, z: 90 }
    const size = (10 + 30 * t * t) * k
    if (i % 3 === 0) s.add('glow', p, color(2), { z: 88, size: size * 2.1, grow: size, life: 130 })
    s.add('dot', p, color(1), { size: size * (0.9 + 0.2 * Math.sin(i * 2.1)), life: 45 })
    for (let j = 0; j < 2; j++) {
      const a = rand(0, TAU)
      const d = rand(90, 170) * k
      s.add('spark', { x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, z: 90 }, color(i + j), { vx: -Math.cos(a) * d * 4.4, vy: -Math.sin(a) * d * 4.4, life: 210, size: rand(2, 4) * k })
    }
    if (i % 5 === 0) s.add('ring', p, color(1), { size: (70 + 50 * t) * k, grow: -(60 + 40 * t) * k, life: 240 })
  }), { color: 'sky' }),
  sunball: windup(640, 34, (s, b, { k, ms, n, color }) => follow(s, b, n, ms, (q, i, t) => {
    const p = { x: q.x, y: q.y - (118 + 46 * t) * k, z: 60 }
    const size = (16 + 62 * t) * k
    if (i % 3 === 0) s.add('glow', p, color(2), { z: 50, size: size * 2, grow: size * 0.4, life: 150 })
    s.add('dot', p, color(0), { size: size * 1.1, life: 45 })
    s.add('ring', p, color(1), { size: size * 1.15, grow: 10 * k, life: 120, turn: 0.62 + 0.3 * Math.sin(i * 0.8) })
    const a = rand(0, TAU)
    s.add('dot', { x: p.x + Math.cos(a) * 260 * k, y: p.y + Math.sin(a) * 200 * k, z: rand(-60, 120) }, color(i), { vx: -Math.cos(a) * 780 * k, vy: -Math.sin(a) * 600 * k, life: 310, size: rand(4, 8) * k })
  }), { color: 'gold' }),
  uplift: windup(480, 44, (s, b, { k, ms, n, color }) => {
    const at = s.body?.() ?? b.from
    s.ring({ x: at.x, y: b.floor }, color(0), 230 * k, 520, 0.22)
    s.dust({ x: at.x, y: b.floor }, 7, 1.6)
    follow(s, b, n, ms, (q, i) => {
      const side = rand(-1, 1)
      // Stones that forgot which way down is.
      if (i % 3 === 0) s.add('shard', { x: q.x + side * 150 * k, y: b.floor, z: rand(-60, 100) }, '#8d86a6', { vy: -rand(60, 130) * k, g: -rand(160, 420), life: rand(420, 760), size: rand(5, 14) * k, spin: rand(-4, 4), flip: rand(-4, 4), lit: false })
      s.add('spark', { x: q.x + side * 92 * k, y: b.floor - rand(0, 50) * k, z: rand(-40, 60) }, color(i), { vy: -rand(520, 980) * k, life: rand(200, 380), size: rand(3, 9) * k })
    })
  }),
  trace: windup(510, 26, (s, b, { k, ms, n, color }) => follow(s, b, n, ms, (q, _, t) => {
    for (const turn of [0, Math.PI]) {
      const a = t * TAU * 1.15 + turn
      const points = Array.from({ length: 7 }, (__, j) => ({ x: q.x + Math.cos(a - j * 0.13) * 106 * k * b.way, y: q.y + Math.sin(a - j * 0.13) * 96 * k, z: 70 }))
      s.add('path', q, color(turn ? 1 : 0), { points, size: 5 * k, life: 190 })
    }
  }), { color: 'gold' }),
  echoes: windup(360, 7, (s, b, { k, ms, n, color }) => follow(s, b, n, ms, (q, i) => {
    s.add('path', q, color(i), { points: frame(q, 76 * k), size: 4 * k, life: 380 })
    for (const y of [-50, -14, 30]) s.ray({ x: q.x - 130 * k * b.way, y: q.y + (y + rand(-10, 10)) * k, z: -10 }, { x: q.x + 20 * k * b.way, y: q.y + y * k, z: -10 }, color(1), 1.6 * k, 200)
  })),
  spiral: windup(520, 34, (s, b, { k, ms, n, color }) => follow(s, b, n, ms, (q, i, t) => {
    for (const turn of [0, TAU / 3, TAU * 2 / 3]) {
      const a = i * 0.62 + turn
      const wide = (64 + 46 * t) * k
      s.add('dot', { x: q.x + Math.cos(a) * wide, y: q.y + 74 * k, z: Math.sin(a) * wide }, color(i >> 2), { vy: -90 * k, life: 420, size: (17 - 6 * t) * k, grow: -11 * k })
    }
    if (i % 4 === 0) s.add('ring', { x: q.x, y: q.y + 60 * k, z: 10 }, color(1), { size: 60 * k, grow: 70 * k, life: 340, turn: 0.24 })
    s.add('spark', { x: q.x + rand(-50, 50) * k, y: q.y + 60 * k, z: 40 }, color(0), { vy: -rand(300, 700) * k, life: 240, size: 5 * k })
  }), { color: 'fire' }),
  gale: windup(620, 40, (s, b, { k, ms, n, color }) => follow(s, b, n, ms, (q, i) => {
    const h = (i % 5) / 4
    s.add('ring', { x: q.x, y: q.y + (70 - 130 * h) * k, z: 1 }, color(i), { size: (76 + 40 * h) * k, grow: 46 * k, life: 210, turn: 0.2 })
    const a = i * 0.9
    s.add('spark', { x: q.x + Math.cos(a) * 130 * k, y: q.y + (40 - 100 * h) * k, z: Math.sin(a) * 120 }, '#ffffff', { vx: -Math.sin(a) * 900 * k, vy: -60, life: 170, size: 4 * k })
    if (i % 6 === 0) s.dust({ x: q.x, y: b.floor }, 2, 1.5)
  })),
  barrage: windup(760, 46, (s, b, { k, ms, n, color }) => follow(s, b, n, ms * 0.9, (q, i) => {
    const end = { x: q.x + rand(104, 168) * k * b.way, y: q.y + rand(-64, 52) * k, z: rand(50, 120) }
    s.ray({ x: q.x + 40 * k * b.way, y: q.y + rand(-34, 34) * k, z: 80 }, end, color(i % 4 ? 0 : 1), rand(4, 8) * k, 80)
    s.add('ring', end, i % 4 ? color(0) : color(1), { size: 8 * k, grow: rand(34, 62) * k, life: 190 })
    if (i % 3 === 0) s.burst(end, color(0), 3, 420 * k, b.way)
  })),
  crescent: windup(450, 20, (s, b, { k, ms, n, color }) => follow(s, b, n, ms * 0.7, (q, i, t) => {
    // The blade follows the boot: from the front, over the top, to the back.
    const edge = (r: number, late: number) => Array.from({ length: 12 }, (_, j) => { const a = -0.4 + t * 4.6 - late - j * 0.1; return { x: q.x + Math.cos(a) * r * k * b.way, y: q.y - Math.sin(a) * r * k, z: 90 } })
    s.add('path', q, color(0), { points: edge(150, 0), size: 15 * k, life: 190 })
    s.add('path', q, color(1), { points: edge(128, 0.06), size: 7 * k, life: 260 })
    const tip = edge(160, 0)[0]!
    s.add('spark', tip, color(i), { vx: rand(-160, 160) * k, vy: rand(-260, 60) * k, life: 380, size: 4 * k })
  }), { color: 'sky' }),
  driller: windup(620, 44, (s, b, { k, ms, n, color }) => {
    follow(s, b, n, ms, (q, i) => {
      const a = i * 0.8
      for (const turn of [0, Math.PI]) s.add('dot', { x: q.x + Math.cos(a + turn) * 96 * k, y: q.y + rand(-50, 50) * k, z: Math.sin(a + turn) * 96 * k }, color(i >> 2), { life: 260, size: 11 * k, grow: -8 * k })
      if (i % 3 === 0) s.add('ring', { ...q, z: 1 }, color(1), { size: 110 * k, grow: 24 * k, life: 200, turn: 0.22 })
    })
    s.after(ms, () => {
      const q = { x: (s.body?.() ?? b.from).x, y: b.floor }
      each(18, () => s.add('shard', { x: q.x + rand(-70, 70) * k, y: q.y, z: rand(-60, 110) }, '#a79fc0', { vx: rand(-420, 420) * k, vy: -rand(300, 900) * k, g: 1900, life: rand(600, 1000), size: rand(9, 24) * k, spin: rand(-9, 9), flip: rand(-9, 9), floor: b.floor - 4, bounce: 0.35, lit: false }))
      each(3, (i) => s.ring(q, i ? color(i) : '#ffffff', (230 + i * 120) * k, 520, 0.2))
      s.dust(q, 16, 2.2)
      s.shake(0.9)
    })
  }),
  eclipse: windup(520, 16, (s, b, { k, ms, n, color }) => {
    const q = s.body?.() ?? b.from
    s.add('veil', { x: 0, y: 0 }, '#02010a', { size: 0.86, life: ms + 260, lit: false })
    // One glint, and the light runs away from it.
    each(n, (i) => { const a = (i / n) * TAU + 0.1; s.ray({ x: q.x + Math.cos(a) * 100 * k, y: q.y + Math.sin(a) * 100 * k, z: -30 }, { x: q.x + Math.cos(a) * rand(420, 760) * k, y: q.y + Math.sin(a) * rand(420, 760) * k, z: -30 }, i % 3 ? color(0) : '#ffffff', rand(2, 7) * k, ms) })
    for (const long of [[190, 0], [0, 130]] as const) s.ray({ x: q.x + 34 * k * b.way - long[0] * k, y: q.y - 30 * k - long[1] * k, z: 130 }, { x: q.x + 34 * k * b.way + long[0] * k, y: q.y - 30 * k + long[1] * k, z: 130 }, '#ffffff', 5 * k, ms * 0.7)
    s.add('path', q, '#ffffff', { points: frame(q, 80 * k), size: 6 * k, life: ms })
    s.slow(ms * 0.5, 0.45)
  }),

  // On the way over
  surge: travel(330, 34, (s, b, { p, k, ms, n, color }) => {
    const a = hand(b, k)
    const go = aim(a, { ...p, x: p.x - 30 * k * b.way }, ms)
    s.add('glow', a, color(2), { ...go, z: 60, size: 130 * k })
    s.add('dot', a, color(1), { ...go, z: 90, size: 74 * k })
    s.add('dot', a, color(0), { ...go, z: 96, size: 34 * k })
    s.burst(a, color(0), 16, 640 * k, b.way)
    spread(s, n, ms, (i, t) => {
      const q = { x: a.x + (p.x - a.x) * t, y: a.y + (p.y - a.y) * t, z: 70 }
      // Shells around it, and a tail that stays behind.
      if (i % 5 === 0) s.add('ring', q, color(2), { size: 40 * k, grow: 44 * k, life: 260, turn: 1.9 })
      s.add('dot', { ...q, y: q.y + rand(-26, 26) * k }, color(i % 3 ? 2 : 1), { vx: -240 * b.way * k, life: rand(220, 420), size: rand(6, 15) * k, grow: -8 })
      const y = Math.sin(i * 1.1) * 44 * k
      s.add('spark', { x: q.x, y: q.y + y, z: Math.cos(i * 1.1) * 60 }, color(1), { vx: 500 * b.way * k, life: 190, size: 5 * k })
    })
    s.after(ms, () => { s.ripple?.(p, 0.7); each(3, (i) => s.ring(p, i % 2 ? '#fff' : color(1), (200 + i * 110) * k, 420)) })
  }, { color: 'sky' }),
  laser: travel(170, 3, (s, b, { p, k, ms, n, color }) => {
    const a = hand(b, k)
    s.add('glow', a, color(1), { size: 70 * k, life: ms + 420 })
    each(n, (i) => s.after(ms * 0.35 + i * 40, () => {
      s.ray(a, { x: p.x + 70 * k * b.way, y: p.y, z: 30 }, color(i), (26 - i * 7) * k, 460)
      s.burst(p, color(i), 14, 620 * k, b.way)
    }))
  }),
  fireball: travel(420, 1, (s, b, { p, k, ms, color }) => {
    const a = hand(b, k)
    const go = aim(a, p, ms)
    s.add('dot', a, color(0), { ...go, size: 34 * k })
    s.add('glow', a, color(2), { ...go, size: 100 * k })
    spread(s, 40, ms, (i, t) => s.add('dot', { x: a.x + (p.x - a.x) * t + rand(-12, 12) * k, y: a.y + (p.y - a.y) * t + rand(-14, 14) * k, z: 30 }, color(i), { vy: -90, vx: -60 * b.way, life: rand(240, 420), size: rand(8, 22) * k, grow: -6 }))
  }, { color: 'fire' }),
  volley: travel(420, 6, (s, b, { p, k, ms, n, color, shape }) => spread(s, n, ms * 0.45, (i, t) => {
    const a = { x: b.from.x + 40 * k * b.way, y: b.from.y - 80 * k + t * 100 * k, z: rand(-30, 80) }
    const go = aim(a, { x: p.x, y: p.y + (t - 0.5) * 90 * k }, ms * 0.55)
    if (shape) thing(s, shape, a, color(i), 38 * k, { ...go, turn: b.way < 0 ? Math.PI : 0 })
    else s.add('spark', a, color(i), { ...go, size: 9 * k })
  })),
  wave: travel(440, 6, (s, b, { p, k, ms, n, color }) => spread(s, n, ms * 0.5, (i) => {
    const a = hand(b, k)
    s.add('ring', a, color(i), { ...aim(a, p, ms * 0.5), size: 16 * k, grow: 100 * k, life: ms * 0.5 + 60, turn: 1.7 })
  })),
  swarm: travel(560, 50, (s, b, { p, k, ms, n, color }) => spread(s, n, ms * 0.5, (i) => {
    const a = { x: b.from.x - rand(0, 90) * k * b.way, y: b.from.y + rand(-110, 60) * k, z: rand(-60, 110) }
    s.add('dot', a, color(i), { ...aim(a, { x: p.x + rand(-40, 40) * k, y: p.y + rand(-50, 50) * k }, ms * 0.5), size: rand(4, 9) * k })
  })),
  boomerang: travel(520, 1, (s, b, { p, k, ms, color, shape }) => {
    const a = hand(b, k)
    thing(s, shape, a, color(1), 74 * k, { ...aim(a, p, ms, 700), spin: 24 * b.way })
    s.after(ms, () => thing(s, shape, p, color(1), 74 * k, { ...aim(p, a, ms * 0.9, 1100), spin: -24 * b.way }))
    spread(s, 12, ms, (i, t) => s.ring({ x: a.x + (p.x - a.x) * t, y: a.y + (p.y - a.y) * t - Math.sin(t * Math.PI) * 90 * k }, color(i), 34 * k, 220))
  }, { shape: 'star' }),
  throw: travel(480, 1, (s, b, { p, k, ms, color, shape }) => {
    const a = { x: b.from.x, y: b.from.y - 90 * k, z: 30 }
    thing(s, shape, a, color(1), 84 * k, { ...aim(a, p, ms, 2400), spin: 9 * b.way, flip: 6 })
    s.after(ms, () => thing(s, shape, p, color(1), 84 * k, { vx: 240 * b.way, vy: -420, g: 1900, spin: 7 * b.way, flip: 5, floor: b.floor - 30 * k, bounce: 0.4, life: 1300 }))
  }, { shape: 'crate' }),
  drop: travel(460, 1, (s, b, { p, k, ms, color, shape }) => {
    s.ring({ x: p.x, y: b.floor }, color(0), 90 * k, ms, 0.22)
    thing(s, shape, { x: p.x, y: -130 * k, z: 20 }, color(1), 104 * k, { ...aim({ x: p.x, y: -130 * k }, { x: p.x, y: p.y - 70 * k }, ms, 2600), flip: 0.6 })
    s.after(ms, () => {
      thing(s, shape, { x: p.x, y: p.y - 70 * k, z: 90 }, color(1), 104 * k, { vx: 90 * b.way, vy: -260, g: 1900, spin: 2.4 * b.way, floor: b.floor - 46 * k, bounce: 0.3, life: 1500, age: 90 })
      s.dust({ x: p.x, y: b.floor }, 16, 1.8)
    })
  }, { shape: 'anvil' }),
  rain: travel(620, 14, (s, b, { p, k, ms, n, color, shape }) => spread(s, n, ms * 0.75, (i) => {
    const x = p.x + rand(-130, 130) * k
    thing(s, shape, { x, y: -40, z: rand(-60, 130) }, color(i), rand(30, 52) * k, { vy: 700, g: 1700, spin: rand(-8, 8), flip: rand(-6, 6), floor: b.floor - 14 * k, bounce: 0.45, life: 1500 })
  }), { shape: 'coin' }),
  roller: travel(560, 1, (s, b, { p, k, ms, color, shape }) => {
    const y = b.floor - 46 * k
    thing(s, shape, { x: b.from.x + 60 * k * b.way, y, z: 60 }, color(1), 92 * k, { vx: (p.x - b.from.x) / ms * 1000, spin: 13 * b.way, life: ms + 260 })
    spread(s, 9, ms, (_, t) => s.dust({ x: b.from.x + (p.x - b.from.x) * t, y: b.floor }, 2))
  }, { shape: 'gear' }),
  snake: travel(560, 60, (s, b, { p, k, ms, n, color }) => spread(s, n, ms, (i, t) => {
    const a = hand(b, k)
    s.add('dot', { x: a.x + (p.x - a.x) * t, y: b.floor - 40 * k + (p.y - b.floor + 40 * k) * t * t + Math.sin(i / 3.2) * 34 * k, z: Math.cos(i / 3.2) * 50 }, color(i >> 2), { life: 420, size: (19 - 7 * Math.abs(t - 0.6)) * k, grow: -8 })
  })),
  chain: travel(420, 12, (s, b, { p, k, ms, n, color }) => spread(s, n, ms, (i, t) => {
    const a = b.from
    const [x, y] = [a.x + (p.x - a.x) * t, a.y + (p.y - a.y) * t + Math.sin(t * Math.PI) * 26 * k]
    s.add('ring', { x, y, z: 60 }, color(i), { size: 21 * k, life: ms * (1 - t) + 460, turn: i % 2 ? 0.5 : 1 })
  }), { color: 'steel' }),
  whip: travel(300, 3, (s, b, { p, k, ms, n, color }) => each(n, (i) => s.after(ms * (0.4 + i * 0.2), () => {
    const a = hand(b, k)
    const bend = (n - 1 - i) * 90 * k
    const points = Array.from({ length: 13 }, (_, j) => ({ x: a.x + (p.x - a.x) * j / 12, y: a.y + (p.y - a.y) * j / 12 - Math.sin(j / 12 * Math.PI) * bend, z: 60 }))
    s.add('path', a, color(i), { points, size: 7 * k, life: 150 })
  }))),
  crack: travel(460, 12, (s, b, { p, k, ms, n, color }) => spread(s, n, ms, (i, t) => {
    const x = b.from.x + 60 * k * b.way + (p.x - b.from.x - 60 * k * b.way) * t
    each(3, () => s.add('shard', { x: x + rand(-16, 16) * k, y: b.floor, z: rand(-40, 90) }, color(i), { vy: rand(-560, -240) * k, vx: rand(-60, 60), g: 1700, life: 700, size: rand(10, 26) * k, spin: rand(-9, 9), lit: false }))
    s.add('line', { x, y: b.floor }, '#ffb35c', { points: [{ x: x - 24 * k, y: b.floor, z: 50 }, { x: x + 24 * k, y: b.floor + rand(-6, 6), z: 50 }], size: 5 * k, life: 620 })
  }), { color: 'steel' }),
  stream: travel(520, 30, (s, b, { p, k, ms, n, color, text }) => {
    const marks = letters(text)
    spread(s, n, ms * 0.55, (i) => {
      const a = { ...hand(b, k), y: b.from.y + rand(-34, 26) * k, z: rand(0, 90) }
      s.add('glyph', a, color(i), { ...aim(a, { x: p.x, y: p.y + rand(-46, 46) * k }, ms * 0.45), text: marks[i % marks.length], size: rand(18, 32) * k })
    })
  }, { text: '0 1' }),
  tornado: travel(760, 90, (s, b, { p, k, ms, n, color }) => spread(s, n, ms, (i, t) => {
    const h = Math.random()
    s.add('ring', { x: b.from.x + (p.x - b.from.x) * Math.min(1, t * 1.1) + Math.sin(i / 3) * 12 * k, y: b.floor - h * 230 * k }, color(i), { size: (10 + h * 66) * k, grow: 26 * k, life: 260, turn: 0.22 })
  })),
  bounce: travel(620, 4, (s, b, { p, k, ms, n, color }) => {
    const step = ms / n
    each(n, (i) => s.after(i * step, () => {
      const [x, to] = [i, i + 1].map((j) => b.from.x + (p.x - b.from.x) * j / n) as [number, number]
      const a = { x, y: b.floor - 16 * k, z: 60 }
      s.add('dot', a, color(i), { ...aim(a, { x: to, y: b.floor - 16 * k }, step, 5200 * k), size: 27 * k })
      s.ring({ x, y: b.floor }, color(i), 70 * k, 300, 0.22)
    }))
  }),
  fork: travel(260, 3, (s, b, { p, k, ms, n, color }) => {
    const [a, mid] = [hand(b, k), { x: (b.from.x + p.x) / 2, y: b.from.y, z: 40 }]
    s.after(ms * 0.2, () => s.ray(a, mid, color(0), 13 * k, 420))
    each(n, (i, t) => s.after(ms * 0.55 + i * 34, () => { const end = { x: p.x + 30 * k * b.way, y: p.y + (t - 0.5) * 210 * k, z: 40 }; s.ray(mid, end, color(i), 9 * k, 400); s.burst(end, color(i), 7, 420) }))
  }),

  // The blow lands
  blast: payoff(520, 40, (s, b, { p, k, n, color }) => {
    s.add('glow', p, color(0), { size: 90 * k, grow: 190 * k, life: 420 })
    each(16, (i) => s.add('smoke', { x: p.x, y: p.y, z: rand(-60, 90) }, color(2 + i), { vx: rand(-430, 430) * k, vy: rand(-380, 180) * k, drag: 0.88, life: rand(420, 900), size: 26 * k, grow: 74 * k, lit: i % 3 === 0 }))
    s.burst(p, color(1), n, 1100 * k, b.way * 0.4)
    s.shake(0.8)
  }, { color: 'fire' }),
  shockwave: payoff(640, 4, (s, b, { p, k, n, color }) => each(n, (i) => s.after(i * 80, () => s.ring({ x: p.x, y: b.floor }, i % 2 ? '#fff' : color(i), (300 + i * 130) * k, 660, 0.2)))),
  slash: payoff(360, 2, (s, _, { p, k, n, color }) => each(n, (i) => s.after(i * 62, () => {
    const a = n === 2 ? (i ? 0.7 : -0.7) : rand(-1.2, 1.2)
    const d = 150 * k
    s.ray({ x: p.x - Math.cos(a) * d, y: p.y - Math.sin(a) * d, z: 120 }, { x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, z: 120 }, color(i), 9 * k, 230)
  }))),
  shatter: payoff(700, 34, (s, b, { p, k, n, color }) => each(n, (i) => s.add('shard', { x: p.x + rand(-46, 46) * k, y: p.y + rand(-60, 50) * k, z: rand(0, 120) }, color(i), { vx: rand(-520, 520) * k, vy: rand(-620, 40) * k, g: 1500, life: rand(700, 1300), size: rand(8, 24) * k, spin: rand(-12, 12), flip: rand(-9, 9), floor: b.floor - 4, bounce: 0.4 })), { color: 'ice' }),
  pillar: payoff(760, 7, (s, b, { p, k, ms, n, color }) => {
    each(n, (i, t) => s.add('line', p, color(i), { points: [{ x: p.x + (t - 0.5) * 110 * k, y: b.floor, z: 20 }, { x: p.x + (t - 0.5) * 110 * k, y: -40, z: 20 }], size: (i === 3 ? 26 : 11) * k, life: ms - Math.abs(t - 0.5) * 300 }))
    spread(s, 26, ms * 0.7, (i) => s.add('spark', { x: p.x + rand(-60, 60) * k, y: b.floor, z: 40 }, color(i), { vy: -rand(500, 1100) * k, life: 420, size: 5 * k }))
  }, { at: 'floor' }),
  spikes: payoff(560, 7, (s, b, { p, k, n, color, shape }) => each(n, (i) => s.after(i * 38, () => {
    const x = p.x + (i - (n - 1) / 2) * 42 * k
    thing(s, shape, { x, y: b.floor - 30 * k, z: (i % 3) * 40 - 20 }, color(i), 78 * k, { vy: -70 * k, drag: 0.85, life: 780, flip: 1 })
    s.dust({ x, y: b.floor }, 2)
  })), { shape: 'cone', color: 'steel' }),
  implode: payoff(620, 60, (s, _, { p, k, ms, n, color }) => {
    s.add('glow', p, '#05030c', { size: 50 * k, grow: 80 * k, life: ms + 120, lit: false })
    each(4, (i) => s.after(i * 90, () => s.add('ring', p, color(i), { size: 210 * k, grow: -200 * k, life: 380, turn: 0.6 })))
    spread(s, n, ms * 0.6, (i) => { const a = rand(0, TAU); const d = 230 * k; s.add('spark', { x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d }, color(i), { vx: -Math.cos(a) * d * 3.2, vy: -Math.sin(a) * d * 3.2, life: 300, size: 4 * k }) })
    s.after(ms, () => { s.ring(p, '#fff', 380 * k, 420); s.shake(0.5) })
  }, { color: 'void' }),
  freeze: payoff(900, 9, (s, _, { p, k, ms, n, color }) => {
    each(n, (i) => s.after(i * 26, () => { const a = (i / n) * TAU; thing(s, 'gem', { x: p.x + Math.cos(a) * 66 * k, y: p.y + Math.sin(a) * 62 * k, z: 70 + (i % 3) * 20 }, color(i), rand(44, 76) * k, { life: ms + i * 30, turn: a + Math.PI / 2 }) }))
    s.add('glow', p, color(1), { size: 130 * k, life: ms })
  }, { color: 'ice' }),
  burn: payoff(1100, 70, (s, _, { p, k, ms, n, color }) => spread(s, n, ms, (i, t) => s.add('dot', { x: p.x + rand(-64, 64) * k, y: p.y + rand(-20, 80) * k, z: rand(20, 80) }, color(i), { vy: -rand(120, 330) * k, vx: rand(-30, 30), life: rand(260, 560), size: rand(9, 24) * k * (1 - t * 0.6), grow: -8 })), { color: 'fire' }),
  zap: payoff(420, 2, (s, b, { p, k, n, color }) => each(n, (i) => s.after(i * 110, () => {
    s.lightning({ x: p.x + rand(-60, 60) * k, y: -10 }, { x: p.x, y: b.floor }, color(i))
    s.ring({ x: p.x, y: b.floor }, color(1), 240 * k, 500, 0.22)
    s.burst({ x: p.x, y: b.floor }, color(1), 20, 720 * k)
  })), { color: 'gold' }),
  stamp: payoff(900, 1, (s, _, { p, k, ms, color, text }) => {
    const size = Math.min(92, 520 / Math.max(4, text.length)) * k
    s.add('glyph', { x: p.x, y: p.y, z: 130 }, color(1), { text: text.replaceAll('_', ' '), size: size * 2.6, grow: -size * 1.6 * 8, life: 118, turn: -0.12 })
    s.after(110, () => { s.add('glyph', { x: p.x, y: p.y, z: 130 }, color(1), { text: text.replaceAll('_', ' '), size, grow: size * 0.12, life: ms, turn: -0.12, lit: false }); s.ring(p, color(0), 150 * k, 300) })
  }, { text: 'OK', color: 'white' }),
  fireworks: payoff(900, 4, (s, b, { p, k, ms, n, color }) => spread(s, n, ms * 0.7, (i) => {
    const top = { x: p.x + (i - (n - 1) / 2) * 90 * k, y: p.y - rand(120, 210) * k, z: rand(-80, 60) }
    s.ray({ x: top.x, y: b.floor }, top, color(i), 3 * k, 220)
    s.after(140, () => each(30, (j) => { const a = (j / 30) * TAU; s.add('spark', top, color(i), { vx: Math.cos(a) * 330 * k, vy: Math.sin(a) * 330 * k, g: 260, drag: 0.94, life: 760, size: 4 * k }) }))
  })),
  splash: payoff(620, 36, (s, b, { p, k, n, color }) => each(n, (i) => s.add('dot', { x: p.x, y: p.y, z: rand(0, 90) }, color(i), { vx: rand(-420, 420) * k, vy: rand(-640, -120) * k, g: 1800, life: rand(500, 900), size: rand(6, 17) * k, floor: b.floor, bounce: 0, lit: false })), { color: 'sky' }),
  fountain: payoff(700, 14, (s, b, { p, k, ms, n, color, shape }) => spread(s, n, ms * 0.5, (i) => thing(s, shape, { x: p.x, y: p.y - 20 * k, z: 40 }, color(i), rand(28, 44) * k, { vx: rand(-330, 330) * k, vy: rand(-920, -560) * k, vz: rand(-60, 160), g: 1900, spin: rand(-9, 9), flip: rand(4, 12), floor: b.floor - 12 * k, bounce: 0.45, life: 1500 })), { shape: 'star', color: 'gold' }),
  dizzy: payoff(1200, 5, (s, _, { p, k, ms, n, color, shape }) => spread(s, 40, ms, (step) => each(n, (i) => {
    const a = (i / n) * TAU + step * 0.3
    thing(s, shape, { x: p.x + Math.cos(a) * 78 * k, y: p.y - 108 * k, z: Math.sin(a) * 78 * k }, color(i), 26 * k, { life: 126, age: 90, turn: a })
  })), { shape: 'star', color: 'gold' }),
  cage: payoff(1000, 7, (s, b, { p, k, ms, n, color }) => each(n, (i, t) => s.after(i * 34, () => {
    const x = p.x + (t - 0.5) * 176 * k
    s.add('line', p, color(i), { points: [{ x, y: p.y - 100 * k, z: 110 }, { x, y: b.floor, z: 110 }], size: 9 * k, life: ms, lit: false })
    if (!i || i === n - 1) s.add('line', p, color(i), { points: [{ x: p.x - 92 * k, y: i ? b.floor : p.y - 100 * k, z: 112 }, { x: p.x + 92 * k, y: i ? b.floor : p.y - 100 * k, z: 112 }], size: 12 * k, life: ms, lit: false })
  })), { color: 'steel' }),
  press: payoff(520, 1, (s, _, { p, k, ms, n, color, shape }) => each(n, (i) => s.after(i * 230, () => {
    for (const side of [-1, 1]) thing(s, shape, { x: p.x + side * 240 * k, y: p.y, z: 30 }, color(1), 130 * k, { vx: -side * 1500 * k, drag: 0.855, life: ms })
    s.after(110, () => { s.burst(p, '#ffe9b0', 14, 520 * k); s.shake(0.4) })
  })), { shape: 'box', color: 'steel' }),
  sweep: payoff(520, 60, (s, b, { p, k, ms, n, color }) => spread(s, n, ms, (i) => {
    const a = i * 0.42
    s.add('dot', { x: p.x - b.way * 60 * k + Math.cos(a) * (30 + i * 2.4) * k, y: b.floor - i * 2.6 * k, z: Math.sin(a) * 80 }, color(i), { vx: -Math.sin(a) * 260 * k, vy: -40, drag: 0.95, life: 520, size: 5 * k })
  })),
  bubbles: payoff(1000, 18, (s, _, { p, k, ms, n, color }) => spread(s, n, ms * 0.6, (i) => {
    const [x, size] = [p.x + rand(-60, 60) * k, rand(9, 26) * k]
    s.add('ring', { x, y: p.y + 40 * k, z: rand(20, 90) }, color(i), { vy: -rand(120, 240) * k, vx: rand(-30, 30), size, life: 780 })
    s.after(760, () => s.ring({ x, y: p.y - 100 * k }, '#fff', size, 150))
  }), { color: 'sky' }),
  ripple: payoff(700, 2, (s, _, { p, k, n, color }) => {
    s.ripple?.(p, Math.min(1, 0.75 * k))
    each(n, (i) => s.after(i * 90, () => s.add('ring', p, color(i), { size: 20 * k, grow: 520 * k, life: 640 })))
  }, { color: 'white' }),
  crater: payoff(800, 26, (s, b, { p, k, n, color }) => {
    // The floor opens. What was under it was hot.
    each(9, (i) => {
      const a = (i / 9) * TAU + rand(-0.2, 0.2)
      const points = [{ x: p.x, y: b.floor - 2, z: 0 }]
      for (let j = 1; j < 5; j++) points.push({ x: p.x + (Math.cos(a) * j * 46 + rand(-14, 14)) * k, y: b.floor - 2, z: (Math.sin(a) * j * 46 + rand(-14, 14)) * k })
      s.add('path', p, color(2), { points, size: 7 * k, life: 900 })
    })
    each(n, (i) => s.add('shard', { x: p.x + rand(-60, 60) * k, y: b.floor, z: rand(-60, 120) }, i % 3 ? '#6f6784' : color(1), { vx: rand(-460, 460) * k, vy: -rand(420, 1150) * k, g: 2100, life: rand(700, 1200), size: rand(10, 30) * k, spin: rand(-9, 9), flip: rand(-9, 9), floor: b.floor - 4, bounce: 0.35, lit: false }))
    s.dust({ x: p.x, y: b.floor }, 18, 2.4)
    s.shake(1)
  }, { at: 'floor', color: 'fire' }),

  // The whole room
  dark: mood(1100, 1, (s, _, { ms }) => s.add('veil', { x: 0, y: 0 }, '#05030f', { size: 0.72, life: ms, lit: false })),
  tint: mood(900, 1, (s, _, { ms, color }) => s.add('veil', { x: 0, y: 0 }, color(1), { size: 0.42, life: ms, lit: false })),
  embers: mood(1300, 44, (s, _, { k, ms, n, color }) => spread(s, n, ms * 0.7, (i) => s.add('dot', { x: rand(0, s.wide), y: s.tall, z: rand(-160, 180) }, color(i), { vy: -rand(140, 340), vx: rand(-60, 60), life: rand(900, 1700), size: rand(3, 7) * k })), { color: 'fire' }),
  snow: mood(1300, 60, (s, _, { k, ms, n, color }) => spread(s, n, ms * 0.6, (i) => s.add('dot', { x: rand(0, s.wide), y: -8, z: rand(-160, 200) }, color(i), { vy: rand(180, 420), vx: rand(-110, 20), life: 1700, size: rand(4, 11) * k, lit: i % 2 === 0 })), { color: 'ice' }),
  coderain: mood(1000, 60, (s, _, { k, ms, n, color, text }) => {
    const marks = letters(text)
    spread(s, n, ms * 0.7, (i) => s.add('glyph', { x: (i * 0.618 % 1) * s.wide, y: rand(-20, s.tall * 0.3), z: -190 }, color(i), { text: any(marks), vy: rand(300, 520), life: 900, size: rand(16, 28) * k }))
  }, { text: '0 1 { } ; = +', color: 'toxic' }),
  grid: mood(900, 9, (s, b, { k, ms, n, color }) => {
    each(n, (i) => s.after(i * 26, () => s.add('line', { x: 0, y: b.floor }, color(i), { points: [{ x: 0, y: b.floor - 2, z: (i - n / 2) * 60 }, { x: s.wide, y: b.floor - 2, z: (i - n / 2) * 60 }], size: 2.4 * k, life: ms })))
    each(14, (i, t) => s.after(i * 22, () => s.add('line', { x: 0, y: b.floor }, color(i), { points: [{ x: t * s.wide, y: b.floor - 2, z: -300 }, { x: t * s.wide, y: b.floor - 2, z: 260 }], size: 2.4 * k, life: ms })))
  }, { color: 'sky' }),
  quake: mood(620, 1, (s, b, { p, k, ms }) => { s.shake(1, ms); each(5, () => s.dust({ x: p.x + rand(-1, 1) * s.wide * 0.4, y: b.floor }, 4 * k)) }),
  slowmo: mood(520, 1, (s, _, { p, k, ms, color }) => { s.slow(ms, 0.3); s.ring(p, color(0), 420 * k, 380) }),
  speedlines: mood(560, 40, (s, b, { k, ms, n, color }) => spread(s, n, ms, (i) => s.add('spark', { x: b.way > 0 ? -20 : s.wide + 20, y: rand(0.15, 0.95) * s.tall, z: rand(-180, 200) }, color(i), { vx: b.way * rand(2600, 4200), life: 420, size: rand(2, 6) * k }))),
  /** The stars get long. Everybody is going somewhere, very fast. */
  warp: mood(1100, 170, (s, _, { p, k, ms, n, color }) => spread(s, n, ms * 0.8, (i) => {
    const a = rand(0, TAU)
    const [cx, cy, d] = [s.wide / 2, s.tall * 0.45, rand(30, 190) * k]
    s.add('spark', { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, z: -220 + (p.z ?? 0) }, color(i), { vx: Math.cos(a) * rand(500, 1300), vy: Math.sin(a) * rand(400, 900), vz: 260, drag: 1.02, life: 760, size: rand(3, 9) * k })
  }), { color: 'sky' }),
  /** Curtains of light, far behind everybody. */
  aurora: mood(1500, 2, (s, _, { k, ms, n, color }) => spread(s, 18, ms, (step) => each(n, (row) => each(5, (i) => {
    // One wave, drawn again and again a little higher, and wider and paler every time.
    const points = Array.from({ length: 15 }, (__, j) => ({ x: (j / 14 * 1.16 - 0.08) * s.wide, y: s.tall * (0.34 - 0.1 * row) + Math.sin(j * 0.75 + row * 2.4 + step * 0.13) * 30 * k - i * i * 4.2 * k, z: -235 - row * 15 - i }))
    s.add('path', { x: 0, y: 0 }, color(row + (i >> 1)), { points, size: (4 + i * 5) * k, life: ms / 18 + 150, age: 40 })
  }))), { color: 'aurora' }),
  /** A mirror ball nobody hung up. The spots wander, and not one of them blinks. */
  disco: mood(1500, 26, (s, b, { k, ms, n, color }) => each(n, (i) => {
    const floor = i % 2 === 0
    s.add('dot', { x: rand(-0.1, 1) * s.wide, y: floor ? b.floor - 2 : rand(0.1, 0.6) * s.tall, z: floor ? rand(-120, 200) : -210 }, color(i), { vx: (i % 4 < 2 ? 1 : -1) * rand(70, 190), life: ms * rand(0.8, 1.1), size: rand(14, 30) * k })
  }), { color: 'rainbow' }),
  petals: mood(1500, 46, (s, b, { k, ms, n, color }) => spread(s, n, ms * 0.6, (i) => s.add('paper', { x: rand(-0.1, 1) * s.wide, y: -12, z: rand(-160, 220) }, color(i), { vx: b.way * rand(40, 200), vy: rand(110, 260), g: 30, drag: 0.995, life: rand(1500, 2300), size: rand(7, 14) * k, spin: rand(-3, 3), turn: rand(0, 6), lit: false })), { color: 'pink' }),
  /** It comes up from the floor and covers the shoes. */
  fog: mood(1500, 44, (s, b, { k, ms, n, color }) => spread(s, n, ms * 0.5, (i) => s.add('smoke', { x: rand(-0.05, 1.05) * s.wide, y: b.floor - rand(0, 26) * k, z: rand(-180, 200) }, color(i), { vx: b.way * rand(20, 110), vy: -rand(4, 26), life: rand(1300, 2100), size: rand(30, 60) * k, grow: 70 * k, lit: false })), { color: 'steel' }),
} satisfies Record<string, Effect>
export type EffectName = keyof typeof EFFECTS

/** One effect of a move, with its time in milliseconds from the start of the round. */
export interface Cue { name: EffectName; at: number; ms: number; size: number; n: number; place: Place; color: string; text: string; shape: string }
const PLACES: Place[] = ['me', 'them', 'mid', 'sky', 'feet', 'floor']

function read(word: string): Partial<Cue> & { name: EffectName; times: number; gap: number } {
  const [name = '', ...rest] = word.trim().split(/\s+(?=x\d|\w+=)/)
  const effect = (EFFECTS as Record<string, Effect>)[name]
  if (!effect) throw new Error(`No effect called ${name || 'nothing'}. There is ${Object.keys(EFFECTS).join(', ')}`)
  const out = { name: name as EffectName, times: 1, gap: 100, place: effect.at, ms: effect.ms, n: effect.n, size: 1, color: effect.color ?? 'own', text: effect.text ?? '', shape: effect.shape ?? '' }
  for (const part of rest) {
    const again = /^x(\d+)(?:\/(\d+))?$/.exec(part)
    if (again) {
      out.times = Number(again[1])
      out.gap = Number(again[2] ?? 100)
      continue
    }
    const cut = part.indexOf('=')
    const [key, value] = [part.slice(0, cut), part.slice(cut + 1)]
    if (key === 'at' && PLACES.includes(value as Place)) out.place = value as Place
    else if ((key === 'n' || key === 'size' || key === 'ms') && Number(value) > 0) out[key] = Number(value)
    else if (key === 'color' && (value === 'own' || value === 'rival' || value in COLORS || value.startsWith('#'))) out.color = value
    else if ((key === 'text' || key === 'shape') && value) out[key] = value
    else throw new Error(`${name} does not understand ${part}. It takes at, color, size, n, ms, text and shape`)
  }
  return out
}

/**
 * Turns the lines of a move into cues. `>` means then, `+` means at the same time, `$name` is a combo, and
 * `@land+200` at the start of a line sets its time. Without one, whatever flies or lands is timed so it hits with the last blow.
 */
export function direct(lines: string[], combos: Record<string, string>, lands: number[], ms: number): Cue[] {
  const first = lands[0] ?? ms * 0.4
  const last = lands.at(-1) ?? first
  const anchors: Record<string, number> = { start: 0, first, land: last, end: ms }
  return lines.flatMap((line) => {
    const [, anchor, shift, rest] = /^\s*(?:@(\w+)([+-]\d+)?\s+)?(.*)$/.exec(line)!
    if (anchor && !(anchor in anchors)) throw new Error(`@${anchor} is not a moment. There is ${Object.keys(anchors).join(', ')}`)
    const open = rest!.replace(/\$(\w+)/g, (_, name: string) => {
      if (!combos[name]) throw new Error(`No combo called ${name}. There is ${Object.keys(combos).join(', ')}`)
      return combos[name]
    })
    const steps = open.split(/\s+>\s+/).map((step) => step.split(/\s+\+\s+/).map(read))
    const role = (step: typeof steps[number]) => step.map(({ name }) => EFFECTS[name].role)
    const long = (step: typeof steps[number]) => Math.max(...step.map((e) => e.ms!))
    // Everything up to the hit has to fit in before it.
    let hits = steps.findIndex((step) => role(step).includes('payoff'))
    if (hits < 0) hits = steps.findLastIndex((step) => role(step).includes('travel')) + 1
    const before = steps.slice(0, hits).reduce((sum, step) => sum + long(step), 0)
    const quick = anchor || !before ? 1 : Math.min(1, last / before)
    let at = anchor ? anchors[anchor]! + Number(shift ?? 0) : hits || role(steps[0]!).includes('payoff') ? last - before * quick : 0
    return steps.flatMap((step, i) => {
      const [start, pace] = [Math.max(0, at), i < hits ? quick : 1]
      at += long(step) * pace
      return step.flatMap(({ times, gap, ...e }) => Array.from({ length: times }, (_, j): Cue => ({ ...e as Cue, ms: e.ms! * pace, at: start + j * gap })))
    })
  })
}

/** The effects that belong to the movement itself. They come with the move, whatever its own script says. */
export const flair = (clip: Clip): Cue[] => (clip.fx ?? []).map(({ at, ms, line }) => {
  const { times: _, gap: __, ...cue } = read(line)
  return { ...cue as Cue, at, ms }
})

/** Plays the cues of one round. */
export function perform(room: Room, cues: Cue[], b: Blow) {
  const own = [b.color, '#ffffff', b.color]
  for (const cue of cues) {
    const k = cue.size * (b.scale ?? 1)
    const spots: Record<Place, Spot> = {
      me: b.from, them: b.to, mid: { x: (b.from.x + b.to.x) / 2, y: b.to.y }, sky: { x: b.to.x, y: b.to.y - 150 * (b.scale ?? 1) }, feet: { x: b.from.x, y: b.floor }, floor: { x: b.to.x, y: b.floor },
    }
    const shades = cue.color === 'own' ? own : cue.color === 'rival' ? [b.rival ?? '#fff'] : COLORS[cue.color] ?? [cue.color]
    room.after(cue.at, () => (EFFECTS[cue.name] as Effect).draw(room, b, { p: spots[cue.place], ms: cue.ms, k, n: cue.n, text: cue.text, shape: cue.shape, color: (i = 0) => shades[Math.round(i) % shades.length]! }))
  }
}
