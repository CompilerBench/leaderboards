import { expect, test } from 'vitest'
import css from '../src/styles/arena.css?raw'
import { STAGES } from '../src/lib/places'

const colours = (stage: number) => Object.fromEntries([...css.split(`:root[data-stage="${stage}"] {`)[1]!.split('}')[0]!.matchAll(/--code-(\w+): (#\w{6})/g)].map((m) => [m[1]!, m[2]!]))
const light = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0)
const contrast = (a: string, b: string) => { const [low, high] = [light(a), light(b)].toSorted((x, y) => x - y); return (high! + 0.05) / (low! + 0.05) }

test('every arena has its own code colours, and all of them can be read', () => {
  const all = STAGES.map(colours)
  for (const [stage, { bg, ...inks }] of all.entries()) {
    expect(Object.keys(inks)).toEqual(['ink', 'note', 'text', 'number', 'word', 'kind', 'call', 'fixed', 'sign'])
    expect(new Set(Object.values(inks)).size, 'no two alike').toBe(9)
    for (const [name, ink] of Object.entries(inks)) expect(contrast(ink, bg!), `${name} in arena ${stage}`).toBeGreaterThan(4.5)
  }
  expect(new Set(all.map((c) => c.word)).size).toBe(STAGES.length)
})

test('the mouse wears the colour of the stage', () => {
  // It has a colour of its own only because the other one fades. They are the same.
  const pairs = [...css.matchAll(/--teal: (#\w+);\s+--mouse: (#\w+);/g)]
  expect(pairs).toHaveLength(STAGES.length)
  for (const [, stage, mouse] of pairs) expect(mouse).toBe(stage)
})
