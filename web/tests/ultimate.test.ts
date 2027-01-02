import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp, nextTick, reactive } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { find, load } from '../src/lib/arena'
import { stage } from '../src/lib/bout'
import type { Fighter } from '../src/lib/types'
import { GROUPS, KIN, PLAIN, WORDS, clash, hit, perform } from '../src/motion/moves'
import { EFFECTS, flair } from '../src/motion/show'
import { ODDS, SHOVE, STRIKE_MS, TILT, ULTIMATES, breakout, knock, lights, plan, shove, spill, ways } from '../src/motion/ultimate'
import { createThrower, pieces } from '../src/page/panels'
import { canCopy } from '../src/page/paper'
import { shards } from '../src/page/storm'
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
  const of = (script: string, ...fx: string[]) => breakout({ script, fx }, combos, () => 0.99)
  expect(of('dash jab', 'runes', 'fireball color=fire > burn color=toxic')).toMatchObject({ name: 'fire', color: 'toxic' })
  expect(of('dash jab', '$judgement').name).toBe('crack')
  expect(of('dash jab', 'zap color=sky > blast').name).toBe('bolt')
  expect(of('leap hammer', 'blast + shockwave').name).toBe('crack')
  expect(of('dash roundhouse', 'blast').name).toBe('cut')
  expect(of('push', 'stamp').name).toBe('wave')
  const count = new Map<string, number>()
  for (const move of data.fighters.flatMap((f) => Object.values(f.moves))) { const all = ways(move, combos); for (const { name } of all) count.set(name, (count.get(name) ?? 0) + 1 / all.length) }
  expect([...count.keys()].toSorted()).toEqual(ULTIMATES.toSorted())
  // All of them get their turn, and no kind is most of what you see.
  const moves = [...count.values()].reduce((a, b) => a + b)
  for (const [name, n] of count) expect(n / moves, name).toBeLessThan(0.2)
  // A move with two ways to break a page does not always do the same.
  const dash = { script: 'dash jab', fx: ['scroll', 'laser > shatter'] }
  expect(ways(dash, combos).map((w) => w.name)).toEqual(['peel', 'melt', 'shards'])
  expect(new Set([0, 0.5, 0.99].map((luck) => breakout(dash, combos, () => luck).name)).size).toBe(3)
  // No two are quite the same size.
  const wide = [0, 0.5, 0.99].map((luck) => spill(800, breakout({ script: 'push', fx: [] }, combos, () => luck).size))
  expect(wide).toEqual([400, 480, expect.closeTo(558, 0)])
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

test('only panels next to the blow are knocked aside, never far, and they end where they began', () => {
  for (const kind of ULTIMATES) for (const at of [{ x: 420, y: 500 }, { x: 260, y: 360 }, { x: 90, y: 290 }]) {
    const k = knock(kind, box, at, 400)
    expect(Math.hypot(k.x, k.y)).toBeLessThanOrEqual(SHOVE)
    expect(Math.abs(k.turn)).toBeLessThanOrEqual(TILT)
    const { frames, ms, delay } = shove(k)
    expect(frames[0]).toEqual(frames.at(-1))
    expect(ms + delay, kind).toBeLessThanOrEqual(STRIKE_MS)
  }
  expect(Math.hypot(knock('shards', box, { x: 900, y: 900 }, 400).x, 0)).toBe(0)
})

test('only what is close to the blow breaks', () => {
  const [at, reach] = [{ x: 420, y: 400 }, 420]
  const all = shards(at, reach, dice(7))
  expect(all.length % 18).toBe(0)
  expect(all.length / 18).toBeGreaterThan(20)
  for (let i = 0; i < all.length; i += 6) {
    const [x, y] = [all[i + 2]!, all[i + 3]!]
    expect(Math.hypot(x - at.x, y - at.y)).toBeLessThan(reach * 0.8)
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
  thrower.play(el, shove(knock('shards', box, { x: 0, y: 0 }, 1000)))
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
