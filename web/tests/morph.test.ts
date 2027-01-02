import { expect, test } from 'vitest'
import { pairs } from '../src/lib/morph'
import { paint } from '../src/lib/source'
import type { Piece } from '../src/lib/source'

test('a word that stays is matched in order, and a new one with nothing', () => {
  expect(pairs(['for', 'i', 'in', 'x'], ['for', '(', 'i', '=', 'x', ')'])).toEqual([0, -1, 1, -1, 3, -1])
  expect(pairs(['a', 'b'], ['b', 'a'])).toHaveLength(2)
  expect(pairs([], ['a'])).toEqual([-1])
  expect(pairs(['a'], [])).toEqual([])
})

test('colours change no letter of the code, and no word goes over a line', () => {
  const code: Piece[] = [[1, '/* two\n   lines */'], [0, '\nfn mix(x: u32) {\n\treturn x1 + 42\n}\n'], [2, '"for 1"'], [0, ';\n']]
  const painted = paint(code)
  expect(painted.map(([, text]) => text).join('')).toBe(code.map(([, text]) => text).join(''))
  for (const [, text] of painted) if (text.trim()) expect(text).not.toContain('\n')
  const as = Object.fromEntries(painted.map(([kind, text]) => [text, kind]))
  expect(as).toMatchObject({ 'lines */': 'note', fn: 'word', return: 'word', '42': 'number', x1: '', '"for 1"': 'text' })
})
