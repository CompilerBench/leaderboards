import type { Dice } from './clip'

/**
 * Ultimates: a big win whose blow leaves the ring and hits the whole page. Which round gets one, and which one it is, is luck.
 * It never looks at a stat, and it only starts once the result is known.
 */
export const ULTIMATES = ['starfall', 'thunder', 'quake', 'void'] as const
export type Ultimate = (typeof ULTIMATES)[number]
/** One big round out of five. */
export const ODDS = 0.2
/** From the blow to the moment the page is its old self again. */
export const STRIKE_MS = 2700

/** The ultimate of one big round, or none. */
export const draw = (roll: Dice = Math.random): Ultimate | null => (roll() < ODDS ? ULTIMATES[Math.floor(roll() * ULTIMATES.length)]! : null)

/** A piece of the page and where the blow landed, both in pixels of the window. */
export interface Piece { x: number; y: number; width: number; height: number }
export interface Throw { frames: Keyframe[]; delay: number; ms: number }
const NONE = 'translate3d(0,0,0) rotate(0deg) scale(1)'
const put = (x: number, y: number, turn = 0, size = 1) => `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${turn.toFixed(2)}deg) scale(${size.toFixed(3)})`
/** A big panel must not swing as far as a small one. */
const light = (p: Piece) => Math.min(1, 260 / Math.max(p.width, p.height, 1)) ** 0.5

/**
 * How one piece of the page is thrown about. It starts where it stands and ends there. Nothing is written into the element:
 * when the animation is over, or cancelled, it is exactly as before.
 */
export function toss(kind: Ultimate, p: Piece, at: { x: number; y: number }, reach: number, roll: Dice = Math.random): Throw {
  const [dx, dy] = [p.x + p.width / 2 - at.x, p.y + p.height / 2 - at.y]
  const far = Math.hypot(dx, dy)
  const [ux, uy] = far > 1 ? [dx / far, dy / far] : [0, -1]
  const near = Math.max(0.25, 1 - far / Math.max(1, reach))
  const k = light(p) * (0.55 + 0.45 * near)
  const side = roll() < 0.5 ? -1 : 1
  const delay = Math.min(420, far * 0.32)
  const turn = side * (3 + roll() * 5) * k
  const rest = { transform: NONE }
  if (kind === 'quake') {
    // Up in the air, down with a knock, and it keeps trembling for a while.
    const up = 74 * k * (0.7 + roll() * 0.6)
    const shiver = Array.from({ length: 9 }, (_, i) => { const a = (1 - i / 9) * 9 * k; return { transform: put(a * (i % 2 ? 1 : -1), a * 0.7 * (i % 3 - 1), turn * 0.16 * (i % 2 ? 1 : -1)), offset: 0.48 + i * 0.05 } })
    return { delay, ms: STRIKE_MS - 500, frames: [rest, { transform: put(ux * 18 * k, -up, turn), offset: 0.13, easing: 'ease-in' }, { transform: put(ux * 12 * k, 8 * k, -turn * 0.5), offset: 0.27, easing: 'ease-out' }, { transform: put(0, -up * 0.34, turn * 0.5), offset: 0.36, easing: 'ease-in' }, { transform: put(0, 4 * k, -turn * 0.2), offset: 0.44 }, ...shiver, rest] }
  }
  if (kind === 'void') {
    // Pulled out of the page towards the hole, held there, and spat back out.
    const pull = Math.min(far * 0.3, 190) * (0.6 + 0.4 * near)
    return { delay: 0, ms: STRIKE_MS - 250, frames: [rest, { transform: put(-ux * pull * 0.5, -uy * pull * 0.5, side * 7 * k, 1 - 0.1 * near), offset: 0.26, easing: 'ease-in' }, { transform: put(-ux * pull, -uy * pull, side * 15 * k, 1 - 0.3 * near), offset: 0.52, easing: 'cubic-bezier(.1,.9,.3,1)' }, { transform: put(ux * 46 * k, uy * 46 * k, -side * 5 * k, 1.03), offset: 0.66, easing: 'ease-in-out' }, { transform: put(-ux * 12 * k, -uy * 12 * k, side * 1.4 * k), offset: 0.82, easing: 'ease-in-out' }, rest] }
  }
  // A blow from one point: away from it, and back on a spring.
  const push = (kind === 'thunder' ? 54 : 38) * k
  const wait = kind === 'starfall' ? 260 + roll() * 380 : delay * 0.6
  return { delay: wait, ms: STRIKE_MS - 800 - (kind === 'starfall' ? 260 : 0), frames: [rest, { transform: put(ux * push, uy * push, turn), offset: 0.1, easing: 'ease-in-out' }, { transform: put(-ux * push * 0.42, -uy * push * 0.42, -turn * 0.6), offset: 0.28, easing: 'ease-in-out' }, { transform: put(ux * push * 0.2, uy * push * 0.2, turn * 0.3), offset: 0.48, easing: 'ease-in-out' }, { transform: put(-ux * push * 0.07, -uy * push * 0.07, -turn * 0.1), offset: 0.7, easing: 'ease-in-out' }, rest] }
}

/** Before the blow the page can feel it coming. */
export function tremble(p: Piece, ms: number, roll: Dice = Math.random): Throw {
  const k = light(p)
  const n = Math.floor(ms / 70)
  return { delay: 0, ms, frames: [{ transform: NONE }, ...Array.from({ length: n }, (_, i) => { const a = 3.2 * k * ((i + 1) / n) ** 2; return { transform: put((roll() - 0.5) * 2 * a, (roll() - 0.5) * 2 * a, (roll() - 0.5) * 0.3 * k) } }), { transform: NONE }] }
}
