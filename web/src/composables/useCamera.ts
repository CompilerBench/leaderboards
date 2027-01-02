import { onBeforeUnmount, onMounted, watch } from 'vue'
import type { Ref } from 'vue'
import { POSE_S, specialLands } from '../play/duel'
import { calm } from '../lib/storage'
import type { Corner } from '../lib/types'
import { BARE, ENTRANCES, STOPS } from '../motion/moves'
import { createShow } from '../motion/particles'
import type { Show, Spot } from '../motion/particles'
import { tempo } from '../motion/puppet'
import { direct, flair, outlines, perform } from '../motion/show'
import type { Cue, Room } from '../motion/show'
import { arrive, guard, impact, tap } from '../motion/spectacle'
import type { useRing } from './useRing'
import type { Arena } from './useArena'
import { CUT_MS } from './useBout'

/** Points the lights and the camera at whatever the fighters are doing. */
export function useCamera(arena: Arena, cam: Ref<HTMLElement | undefined>, canvas: Ref<HTMLCanvasElement | undefined>, ring: Pick<ReturnType<typeof useRing>, 'hit' | 'focus' | 'show' | 'result' | 'moved' | 'ripple'>) {
  const { bout, play, data, picks, entrances, walks, colors } = arena
  let flat: (Show & { resize(): void }) | null = null
  /** In 3D when there is a 3D stage, otherwise on the flat canvas. */
  const stand = (): Show | null => ring.show() ?? flat
  let slow = 0

  const box = (n: Corner) => cam.value?.querySelector<HTMLElement>(`.fighter.p${n + 1}`) ?? null
  /** Where a fighter's chest is when it stands at home. */
  function chest(n: Corner): Spot {
    const f = box(n)
    return f ? { x: f.offsetLeft + f.offsetWidth / 2, y: f.offsetTop + f.offsetHeight * 0.42 } : { x: 0, y: 0 }
  }
  const floor = (n: Corner) => { const f = box(n); return f ? f.offsetTop + f.offsetHeight : 0 }
  function reach(): number {
    const [a, b] = [box(0), box(1)]
    return a && b ? Math.max(40, b.offsetLeft - a.offsetLeft - a.offsetWidth * 0.86) : 300
  }

  /** The harder the hit, the more the room moves. */
  function shake(power: number, at: Spot) {
    const el = cam.value
    if (!el?.animate) return
    const size = 3 + power * 13
    el.style.transformOrigin = `${at.x}px ${at.y}px`
    const zoom = 1 + power * 0.07
    el.animate([
      { transform: 'none' },
      { transform: `scale(${zoom}) translate(${-size}px,${size * 0.4}px)`, offset: 0.12 },
      { transform: `scale(${zoom}) translate(${size * 0.8}px,${-size * 0.35}px)`, offset: 0.28 },
      { transform: `scale(${1 + power * 0.04}) translate(${-size * 0.45}px,${size * 0.2}px)`, offset: 0.46 },
      { transform: `translate(${size * 0.2}px,0)`, offset: 0.68 },
      { transform: 'none' },
    ], { duration: 340 + power * 260, easing: 'ease-out' })
  }
  /** Everything a special move may touch. */
  function room(show: Show, n: Corner): Room {
    return {
      ...show, wide: cam.value?.offsetWidth ?? 800, tall: cam.value?.offsetHeight ?? 500,
      shake: (power, ms) => { for (let at = 0; at < (ms ?? 1); at += 320) show.after(at, () => shake(power * (bout.finale.value ? 0.2 : 0.8), chest(n ? 0 : 1))) },
      slow(ms, speed) {
        tempo.speed = speed
        window.clearTimeout(slow)
        slow = window.setTimeout(() => { tempo.speed = 1 }, ms)
      },
      outline: outlines(data, picks[n]),
      body() {
        const [home, by] = [chest(n), ring.moved(n)]
        return { x: home.x + by.x, y: home.y - by.y * scale() }
      },
      ripple: ring.ripple,
    }
  }
  /** The instant a big one lands, everything holds still. Slow motion that is already on goes first. */
  function hold(power: number) {
    if (power < 0.6 || tempo.speed < 1) return
    tempo.speed = 0.04
    window.clearTimeout(slow)
    slow = window.setTimeout(() => { tempo.speed = 1 }, 50 + power * 60)
  }
  const scale = () => Math.min(1.15, (box(0)?.offsetWidth ?? 214) / 214)
  const blow = (on: Corner, power: number) => {
    const from = on ? 0 : 1
    return { from: chest(from), to: chest(on), floor: floor(on), color: colors.value[from], rival: colors.value[on], way: (from ? -1 : 1) as 1 | -1, power, scale: scale() }
  }
  /** A slow push towards the winner. */
  function push(at: Spot) {
    const el = cam.value
    if (!el?.animate) return
    el.style.transformOrigin = `${at.x}px ${at.y}px`
    el.animate([{ transform: 'none' }, { transform: 'scale(1.16)', offset: 0.3 }, { transform: 'scale(1.12)', offset: 0.72 }, { transform: 'none' }], { duration: 2400, easing: 'ease-in-out' })
  }

  watch(() => [...entrances] as const, (now, before) => {
    const show = stand()
    if (!show || calm()) return
    show.clear()
    for (const n of [0, 1] as Corner[]) {
      if (now[n] === before[n]) continue
      const how = walks[n]
      arrive(show, how, { x: chest(n).x, y: floor(n) }, colors.value[n], ENTRANCES[how]?.lands ?? [], cam.value?.offsetHeight ?? 400)
    }
  }, { flush: 'post' })

  watch(bout.scene, (scene) => {
    const show = stand()
    const r = bout.round.value
    // During the close-up the camera has other things to do.
    if (!show || !scene || !r || bout.cut.value || calm()) return
    show.clear()
    const stage = show
    cam.value?.style.setProperty('--land', `${scene.lands.at(-1)?.ms ?? 0}ms`)
    const last = scene.lands.at(-1)
    if (r.attacker !== null && last) perform(room(stage, r.attacker), bout.cues.value, blow(last.on, r.power))
    for (const l of scene.lands) {
      const final = l === last
      stage.after(l.ms, () => {
        const b = blow(l.on, final ? r.power : r.power * 0.45)
        ring.hit({ on: l.on, power: b.power, clean: l.clean })
        if (!l.clean) {
          const how = l.defense ?? 'block'
          guard(stage, { x: b.to.x - 60 * b.way, y: b.to.y }, how, b.way)
          return STOPS.includes(how) ? shake(0.12, b.to) : undefined
        }
        if (b.power < 0.3) tap(stage, b)
        else impact(stage, b)
        // When the whole page lights up, the camera stays calm.
        shake(bout.finale.value ? b.power * 0.25 : b.power, b.to)
        if (final) hold(r.power)
      })
    }
  }, { flush: 'post' })

  watch(bout.cut, (cut) => {
    const show = stand()
    const n = cut?.attacker ?? null
    ring.focus(calm() ? null : n)
    if (!show || n === null || calm()) return
    show.clear()
    const aura: Cue = { name: 'aura', at: 0, ms: CUT_MS, size: 1.1, n: 130, place: 'me', color: 'own', text: '', shape: '' }
    perform(room(show, n), [aura, { ...aura, name: 'gather', at: 200, ms: 1000, n: 40 }], blow(n ? 0 : 1, 1))
  })

  watch(bout.status, (now) => {
    window.clearTimeout(slow)
    tempo.speed = 1
    const show = stand()
    if (now !== 'running') ring.focus(null)
    if (!show || calm()) return
    show.clear()
    const winner = bout.outcome.value?.winner ?? null
    if (now !== 'done' || winner === null) return
    const loser = winner ? 0 : 1
    // The last blow, again, slowly.
    const b = blow(loser, 1)
    impact(show, b)
    ring.hit({ on: loser, power: 1, clean: true })
    shake(1, b.to)
    tempo.speed = 0.3
    slow = window.setTimeout(() => {
      tempo.speed = 1
      push(chest(winner))
      stand()?.confetti(cam.value?.offsetWidth ?? 800, [colors.value[winner], '#f6f0ff', '#ffd98a', colors.value[winner]])
    }, 900)
  }, { flush: 'post' })

  /** Where a fighter is while somebody plays. The effects have to find it. */
  function here(n: Corner): Spot {
    const [home, p] = [chest(n), play.at(n)]
    return { x: home.x + p.x * reach() * (n ? -1 : 1), y: home.y - p.y * 16 * scale() }
  }
  const strike = (on: Corner, power: number) => ({ ...blow(on, power), from: here(on ? 0 : 1), to: here(on) })
  const deaf = play.on((h) => {
    const show = stand()
    if (h.kind === 'round') ring.result(null)
    if (!show) return
    if (h.kind === 'jump' || h.kind === 'land') show.dust({ x: here(h.who).x, y: floor(h.who) }, h.kind === 'land' ? 5 : 3)
    if (h.kind === 'hit') {
      const b = strike(h.on, h.power)
      impact(show, b)
      ring.hit({ on: h.on, power: h.power, clean: true })
      if (!calm()) shake(h.power * 0.8, b.to)
    }
    if (h.kind === 'block' || h.kind === 'parry') {
      const b = strike(h.on, 0.2)
      guard(show, { x: b.to.x - 60 * b.way * b.scale, y: b.to.y }, h.kind, b.way)
      ring.hit({ on: h.on, power: 0.2, clean: false })
    }
    if (h.kind === 'special') {
      const n = h.who
      const wait = POSE_S * 1000
      const now = strike(n ? 0 : 1, 1)
      const aura: Cue = { name: 'aura', at: 0, ms: wait, size: 1.1, n: 90, place: 'me', color: 'own', text: '', shape: '' }
      show.clear()
      perform(room(show, n), [aura], now)
      if (!calm()) ring.focus(n)
      const { move, clip } = h
      show.after(wait - 180, () => ring.focus(null))
      show.after(wait, () => perform(room(show, n), [...flair(clip), ...direct((move?.move ?? BARE).fx, data.effects.combos, specialLands(clip), clip.ms)], strike(n ? 0 : 1, 1)))
    }
    if (h.kind === 'over' && h.winner !== null && h.ko) {
      const winner = h.winner
      if (!calm()) {
        tempo.speed = 0.3
        window.clearTimeout(slow)
        slow = window.setTimeout(() => { tempo.speed = 1 }, 700)
      }
      if (h.match) {
        ring.result(winner)
        show.after(900, () => stand()?.confetti(cam.value?.offsetWidth ?? 800, [colors.value[winner], '#f6f0ff', '#ffd98a', colors.value[winner]]))
      }
    }
  })
  watch(play.status, (now, was) => {
    if (now !== 'off' && was !== 'off') return
    window.clearTimeout(slow)
    ring.focus(null)
    ring.result(null)
    stand()?.clear()
  })

  const fit = () => flat?.resize()
  onMounted(() => {
    flat = canvas.value ? createShow(canvas.value) : null
    window.addEventListener('resize', fit)
  })
  onBeforeUnmount(() => {
    deaf()
    window.clearTimeout(slow)
    window.removeEventListener('resize', fit)
    tempo.speed = 1
    flat?.clear()
  })
  return { reach }
}
