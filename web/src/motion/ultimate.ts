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
  crack: ['quake', 'spikes', 'crater', 'pillar', 'crack'],
  /** Lightning jumps from there to the panels. */
  bolt: ['zap', 'static', 'chain', 'fork'],
  /** Long cuts, and the two halves slip a little. */
  cut: ['slash', 'sweep', 'boomerang', 'whip', 'snake', 'crescent'],
  /** It burns its way out from there. */
  fire: ['burn', 'fireball', 'embers', 'surge'],
  /** Ice grows over everything. */
  frost: ['freeze', 'snow', 'shell'],
  /** Like a stone in a pond. */
  wave: ['wave', 'splash', 'bubbles', 'ripple', 'tornado', 'gale'],
  /** Light and letters bend towards a hole. */
  void: ['implode', 'dark', 'eclipse', 'warp'],
  /** Whatever broke or was thrown flies out and hits the page. */
  shards: ['shatter', 'fountain', 'fireworks', 'volley'],
  /** Fewer and bigger pixels, until somebody finds the other ones again. */
  pixel: ['glitch', 'coderain', 'grid', 'swarm'],
  /** It was only wallpaper. It comes off in strips, and there are bricks behind it. */
  peel: ['scroll', 'throw', 'clones', 'petals'],
  /** It gets soft and runs down. */
  melt: ['laser', 'stream', 'steam', 'rain'],
  /** It was a sheet of metal, and somebody hit it. */
  dent: ['press', 'drop', 'roller', 'bounce', 'cage'],
} satisfies Record<string, EffectName[]>
export type Ultimate = keyof typeof DOES
export const ULTIMATES = Object.keys(DOES) as Ultimate[]
const SLAMS = /\b(hammer|slamdown|corkscrew|axekick|cannonball|smite|ground|stomp|shadowdrop|headbutt|dropkick|bash)\b/
const SWINGS = /\b(\w*kick|roundhouse|cyclone|lariat|hook)\b/

/** How a move breaks out of the ring, in which colour, and how far: 1 to 1.4, by luck. */
export interface Breakout { name: Ultimate; color: string; size: number }
/** Everything this move can do to the page, read off the move itself, so the page is hit by the same thing as the fighter. Without such an effect it is the blow. */
export function ways({ script, fx }: { script: string; fx: string[] }, combos: Record<string, string>): Omit<Breakout, 'size'>[] {
  const all = new Map<Ultimate, string>()
  for (const { name, color } of direct(fx, combos, [], 0)) {
    const kind = ULTIMATES.find((k) => (DOES[k] as string[]).includes(name))
    if (kind) all.set(kind, color)
  }
  if (!all.size) all.set(SLAMS.test(script) ? 'crack' : SWINGS.test(script) ? 'cut' : 'wave', 'own')
  return [...all].map(([name, color]) => ({ name, color }))
}
/** One of them, by luck, so the same move does not break the page the same way every time. */
export function breakout(move: { script: string; fx: string[] }, combos: Record<string, string>, roll: Dice = Math.random): Breakout {
  const size = 1 + roll() * 0.4
  const all = ways(move, combos)
  return { ...all[Math.floor(roll() * all.length)]!, size }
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
/** How far from the blow the page feels it, for a stage this wide. It spills over the edge of the ring, and the rest of the page stands still. */
export const spill = (stage: number, size: number) => Math.min(700, Math.max(200, stage * 0.5 * size))

/** Nothing moves further than this, in pixels and degrees. Only what is next to the blow moves at all: a page that flies about makes people dizzy. */
export const SHOVE = 26
export const TILT = 6
/** Where a panel is for a moment after the blow: pushed aside, and a little askew. */
export interface Knock { box: Piece; x: number; y: number; turn: number; /** Milliseconds until the blow gets there. */ delay: number }
export const KNOCK_MS = 1500
/** How hard each kind pushes the panels. Below 0 it pulls. The others do something else to them: burn them, freeze them, cut their power. */
const PUSH: Record<Ultimate, number> = { crack: 0, bolt: 0, cut: 0, fire: 0, frost: 0, wave: 0.4, void: -1, shards: 1, pixel: 0, peel: 0, melt: 0, dent: -0.4 }
export function knock(kind: Ultimate, box: Piece, at: { x: number; y: number }, reach: number): Knock {
  const [dx, dy] = [box.x + box.width / 2 - at.x, box.y + box.height / 2 - at.y]
  const far = Math.hypot(dx, dy)
  const long = Math.max(box.width, box.height, 1)
  // The nearest get most of it, and something big is heavy.
  const hard = Math.max(0, 1 - far / reach) ** 0.7 * Math.min(1, 320 / long)
  const push = (SHOVE * hard * PUSH[kind]) / Math.max(1, far)
  const turn = Math.min(TILT, (36 / long) * (180 / Math.PI)) * hard * PUSH[kind] * (dx * dy < 0 ? -1 : 1)
  return { box, x: dx * push, y: dy * push, turn, delay: (far / (reach * 3)) * 1000 }
}
/** The same for a real panel. Nothing is written into the element: when the animation is over, or cancelled, it is exactly as before. */
export function shove({ x, y, turn, delay }: Knock): Throw {
  const rest = { transform: 'translate(0px,0px) rotate(0deg)' }
  const out = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg)`
  return { delay, ms: KNOCK_MS, frames: [rest, { transform: out, offset: 0.1 }, { transform: out, offset: 0.56, easing: 'ease-in-out' }, rest] }
}
