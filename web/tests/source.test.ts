import type { parse } from 'gpu-lexer'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { Piece } from '../src/lib/source'

const kit = window as { CompilerBenchColours?: unknown }
const code: Piece[] = [[0, 'let x: Tree = '], [2, '"a let"'], [0, '\n'], [1, '// fn'], [0, '\n  match go(7)->ok']]
const text = code.map(([, part]) => part).join('')
/** A model that knows these words and leaves the rest blank. It takes the comment for a keyword. */
const spans = (words: Record<string, string>): Awaited<ReturnType<typeof parse>> => text.split(/(\w+)/).filter(Boolean).reduce<{ type: never; start: number; end: number; confidence: number }[]>((all, part) => {
  const start = all.at(-1)?.end ?? 0
  return [...all, { type: (words[part] ?? 'plain') as never, start, end: start + part.length, confidence: 1 }]
}, [])
const model = { let: 'keyword', Tree: 'type', go: 'function', fn: 'keyword', ok: 'constant', '->': 'operator', 7: 'plain' }

let source: typeof import('../src/lib/source')
beforeEach(async () => {
  vi.resetModules()
  source = await import('../src/lib/source')
})
afterEach(() => {
  delete kit.CompilerBenchColours
  Reflect.deleteProperty(navigator, 'gpu')
})
const gpu = () => Object.defineProperty(navigator, 'gpu', { value: {}, configurable: true })

test('the model colours the code, and never what is known for sure', async () => {
  gpu()
  kit.CompilerBenchColours = async () => spans(model)
  const painted = (await source.colour(code))!
  expect(painted.map(([, part]) => part).join('')).toBe(text)
  const as = Object.fromEntries(painted.map(([kind, part]) => [part, kind]))
  expect(as).toMatchObject({ let: 'word', Tree: 'kind', go: 'call', ok: 'fixed', x: '', '"a let"': 'text', '// fn': 'note', 7: 'number' })
  expect(as.match, 'the shared list helps where the model has no answer').toBe('word')
})

test('without WebGPU, or when it fails, the shared list does it', async () => {
  const ask = vi.fn(async () => { throw new Error('WebGPU unavailable') })
  kit.CompilerBenchColours = ask
  expect(await source.colour(code)).toBe(null)
  expect(ask, 'nothing to ask when there is no WebGPU').not.toHaveBeenCalled()
  gpu()
  expect(await source.colour(code)).toBe(null)
  expect(await source.colour(code)).toBe(null)
  expect(ask, 'and it is not asked again').toHaveBeenCalledTimes(1)
})
