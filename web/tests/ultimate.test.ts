import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp, nextTick, reactive } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { find, load } from '../src/lib/arena'
import { stage } from '../src/lib/bout'
import type { Fighter } from '../src/lib/types'
import { GROUPS, KIN, WORDS, perform } from '../src/motion/moves'
import { EFFECTS, flair } from '../src/motion/show'
import { ODDS, ULTIMATES, draw, toss, tremble } from '../src/motion/ultimate'
import { createThrower, pieces } from '../src/page/panels'
import { canCopy } from '../src/page/paper'
import { useBout } from '../src/composables/useBout'
import { published } from './page'

const data = load(published())
const ranked = data.ladder.map((r) => find(data, r.skin)!)
const dice = (seed: number) => { let n = seed; return () => { n = (n * 16807) % 2147483647; return n / 2147483647 } }
/** Two fighters with a big win between them. */
const pair = (() => {
  for (const a of ranked) for (const b of ranked.toReversed()) if (a !== b && stage(data, [a, b]).rounds.some((r) => r.big && r.attacker !== null)) return [a, b] as [Fighter, Fighter]
  throw new Error('nobody wins big')
})()
const box = { x: 100, y: 300, width: 320, height: 120 }

test('every relative of a word is a move, and the new ones bring their own light', () => {
  for (const [word, others] of Object.entries(KIN)) for (const name of [word, ...others]) expect(WORDS, name).toHaveProperty([name])
  const fresh = Object.entries({ ...GROUPS.windup, ...GROUPS.approach, ...GROUPS.strike, ...GROUPS.cast }).filter(([, c]) => c.fx)
  expect(fresh.length).toBeGreaterThan(12)
  for (const [name] of fresh) for (const cue of flair(perform(name, () => 0))) expect(EFFECTS, name).toHaveProperty([cue.name])
  // An old script finds the new moves by itself.
  const ways = new Set(Array.from({ length: 60 }, (_, i) => perform('uppercut', dice(i + 1)).fx?.[0]?.line))
  expect(ways.size).toBeGreaterThan(2)
})

test('about one big win in five is an ultimate, and every kind comes up', () => {
  const roll = dice(11)
  const all = Array.from({ length: 20_000 }, () => draw(roll))
  expect(all.filter(Boolean).length / all.length).toBeCloseTo(ODDS, 1)
  for (const kind of ULTIMATES) expect(all.filter((k) => k === kind).length / all.length).toBeCloseTo(ODDS / ULTIMATES.length, 1)
  // It is told nothing about the fight, so it cannot lean to anybody.
  expect(draw.length).toBe(0)
})

test('whatever is thrown comes back to where it was', () => {
  for (const kind of ULTIMATES) for (let seed = 1; seed < 40; seed++) {
    const { frames, ms, delay } = toss(kind, box, { x: 900, y: 500 }, 1600, dice(seed))
    expect(frames[0]!.transform).toBe(frames.at(-1)!.transform)
    expect(frames[0]!.transform).toBe('translate3d(0,0,0) rotate(0deg) scale(1)')
    expect(ms + delay, kind).toBeLessThanOrEqual(2700)
    const stops = frames.map((f) => f.offset).filter((n) => n !== undefined) as number[]
    expect(stops).toEqual(stops.toSorted((a, b) => a - b))
    expect(stops.at(-1)).toBeLessThan(1)
  }
  const { frames } = tremble(box, 900, dice(5))
  expect(frames[0]).toEqual(frames.at(-1))
})

test('the thrower writes nothing into the page, and lets go at once', () => {
  document.body.innerHTML = '<div class="bar" style="color: red">Menu</div><div class="ranks"><ul><li class="row">One</li></ul></div>'
  const before = document.body.innerHTML
  const ended: string[] = []
  const el = document.querySelector<HTMLElement>('.bar')!
  el.animate = vi.fn((_: unknown, o: KeyframeAnimationOptions) => {
    expect(o).toMatchObject({ composite: 'add' })
    expect(o.fill).toBeUndefined()
    return { addEventListener() {}, cancel: () => { ended.push('cancelled') } } as unknown as Animation
  }) as never
  const thrower = createThrower()
  thrower.play(el, toss('quake', box, { x: 0, y: 0 }, 1000))
  expect(thrower.busy()).toBe(1)
  expect(document.body.innerHTML).toBe(before)
  thrower.stop()
  expect([thrower.busy(), ended]).toEqual([0, ['cancelled']])
  expect(document.body.innerHTML).toBe(before)
  // happy-dom lays nothing out, so nothing counts as visible.
  expect(pieces()).toEqual([])
})

test('without HTML in canvas nobody tries to use it', () => expect(canCopy()).toBe(false))

let app: VueApp | undefined
beforeEach(() => { vi.useFakeTimers(); window.localStorage.clear() })
afterEach(() => { app?.unmount(); app = undefined; vi.restoreAllMocks(); vi.useRealTimers() })

test('an ultimate changes no result, and only big wins get one', async () => {
  const fight = async (luck: number) => {
    vi.spyOn(Math, 'random').mockReturnValue(luck)
    const bout = useBout(data, reactive([...pair]) as [Fighter, Fighter])
    bout.fight()
    const drawn = [...bout.finales.value]
    let seen = 0
    for (let i = 0; i < 900 && bout.status.value === 'running'; i++) {
      await vi.advanceTimersByTimeAsync(100)
      if (bout.struck.value) { seen++; expect(bout.finale.value).not.toBeNull() }
    }
    expect([bout.status.value, bout.finale.value, bout.struck.value]).toEqual(['done', null, false])
    return { drawn, seen, outcome: bout.outcome.value, big: bout.rounds.value.map((r) => r.big && r.attacker !== null) }
  }
  const [lucky, not] = [await fight(0.01), await fight(0.9)]
  expect(lucky.drawn.map(Boolean)).toEqual(lucky.big)
  expect(lucky.seen).toBeGreaterThan(0)
  expect([not.drawn.some(Boolean), not.seen]).toEqual([false, 0])
  expect(lucky.outcome).toEqual(not.outcome)
})

test('skipping or leaving in the middle of one puts the page back', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0.01)
  const open = () => {
    window.history.replaceState(null, '', `/fight/${pair[0].id}-vs-${pair[1].id}/`)
    document.body.innerHTML = '<div id="app"></div>'
    app = createApp(App, { raw: published() })
    app.mount('#app')
  }
  const strike = async () => {
    document.querySelector<HTMLElement>('.fight')!.click()
    for (let i = 0; i < 600 && !document.querySelector('.special.last'); i++) await vi.advanceTimersByTimeAsync(50)
    expect(document.querySelector('.special.last')).toBeTruthy()
  }
  open()
  await strike()
  document.querySelector<HTMLElement>('.fight')!.click()
  await nextTick()
  await vi.advanceTimersByTimeAsync(50)
  expect(document.querySelectorAll('.storm')).toHaveLength(0)
  app!.unmount()
  open()
  await strike()
  app!.unmount()
  app = undefined
  await vi.advanceTimersByTimeAsync(5000)
  expect(document.querySelectorAll('.storm')).toHaveLength(0)
  expect(document.body.children).toHaveLength(1)
  expect(document.querySelector('#app')!.innerHTML).toBe('')
})
