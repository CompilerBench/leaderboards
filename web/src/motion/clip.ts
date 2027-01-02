/**
 * Movement you can add together.
 * A clip moves some channels over time. Put clips one after another with seq, on top of each other with both.
 * Every channel rests at 0, so a clip only has to mention what it moves.
 */
export type Channel =
  | 'x' /** 0 is home, 1 is within reach of the opponent, below 0 is backwards */
  | 'near' /** how many widths nearer to the opponent it stands when x is 1, so that a blow touches and does not go through */
  | 'y' /** height in rem */
  | 'rot' /** turn around the middle, forwards is positive, in degrees */
  | 'turn' /** around itself, like on ice, in degrees */
  | 'lean' /** tilt around the feet, forwards is positive, in degrees */
  | 'sx' | 'sy' /** extra width and height: 0.2 is 20% bigger */
  | 'uf' | 'lf' | 'ub' | 'lb' /** front arm, front forearm, back arm, back forearm */
  | 'tf' | 'sf' | 'tb' | 'sb' /** front thigh, front shin, back thigh, back shin */
  | 'glove' /** extra size of the front fist */
  | 'af' | 'ab' | 'leg' /** how much longer the front arm, the back arm and both legs are than usual: 0.4 is 40% */
  | 'fade' /** 1 is invisible */
  | 'hue'
export type Pose = Partial<Record<Channel, number>>
export type Ease = 'in' | 'out' | 'both' | 'flat' | 'back'
interface Key { at: number; v: number; ease: Ease }
export interface Clip {
  ms: number
  /** Moments when a blow connects. */
  lands: number[]
  keys: Partial<Record<Channel, Key[]>>
  /** Effects that belong to the movement itself, such as the light between two hands. Lines for motion/show.ts, and when they start. */
  fx?: { at: number; ms: number; line: string }[]
  /** What it does to the one who takes it, from that moment on. For throws, where both move as one. */
  take?: { at: number; clip: Clip }
}
export type Dice = () => number

const EASE: Record<Ease, (t: number) => number> = {
  flat: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - (1 - t) ** 3,
  both: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
}
const channels = (c: Clip) => Object.keys(c.keys) as Channel[]
const at = (c: Clip, ch: Channel, ms: number) => {
  let v = 0
  let from = 0
  for (const k of c.keys[ch] ?? []) {
    if (ms < k.at) return v + (k.v - v) * EASE[k.ease]((ms - from) / (k.at - from))
    v = k.v
    from = k.at
  }
  return v
}

export function to(pose: Pose, ms: number, ease: Ease = 'out'): Clip {
  return { ms, lands: [], keys: Object.fromEntries(Object.entries(pose).map(([ch, v]) => [ch, [{ at: ms, v, ease }]])) }
}
export const wait = (ms: number): Clip => ({ ms, lands: [], keys: {} })
/** Jumps to a pose without passing through anything on the way. */
export const snap = (pose: Pose) => to(pose, 0)
/** The end of this clip is where it connects. */
export const land = (c: Clip): Clip => ({ ...c, lands: [...c.lands, c.ms] })
/** Movement with an effect of its own. It lasts as long as the movement, whatever pace that gets. */
export const lit = (line: string, c: Clip): Clip => ({ ...c, fx: [{ at: 0, ms: c.ms, line }, ...(c.fx ?? [])] })
/** A throw: the other one does this from here on. */
export const grab = (victim: Clip, c: Clip): Clip => ({ ...c, take: { at: 0, clip: victim } })
/** What comes along with the movement, later or at another pace. */
const extras = (c: Clip, after: number, by = 1): Pick<Clip, 'fx' | 'take'> => ({
  ...(c.fx ? { fx: c.fx.map((f) => ({ ...f, at: f.at * by + after, ms: f.ms * by })) } : {}),
  ...(c.take ? { take: { at: c.take.at * by + after, clip: by === 1 ? c.take.clip : pace(c.take.clip, by) } } : {}),
})
function gather(out: Clip, more: Pick<Clip, 'fx' | 'take'>) {
  if (more.fx) out.fx = [...(out.fx ?? []), ...more.fx]
  if (more.take) out.take = more.take
}

export function seq(...clips: Clip[]): Clip {
  const out: Clip = { ms: 0, lands: [], keys: {} }
  for (const c of clips) {
    for (const ch of channels(c)) {
      const mine = (out.keys[ch] ??= [])
      // Stay put until this clip starts.
      if (out.ms) mine.push({ at: out.ms, v: mine.at(-1)?.v ?? 0, ease: 'flat' })
      mine.push(...c.keys[ch]!.map((k) => ({ ...k, at: k.at + out.ms })))
    }
    out.lands.push(...c.lands.map((ms) => ms + out.ms))
    gather(out, extras(c, out.ms))
    out.ms += c.ms
  }
  return out
}

/** Plays clips at the same time. If two move the same channel, the later one wins. */
export function both(...clips: Clip[]): Clip {
  const out: Clip = {
    ms: Math.max(...clips.map((c) => c.ms)),
    lands: [...new Set(clips.flatMap((c) => c.lands))].toSorted((a, b) => a - b),
    keys: Object.assign({}, ...clips.map((c) => c.keys)) as Clip['keys'],
  }
  for (const c of clips) gather(out, c)
  return out
}
export const times = (n: number, c: Clip) => seq(...Array.from({ length: n }, () => c))
/** Plays a clip faster or slower. */
export function pace(c: Clip, by: number): Clip {
  return {
    ...extras(c, 0, by),
    ms: c.ms * by,
    lands: c.lands.map((ms) => ms * by),
    keys: Object.fromEntries(channels(c).map((ch) => [ch, c.keys[ch]!.map((k) => ({ ...k, at: k.at * by }))])),
  }
}
/** Nobody throws the same punch twice. */
export function loosen(c: Clip, roll: Dice, by = 0.12): Clip {
  const loose = (v: number) => v * (1 + (roll() - 0.5) * by)
  const limbs: Channel[] = ['uf', 'lf', 'ub', 'lb', 'tf', 'sf', 'tb', 'sb', 'lean', 'y']
  return pace({ ...c, keys: { ...c.keys, ...Object.fromEntries(limbs.filter((ch) => c.keys[ch]).map((ch) => [ch, c.keys[ch]!.map((k) => ({ ...k, v: loose(k.v) }))])) } }, 1 + (roll() - 0.5) * by)
}
/** Everything back to rest. Whole turns are dropped, not unwound. */
export function settle(c: Clip, ms = 180): Clip {
  const end = sample(c, c.ms)
  const turned = end.rot || end.turn ? snap({ rot: (end.rot ?? 0) % 360, turn: (end.turn ?? 0) % 360 }) : wait(0)
  return seq(c, turned, to(Object.fromEntries(channels(c).map((ch) => [ch, 0])), ms, 'both'))
}
export const sample = (c: Clip, ms: number): Pose => Object.fromEntries(channels(c).map((ch) => [ch, at(c, ch, ms)]))
