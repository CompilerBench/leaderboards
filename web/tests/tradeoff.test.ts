import { expect, test } from 'vitest'
import { find, load } from '../src/lib/arena'
import { marks, nearest, outline, plot, reading, ticks, unitOf } from '../src/lib/tradeoff'
import type { Fighter } from '../src/lib/types'
import { published } from './page'

const fighter = (id: string, ...loads: (number | null)[]) => ({ id, lang: id, loads }) as Fighter
const some = [fighter('fast', 0, 9), fighter('small', 9, 0), fighter('fair', 3, 3), fighter('behind', 5, 5), fighter('unknown', 1, null)]

test('less is further right and further up, and the edge is whoever nobody beats twice', () => {
  const dots = plot(some, 0, 1, 320, 206, 20)
  expect(dots.map((d) => [d.f.id, d.edge])).toEqual([['fast', true], ['small', true], ['fair', true], ['behind', false]])
  expect([dots[0]!.x, dots[0]!.y]).toEqual([300, 186])
  expect([dots[1]!.x, dots[1]!.y]).toEqual([20, 20])
  expect(outline(dots, 206)).toMatch(/^M0 20\.0V20\.0H20\.0V.*H300\.0V206$/)
  expect(outline([], 206)).toBe('')
})

test('the pointer finds who is close, and nobody from far away', () => {
  const dots = plot(some, 0, 1, 320, 206, 20)
  expect(nearest(dots, { x: 295, y: 180 }, 16)?.f.id).toBe('fast')
  expect(nearest(dots, { x: 290, y: 20 }, 16)).toBeNull()
  expect(nearest([], { x: 0, y: 0 }, 16)).toBeNull()
})

test('in the big chart everybody measured has a logo, and all of it is inside', () => {
  const data = load(published())
  const dots = plot(data.ladder.map((r) => find(data, r.skin)!), 3, 0, 960, 500, 26)
  const all = marks(dots, 32, 960, 500)
  expect(all).toHaveLength(data.ladder.length)
  for (const m of all) expect(m.mark.x >= 19 && m.mark.x <= 941 && m.mark.y >= 19 && m.mark.y <= 481).toBe(true)
})

test('an axis has round numbers in its unit, each where a language with that number would be', () => {
  const data = load(published())
  const at = (id: string) => data.axes.findIndex((a) => a.id === id)
  const [x, y] = [at('peak'), at('disk')]
  for (const across of [true, false]) {
    const list = ticks(data, x, y, across, 900, 26, 60)
    expect(list.length).toBeGreaterThan(1)
    const axis = across ? x : y
    const dots = plot(data.fighters, x, y, 900, 900, 26)
    const spot = (d: (typeof dots)[number]) => (across ? d.x : d.y)
    for (const tick of list) {
      expect(tick.label).toMatch(across ? /^[\d.,]+ m?s$/ : /^[\d.,]+ MiB$/)
      const load = Math.log(Number.parseFloat(tick.label.replace(/,/g, '')) * (tick.label.endsWith(' s') ? 1000 : 1))
      // Whoever needs more than this number is on its worse side.
      for (const d of dots) if (Math.abs(d.f.loads![axis]! - load) > 1e-9) expect(Math.sign(spot(d) - tick.at)).toBe(Math.sign(d.f.loads![axis]! - load) * (across ? -1 : 1))
    }
  }
})

test('a stat that mixes units is counted from the best, never in one of its units', () => {
  const data = load(published())
  const [x, y] = [data.axes.findIndex((a) => a.id === 'peak'), data.axes.findIndex((a) => a.id === 'expressiveness')]
  expect([unitOf(data, x), unitOf(data, y)]).toEqual(['ms', null])
  for (const tick of ticks(data, x, y, false, 500, 26, 30)) expect(tick.label).toMatch(/^[\d.]+×$/)
  const best = data.fighters.filter((f) => f.loads).toSorted((a, b) => a.loads![y]! - b.loads![y]!)[0]!
  expect(Number.parseFloat(reading(data, best, y))).toBe(1)
})
