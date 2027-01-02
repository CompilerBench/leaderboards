import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { SHAPES, home } from '../src/lib/billboard'
import { STAGES } from '../src/lib/places'
import { published } from './page'

test('the picture of a language has the size the page promises other sites', () => {
  const [w, h] = SHAPES.wide
  expect(readFileSync('../engine/share.py', 'utf8')).toContain(`"image:width": ${w}, "image:height": ${h}`)
  expect(SHAPES.square[0]).toBe(SHAPES.square[1])
})

test('a language is always pictured on the same stage, and every stage is used', () => {
  const homes = published().fighters.map((f) => home(f.id))
  expect(new Set(homes)).toEqual(new Set(STAGES))
  expect(home('rust')).toBe(home('rust'))
})
