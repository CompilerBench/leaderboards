import { sample, seq, wait } from './clip'
import type { Channel, Clip, Pose } from './clip'
import { perform } from './moves'

const JOINTS: Channel[] = ['uf', 'lf', 'ub', 'lb', 'tf', 'sf', 'tb', 'sb']

/** Slow motion for the whole ring. 1 is normal. */
export const tempo = { speed: 1 }

/** Moves one fighter. It breathes and fidgets on its own, and plays clips on top of that. The drawing stays put while `hidden`, because a 3D one shows in its place. */
export function createPuppet(el: HTMLElement, way: 1 | -1, reach: () => number, body?: (p: Pose, distance: number) => void, hidden: () => boolean = () => false) {
  const art = el.querySelector<HTMLElement>('.art')!
  const joints = JOINTS.map((j) => [j, el.querySelector<SVGElement>(`.${j}`)!] as const)
  const glove = el.querySelector<SVGElement>('.lf .glove')!
  let clip: Clip | null = null
  let loop: Clip | null = null
  let held: Pose = {}
  let now = 0
  let breath = Math.random() * 2000
  let rest = 1500 + Math.random() * 3000
  let last = 0
  let frame = 0
  let distance = 0
  let wide = 0
  const measure = () => { distance = reach(); wide = el.offsetWidth }
  /** Somebody at the controls decides every pose. */
  let driver: ((dt: number) => Pose) | null = null
  let measured = 0

  function show(p: Pose) {
    if (p.near && p.x && distance) p = { ...p, x: p.x * (1 + (p.near * wide) / distance) }
    body?.(p, distance)
    if (hidden()) return
    const { x = 0, y = 0, rot = 0, turn = 0, lean = 0, sx = 0, sy = 0, fade = 0, hue = 0 } = p
    art.style.transform = `translate(${(x * distance * way).toFixed(1)}px,${(-y).toFixed(3)}rem) rotate(${(lean * way).toFixed(2)}deg) scale(${(Math.max(0, 1 + sx) * Math.cos(turn * Math.PI / 180)).toFixed(3)},${Math.max(0, 1 + sy).toFixed(3)}) translateY(-50%) rotate(${(rot * way).toFixed(2)}deg) translateY(50%)`
    art.style.opacity = fade ? String(1 - fade) : ''
    art.style.filter = hue ? `hue-rotate(${hue.toFixed(0)}deg)` : ''
    for (const [j, node] of joints) node.style.transform = `rotate(${(p[j] ?? 0).toFixed(2)}deg)`
    glove.style.scale = p.glove ? String(1 + p.glove) : ''
  }

  function tick(t: number) {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(50, t - (last || t)) * tempo.speed
    last = t
    breath += dt
    const p: Pose = driver ? driver(dt / 1000) : { ...held }
    if (driver) {
      if ((measured -= dt) < 0) { measure(); measured = 500 }
    } else if (clip) {
      now += dt
      if (now >= clip.ms) {
        const over = now - clip.ms
        Object.assign(held, sample(clip, clip.ms))
        clip = loop ? from(held, loop) : null
        now = clip ? over : 0
        rest = 1800 + Math.random() * 4200
      }
      Object.assign(p, held, clip ? sample(clip, now) : {})
    } else if (!loop) {
      rest -= dt
      if (rest < 0) play(perform('@idle'))
    }
    // Breathing never stops, not even in the middle of a punch.
    p.sy = (p.sy ?? 0) + Math.sin(breath / 260) * 0.014 - 0.014
    show(p)
  }

  /** Clips start from rest. This one starts from wherever we are. */
  function from(base: Pose, c: Clip): Clip {
    const keys = { ...c.keys }
    for (const ch of Object.keys(keys) as Channel[]) if (base[ch]) keys[ch] = [{ at: 0, v: base[ch], ease: 'flat' }, ...keys[ch]!]
    return { ...c, keys }
  }

  function play(c: Clip, then: Clip | null = null) {
    measure()
    held = {}
    loop = then
    clip = c
    now = 0
  }
  /** Straight to the last frame, for people who asked for less motion. */
  function freeze(c: Clip) {
    measure()
    show(sample(c, c.ms))
  }
  function reset() {
    clip = null
    loop = null
    held = {}
    show({})
  }
  return {
    play,
    freeze,
    start: () => { frame = requestAnimationFrame(tick) },
    stop: () => cancelAnimationFrame(frame),
    reset,
    /** Hands the fighter over, or takes it back. */
    drive(by: ((dt: number) => Pose) | null) {
      if (driver && !by) reset()
      driver = by
      measured = 0
    },
    delay: (ms: number, c: Clip) => play(seq(wait(ms), c)),
  }
}
export type Puppet = ReturnType<typeof createPuppet>
