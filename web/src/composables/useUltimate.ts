import { onBeforeUnmount, watch } from 'vue'
import type { Ref } from 'vue'
import { mix } from '../lib/color'
import { loadKit } from '../lib/ring'
import { calm } from '../lib/storage'
import type { Corner } from '../lib/types'
import { COLORS } from '../motion/show'
import { knock, shove, spill, STRIKE_MS } from '../motion/ultimate'
import type { Breakout } from '../motion/ultimate'
import { createThrower, pieces } from '../page/panels'
import { KNOCKED } from '../page/glsl'
import type { Storm, Weather } from '../page/storm'
import type { Arena } from './useArena'
import type { useRing } from './useRing'

const light = (hex: string): [number, number, number] => {
  const n = parseInt(mix(hex, '#ffffff', 0.25).slice(1), 16)
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
/** What nothing covers: both name plates, the call and the name of the move. */
const KEPT = '.hud>*,.call,.tag .plate'
/** How long the still picture stays for people who asked for less motion. */
const STILL_MS = 1100

/**
 * Lets the biggest blow of a fight break out of the ring. The page cracks, burns or freezes from the spot where it landed: a storm on a canvas above everything. The stage breaks at that edge, and the panels next to it are knocked aside for a moment.
 * Both end by themselves. Leaving the page, skipping the fight, another pair or a switch to less motion ends them at once.
 */
export function useUltimate({ bout, colors }: Arena, stage: Ref<HTMLElement | undefined>, ring?: Pick<ReturnType<typeof useRing>, 'film'>) {
  const thrower = createThrower()
  let canvas: HTMLCanvasElement | null = null
  let storm: Storm | null = null
  let paper: { stop(): void } | null = null
  let frame = 0
  let timer = 0

  /** The storm comes with the 3D stage. Without one, the panels do it alone. */
  async function open(then?: () => void) {
    if (canvas) return then?.()
    const mine = canvas = document.createElement('canvas')
    mine.className = 'storm'
    mine.setAttribute('aria-hidden', 'true')
    const kit = await loadKit()
    if (canvas !== mine) return // it was called off in the meantime
    storm = kit?.createStorm(mine) ?? null
    then?.()
  }
  function stop() {
    cancelAnimationFrame(frame)
    window.clearTimeout(timer)
    ring?.film(null)
    thrower.stop()
    paper?.stop()
    storm?.stop()
    canvas?.remove()
    canvas = storm = paper = null
  }
  /** Where the one who takes the blow is hit, in pixels of the window. */
  function spot(r: DOMRect, on: Corner) {
    const f = stage.value?.querySelector(`.fighter.p${on + 1}`)?.getBoundingClientRect()
    return f?.width ? { x: f.left + f.width / 2, y: f.top + f.height * 0.5 } : { x: r.left + r.width * (on ? 0.8 : 0.2), y: r.top + r.height * 0.66 }
  }
  function weather({ name, color, size }: Breakout, on: Corner, omen: number, t: number): Weather {
    const r = stage.value?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
    const mine = color === 'own' ? colors.value[on ? 0 : 1] : color === 'rival' ? colors.value[on] : (COLORS[color]?.[1] ?? COLORS[color]?.[0] ?? color)
    return { kind: name, omen, t, ring: r, at: spot(r, on), view: stage.value?.querySelector('.solid')?.getBoundingClientRect() ?? r, kept: [...(stage.value?.querySelectorAll(KEPT) ?? [])].map((el) => el.getBoundingClientRect()), way: on ? 1 : -1, reach: spill(r.width, size), mine: light(mine) }
  }

  // Somewhere in this fight there is an ultimate. Getting ready for it takes a moment that nobody should notice.
  watch([bout.status, bout.finales], ([now]) => {
    if (now === 'running' && !calm() && bout.finales.value.some(Boolean)) timer = window.setTimeout(() => void open(), 200)
    if (now === 'idle') stop()
    if (now === 'done') { stop(); if (calm()) still() }
  })

  watch(bout.finale, (now, before) => {
    if (!now) return before ? stop() : undefined
    if (calm()) return stop()
    const { name, on } = now
    ring?.film((from) => storm?.film(from))
    void open(async () => {
      if (canvas && !canvas.isConnected) document.body.append(canvas)
      const copy = (await loadKit())?.createPaper
      if (storm && canvas && !paper && bout.finale.value === now) paper = copy?.(storm, canvas) ?? null
    })
    const born = performance.now()
    let hit = 0
    let was = born
    let late = 0
    const tick = (t: number) => {
      frame = requestAnimationFrame(tick)
      if (calm()) return stop()
      // Three slow frames in a row: fewer pixels.
      late = storm?.ready() && t - was > 30 ? late + 1 : 0
      if (late > 2) { storm?.coarser(); late = 0 }
      was = t
      if (bout.struck.value && !hit) {
        hit = t
        const blow = weather(now, on, 1, 0)
        const near = pieces().map(({ el, box }) => ({ el, ...knock(name, box, blow.at, blow.reach) })).filter((k) => Math.hypot(k.x, k.y) > 0.5).toSorted((a, b) => a.delay - b.delay).slice(0, KNOCKED)
        storm?.strike(blow, near)
        // Where the storm has a picture of the page, it moves the panels in there. The page below stands still.
        if (!storm?.holds()) for (const k of near) thrower.play(k.el, shove(k))
      }
      const since = hit ? (t - hit) / 1000 : -1
      if (since * 1000 > STRIKE_MS) return stop()
      storm?.frame(weather(now, on, Math.min(1, (t - born) / Math.max(1, now.wait)), since))
    }
    frame = requestAnimationFrame(tick)
  })

  /** One picture that fades in and out. Nothing moves and nothing flashes. */
  function still() {
    const i = bout.finales.value.findIndex(Boolean)
    const r = bout.rounds.value[i]
    if (!r || r.attacker === null) return
    const on: Corner = r.attacker ? 0 : 1
    const show = () => {
      if (!storm) return
      if (!storm.ready()) { frame = requestAnimationFrame(show); return }
      storm.size()
      const w = weather(bout.finales.value[i]!, on, 1, 0.7)
      storm.strike(w, [])
      storm.frame(w)
      timer = window.setTimeout(stop, STILL_MS)
    }
    void open(() => {
      if (!storm || !canvas) return stop()
      canvas.classList.add('still')
      document.body.append(canvas)
      show()
    })
  }

  onBeforeUnmount(stop)
  return { stop }
}
