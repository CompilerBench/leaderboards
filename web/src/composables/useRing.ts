import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import type { Ref } from 'vue'
import type { RadarPicture } from '../lib/radar'
import { openRing, progress } from '../lib/ring'
import { calm } from '../lib/storage'
import type { Corner } from '../lib/types'
import type { Pose } from '../motion/clip'
import { tempo } from '../motion/puppet'
import type { Hit, Ring, Spot } from '../ring/types'
import type { Arena } from './useArena'
import type { useSpeech } from './useSpeech'

const CORNERS: Corner[] = [0, 1]

/** Puts the 3D stage behind the page and keeps it in step. `deep` is true once it has taken over, and false again if it breaks. */
export function useRing(arena: Arena, { lines, balloons }: ReturnType<typeof useSpeech>, stage: () => number, cam: Ref<HTMLElement | undefined>, canvas: Ref<HTMLCanvasElement | undefined>) {
  const { picks, colors, corner, bout, play } = arena
  const deep = computed(() => progress.value === 1)
  let ring: Ring | null = null
  let gone = false
  let picture: RadarPicture | null = null
  /** Where each fighter is right now, in page pixels from home, for the effects that stay with them. */
  const moved = CORNERS.map(() => ({ x: 0, y: 0 }))
  const watcher = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => fit())

  function fit() {
    const room = cam.value
    if (!ring || !room) return
    const spots = CORNERS.map((n): Spot => {
      const f = room.querySelector<HTMLElement>(`.fighter.p${n + 1}`)!
      return { x: f.offsetLeft + f.offsetWidth / 2, floor: f.offsetTop + f.offsetHeight, width: f.offsetWidth }
    })
    const chart = room.querySelector('.radar')?.getBoundingClientRect()
    const all = room.getBoundingClientRect()
    // The camera may be shaking or leaning in, so measure against the room itself.
    const zoom = room.offsetWidth / all.width
    // On a phone the chart has a row of its own under the fighters, so there is nothing to put behind them.
    const under = chart && (chart.y - all.y) * zoom >= Math.min(...spots.map((s) => s.floor)) - 1
    const box = chart && !under ? { x: (chart.x + chart.width / 2 - all.x) * zoom, y: (chart.y + chart.height / 2 - all.y) * zoom, width: chart.width * zoom, height: chart.height * zoom } : null
    // Balloons stay below the name plates. On a phone the call is as wide as the stage, so they stay below that too.
    // While somebody plays there is a clock between them, and that has to stay readable.
    const roof = room.querySelector<HTMLElement>('.count') ?? room.querySelector<HTMLElement>(under ? '.call' : '.hud') ?? room.querySelector<HTMLElement>('.hud')
    ring.size(room.offsetWidth, room.offsetHeight, spots as [Spot, Spot], roof ? roof.offsetTop + roof.offsetHeight : 0, box)
  }
  /** From the first bell until somebody picks again, the chart stands behind the fighters. */
  const behind = computed(() => deep.value && bout.status.value !== 'idle' && play.status.value === 'off')
  const mood = computed(() => (play.status.value === 'done' ? 1 : play.status.value !== 'off' ? 0.75 : bout.status.value === 'running' ? 0.75 : bout.status.value === 'done' ? 1 : 0))
  const point = (e: PointerEvent) => {
    const box = cam.value?.getBoundingClientRect()
    if (box) ring?.look((e.clientX - box.left) / box.width - 0.5)
  }

  onMounted(async () => {
    if (!canvas.value) return
    ring = await openRing(canvas.value, { speed: () => tempo.speed, still: calm() })
    if (gone) ring?.stop()
    if (!ring || gone) return // No 3D here after all. The drawn stage is still up.
    ring.scene(stage())
    CORNERS.forEach((n) => {
      ring!.dress(n, picks[n], colors.value[n])
      ring!.say(n, lines[n], balloons[n])
    })
    ring.pick(corner.value)
    ring.mood(mood.value)
    if (picture) ring.chart(picture)
    fit()
    if (bout.outcome.value) { // It ended before the stage was ready.
      ring.result(bout.outcome.value.winner)
      for (const n of CORNERS) ring.surrender(n, bout.pose(n) === 'ko' && bout.styles.ko === 'flag')
    }
    watcher?.observe(cam.value!)
    window.addEventListener('pointermove', point, { passive: true })
  })
  onBeforeUnmount(() => {
    gone = true
    watcher?.disconnect()
    window.removeEventListener('pointermove', point)
    ring?.stop()
    ring = null
  })
  for (const n of CORNERS) watch(() => [picks[n].id, colors.value[n]] as const, () => ring?.dress(n, picks[n], colors.value[n]))
  for (const n of CORNERS) watch(() => bout.pose(n) === 'ko' && bout.styles.ko === 'flag', (yes) => ring?.surrender(n, yes))
  for (const n of CORNERS) watch(() => lines[n], (line) => ring?.say(n, line, balloons[n]))
  watch(stage, (n) => ring?.scene(n))
  watch(corner, (n) => ring?.pick(n))
  watch(behind, (up) => ring?.board(up))
  watch(mood, (m) => ring?.mood(m))
  watch(() => play.status.value === 'off', fit, { flush: 'post' })
  watch(() => bout.outcome.value, (o) => ring?.result(o?.winner ?? null), { flush: 'post' })

  return {
    deep,
    behind,
    chart: (p: RadarPicture) => { picture = p; ring?.chart(p) },
    pose: (n: Corner) => (p: Pose, distance: number) => {
      moved[n]!.x = (p.x ?? 0) * distance * (n ? -1 : 1)
      moved[n]!.y = (p.y ?? 0) * 16
      ring?.pose(n, p, distance)
    },
    moved: (n: Corner) => moved[n]!,
    ripple: (at: { x: number; y: number }, power: number) => ring?.ripple(at, power),
    /** Shows the stage's own picture to somebody, every time there is a new one. */
    film: (see: ((from: HTMLCanvasElement) => void) | null) => ring?.film(see && (() => { if (deep.value && canvas.value) see(canvas.value) })),
    hit: (h: Hit) => ring?.hit(h),
    result: (winner: Corner | null) => ring?.result(winner),
    focus: (n: Corner | null) => ring?.focus(n),
    /** Where effects are drawn, once the 3D stage is up. */
    show: () => (deep.value && ring?.show) || null,
  }
}
