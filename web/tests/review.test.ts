import { expect, test } from 'vitest'
import { sections } from '../review/acts'
import { find, load } from '../src/lib/arena'
import { DEFEATS, ENTRANCES, VICTORIES, WORDS } from '../src/motion/moves'
import { EFFECTS } from '../src/motion/show'
import { published } from './page'

test('the review page has every move and every effect, and can play all of them', () => {
  const data = load(published())
  const items = sections(data, find(data, data.real[0]!)!).flatMap((s) => s.items)
  expect(new Set(items.map((i) => i.id)).size).toBe(items.length)
  const names = new Set(items.map((i) => i.name))
  for (const name of [WORDS, EFFECTS, ENTRANCES, VICTORIES, DEFEATS].flatMap(Object.keys)) if (name !== 'pause') expect(names.has(name), name).toBe(true)
  for (const { id, act } of items) {
    const it = act()
    if (it.kind === 'swing') expect(it.scene.ms, id).toBeGreaterThan(0)
  }
})
