import { onBeforeUnmount, watch } from 'vue'
import type { Ref } from 'vue'
import { mix } from '../lib/color'
import { loadKit } from '../lib/ring'
import { calm } from '../lib/storage'
import type { Corner } from '../lib/types'
import { COLORS } from '../motion/show'
import { nudge, spill, STRIKE_MS } from '../motion/ultimate'
import type { Breakout } from '../motion/ultimate'
import { createThrower, pieces } from '../page/panels'
import type { Storm, Weather } from '../page/storm'
import type { Arena } from './useArena'

const light = (hex: string): [number, number, number] => {
  const n = parseInt(mix(hex, '#ffffff', 0.25).slice(1), 16)
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
/** How long the still picture stays for people who asked for less motion. */
const STILL_MS = 1100

/**
 * Lets the biggest blow of a fight break out of the ring. The page cracks, burns or freezes from the spot where it landed: a storm on a canvas above everything. The page below it stays where it is, apart from one soft nudge.
 * Both end by themselves. Leaving the page, skipping the fight, another pair or a switch to less motion ends them at once.
 */
export function useUltimate({ bout, colors }: Arena, stage: Ref<HTMLElement | undefined>) {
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
  function weather({ name, color }: Breakout, on: Corner, omen: number, t: number): Weather {
    const r = stage.value?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
    const mine = color === 'own' ? colors.value[on ? 0 : 1] : color === 'rival' ? colors.value[on] : (COLORS[color]?.[1] ?? COLORS[color]?.[0] ?? color)
    return { kind: name, omen, t, ring: r, at: spot(r, on), way: on ? 1 : -1, reach: spill(r.width), mine: light(mine) }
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
        const { at, way, reach } = weather(now, on, 1, 0)
        storm?.strike(name, at, way, reach)
        // Where the storm bends a picture of the page, the page below it stands still.
        if (!storm?.holds()) for (const { el, box } of pieces()) if (Math.hypot(box.x + box.width / 2 - at.x, box.y + box.height / 2 - at.y) < reach) thrower.play(el, nudge(name, box, at, reach))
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
      storm.strike(w.kind, w.at, w.way, w.reach)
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
