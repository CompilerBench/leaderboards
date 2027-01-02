import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp, nextTick, reactive } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { find, load } from '../src/lib/arena'
import { stage } from '../src/lib/bout'
import type { Fighter } from '../src/lib/types'
import { GROUPS, KIN, PLAIN, WORDS, clash, hit, perform } from '../src/motion/moves'
import { EFFECTS, flair } from '../src/motion/show'
import { NUDGE, ODDS, ULTIMATES, breakout, lights, nudge, plan } from '../src/motion/ultimate'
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

test('a fight has one ultimate at most, and it is the biggest win', () => {
  const roll = dice(11)
  const all = Array.from({ length: 12_000 }, () => plan([0.85, 0, 0.9, 0.98, 0.81, 0.92], roll))
  expect(new Set(all)).toEqual(new Set([3, -1]))
  expect(all.filter((i) => i === 3).length / all.length).toBeCloseTo(ODDS, 1)
  // Two wins of the same size still give one.
  expect([plan([0.9, 0.9], () => 0), plan([0, 0], () => 0)]).toEqual([0, -1])
})

test('the page is hit by what the move is made of', () => {
  const { combos } = data.effects
  const of = (script: string, ...fx: string[]) => breakout({ script, fx }, combos)
  expect(of('dash jab', 'runes', 'fireball color=fire > burn color=toxic')).toEqual({ name: 'fire', color: 'toxic' })
  expect(of('dash jab', '$judgement').name).toBe('crack')
  expect(of('dash jab', 'zap color=sky > blast').name).toBe('bolt')
  expect(of('leap hammer', 'blast + shockwave').name).toBe('crack')
  expect(of('dash roundhouse', 'blast').name).toBe('cut')
  expect(of('push', 'stamp').name).toBe('wave')
  const count = new Map<string, number>()
  for (const move of data.fighters.flatMap((f) => Object.values(f.moves))) { const { name } = breakout(move, combos); count.set(name, (count.get(name) ?? 0) + 1) }
  expect([...count.keys()].toSorted()).toEqual(ULTIMATES.toSorted())
})

test('of ten rounds four are plain, three have effects, two get the close-up and one fills the page', () => {
  const count = { plain: 0, lit: 0, big: 0, page: 0 }
  let rounds = 0
  for (const [i, a] of ranked.entries()) for (const b of ranked.slice(i + 1)) {
    const all = stage(data, [a, b]).rounds
    const page = all.some((r) => r.big) ? ODDS : 0
    rounds += all.length
    count.page += page
    count.big += all.filter((r) => r.big).length - page
    for (const r of all) if (!r.big) count[lights(r.power).length ? 'lit' : 'plain']++
  }
  for (const [kind, share] of Object.entries({ plain: 0.39, lit: 0.28, big: 0.22, page: 0.11 })) expect(Math.abs(count[kind as keyof typeof count] / rounds - share), kind).toBeLessThan(0.05)
})

test('a normal attack never glows and never grabs, so it cannot outshine a special move', () => {
  const fancy = new Set(Object.values(KIN).flat())
  for (let seed = 1; seed < 400; seed++) {
    const { clips } = hit(0, null, 0.56, dice(seed))
    expect([clips[0].fx ?? [], clips[0].take]).toEqual([[], undefined])
    for (const c of clash(dice(seed)).clips) expect(flair(c)).toEqual([])
  }
  for (const script of PLAIN) for (const name of script.split(/[\s|+]+/)) expect(fancy.has(name), name).toBe(false)
})

test('the page only gives way a little: it never turns, and it ends where it began', () => {
  for (const kind of ULTIMATES) for (const at of [{ x: 900, y: 500 }, { x: 260, y: 360 }, { x: 0, y: 0 }]) {
    const { frames, ms, delay } = nudge(kind, box, at, 1600)
    expect(frames[0]!.transform).toBe(frames.at(-1)!.transform)
    expect(ms + delay, kind).toBeLessThanOrEqual(2700)
    for (const { transform } of frames) {
      const [, x, y] = /^translate\((.+)px,(.+)px\)$/.exec(transform as string)!
      expect(Math.hypot(Number(x), Number(y))).toBeLessThanOrEqual(NUDGE + 0.1)
    }
  }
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
  thrower.play(el, nudge('crack', box, { x: 0, y: 0 }, 1000))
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

test('an ultimate changes no result, and a fight has one at most', async () => {
  const fight = async (luck: number) => {
    vi.spyOn(Math, 'random').mockReturnValue(luck)
    const bout = useBout(data, reactive([...pair]) as [Fighter, Fighter])
    bout.fight()
    const drawn = [...bout.finales.value]
    const power = bout.rounds.value.map((r) => r.power)
    for (const [i, name] of drawn.entries()) if (name) expect(power[i]).toBe(Math.max(...power))
    const cuts = new Set()
    let seen = 0
    for (let i = 0; i < 900 && bout.status.value === 'running'; i++) {
      await vi.advanceTimersByTimeAsync(100)
      if (bout.cut.value) cuts.add(bout.cut.value)
      if (bout.struck.value) { seen++; expect(bout.finale.value).not.toBeNull() }
    }
    expect([bout.status.value, bout.finale.value, bout.struck.value]).toEqual(['done', null, false])
    expect(cuts.size).toBe(bout.rounds.value.filter((r) => r.big).length)
    return { drawn, seen, outcome: bout.outcome.value, big: bout.rounds.value.map((r) => r.big && r.attacker !== null) }
  }
  const [lucky, not] = [await fight(0.01), await fight(0.9)]
  expect(lucky.drawn.filter(Boolean)).toHaveLength(1)
  expect(lucky.drawn.every((name, i) => !name || lucky.big[i])).toBe(true)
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
