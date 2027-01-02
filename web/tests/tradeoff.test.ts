import { expect, test } from 'vitest'
import { find, load } from '../src/lib/arena'
import { marks, nearest, outline, plot } from '../src/lib/tradeoff'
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
