import type { Dice } from './clip'
import { direct } from './show'
import type { EffectName } from './show'

/**
 * How big a round looks follows from how big the win was. Of ten rounds over all fights, about four are a normal attack without effects,
 * three a normal one with a little light, two a big win with the close-up, and one breaks out of the ring:
 * what the move does to the other fighter, it also does to the page. Only that last one needs luck, and there is never more than one in a fight.
 */
/** What a move can do to the page when it breaks out of the ring, and the effects that say so. */
const DOES = {
  /** The page cracks from where the blow landed. */
  crack: ['quake', 'press', 'spikes', 'crater', 'roller', 'drop', 'pillar', 'bounce', 'crack'],
  /** Lightning jumps from there to the panels. */
  bolt: ['zap', 'static', 'chain'],
  /** Long cuts, and the two halves slip a little. */
  cut: ['slash', 'sweep', 'boomerang', 'whip', 'snake', 'crescent'],
  /** It burns its way out from there. */
  fire: ['burn', 'fireball', 'embers', 'laser', 'stream', 'steam', 'surge'],
  /** Ice grows over everything. */
  frost: ['freeze', 'snow'],
  /** Like a stone in a pond. */
  wave: ['wave', 'splash', 'bubbles', 'ripple', 'tornado', 'gale'],
  /** Light and letters bend towards a hole. */
  void: ['implode', 'dark', 'eclipse'],
  /** Whatever broke or was thrown flies out and hits the page. */
  shards: ['shatter', 'fountain', 'fireworks', 'volley', 'throw', 'swarm', 'cage', 'rain', 'fork'],
} satisfies Record<string, EffectName[]>
export type Ultimate = keyof typeof DOES
export const ULTIMATES = Object.keys(DOES) as Ultimate[]
const SLAMS = /\b(hammer|slamdown|corkscrew|axekick|cannonball|smite|ground|stomp|shadowdrop|headbutt|dropkick|bash)\b/
const SWINGS = /\b(\w*kick|roundhouse|cyclone|lariat|hook)\b/

/** How a move breaks out of the ring, and in which colour. */
export interface Breakout { name: Ultimate; color: string }
/** Read off the move itself, so the page is hit by the same thing as the fighter: the last of its effects that can do something to a page, or else the blow. */
export function breakout({ script, fx }: { script: string; fx: string[] }, combos: Record<string, string>): Breakout {
  for (const { name, color } of direct(fx, combos, [], 0).toReversed()) {
    const kind = ULTIMATES.find((k) => (DOES[k] as string[]).includes(name))
    if (kind) return { name: kind, color }
  }
  return { name: SLAMS.test(script) ? 'crack' : SWINGS.test(script) ? 'cut' : 'wave', color: 'own' }
}

/** How often the biggest win fills the page, in fights where somebody won big. */
export const ODDS = 0.78
/** From the blow to the moment the page is its old self again. */
export const STRIKE_MS = 2700
/** What a normal attack brings along, by how hard it is. The weak ones only get a few sparks. */
export const lights = (power: number) => (power >= 0.5 ? ['blast size=0.5'] : [])

/** Which round of a fight breaks out of the ring: the biggest win, or none (-1). `size` is how big each win was, and 0 where nobody won big. */
export function plan(size: number[], roll: Dice = Math.random): number {
  const most = Math.max(...size)
  return most > 0 && roll() < ODDS ? size.indexOf(most) : -1
}

/** A piece of the page and where the blow landed, both in pixels of the window. */
export interface Piece { x: number; y: number; width: number; height: number }
export interface Throw { frames: Keyframe[]; delay: number; ms: number }
/** Nothing moves further than this, in pixels. A page that flies about makes people dizzy. */
export const NUDGE = 5
/** How far from the blow the page feels it, for a stage this wide. It spills over the edge of the ring, and the rest of the page stands still. */
export const spill = (stage: number) => Math.min(540, Math.max(200, stage * 0.5))

/**
 * How one piece of the page feels the blow: one soft nudge, away from it or towards the hole, and back. It never turns and never shakes.
 * Nothing is written into the element: when the animation is over, or cancelled, it is exactly as before.
 */
export function nudge(kind: Ultimate, p: Piece, at: { x: number; y: number }, reach: number): Throw {
  const [dx, dy] = [p.x + p.width / 2 - at.x, p.y + p.height / 2 - at.y]
  const far = Math.hypot(dx, dy)
  const [ux, uy] = far > 1 ? [dx / far, dy / far] : [0, -1]
  const size = NUDGE * Math.max(0, 1 - far / Math.max(1, reach)) * (kind === 'void' ? -1 : 1)
  const rest = { transform: 'translate(0px,0px)' }
  return { delay: Math.min(400, far * 0.3), ms: 1100, frames: [rest, { transform: `translate(${(ux * size).toFixed(1)}px,${(uy * size).toFixed(1)}px)`, offset: 0.25, easing: 'ease-in-out' }, rest] }
}
