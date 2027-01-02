import type { Dice } from './clip'

/**
 * How big a round looks follows from how big the win was. Of ten rounds over all fights, about four are a normal attack without effects,
 * three a normal one with a little light, two a big win with the close-up, and one fills the whole page.
 * Only that last one needs luck, and there is never more than one in a fight.
 */
export const ULTIMATES = ['starfall', 'thunder', 'quake', 'void'] as const
export type Ultimate = (typeof ULTIMATES)[number]
/** How often the biggest win fills the page, in fights where somebody won big. */
export const ODDS = 0.78
/** From the blow to the moment the page is its old self again. */
export const STRIKE_MS = 2700
/** What a normal attack brings along, by how hard it is. The weak ones only get a few sparks. */
export const lights = (power: number) => (power >= 0.5 ? ['blast size=0.5'] : [])

/** Which round of a fight fills the page, if any, and how. `size` is how big each win was, and 0 where nobody won big. */
export function plan(size: number[], roll: Dice = Math.random): (Ultimate | null)[] {
  const most = Math.max(...size)
  const last = most > 0 && roll() < ODDS ? size.indexOf(most) : -1
  const kind = ULTIMATES[Math.floor(roll() * ULTIMATES.length)]!
  return size.map((_, i) => (i === last ? kind : null))
}

/** A piece of the page and where the blow landed, both in pixels of the window. */
export interface Piece { x: number; y: number; width: number; height: number }
export interface Throw { frames: Keyframe[]; delay: number; ms: number }
/** Further than this nothing moves, in pixels. A page that flies about makes people dizzy. */
export const NUDGE = 7

/**
 * How one piece of the page feels the blow: one soft nudge, away from it or towards the hole, and back. It never turns and never shakes.
 * Nothing is written into the element: when the animation is over, or cancelled, it is exactly as before.
 */
export function nudge(kind: Ultimate, p: Piece, at: { x: number; y: number }, reach: number): Throw {
  const [dx, dy] = [p.x + p.width / 2 - at.x, p.y + p.height / 2 - at.y]
  const far = Math.hypot(dx, dy)
  const [ux, uy] = far > 1 ? [dx / far, dy / far] : [0, -1]
  const size = NUDGE * Math.max(0.25, 1 - far / Math.max(1, reach)) * (kind === 'void' ? -1 : 1)
  const rest = { transform: 'translate(0px,0px)' }
  return { delay: Math.min(400, far * 0.3), ms: 1100, frames: [rest, { transform: `translate(${(ux * size).toFixed(1)}px,${(uy * size).toFixed(1)}px)`, offset: 0.25, easing: 'ease-in-out' }, rest] }
}
