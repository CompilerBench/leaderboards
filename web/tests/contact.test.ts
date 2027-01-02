import { Box3, Group, Texture, Vector3 } from 'three'
import { expect, test } from 'vitest'
import { load } from '../src/lib/arena'
import { sample } from '../src/motion/clip'
import type { Clip } from '../src/motion/clip'
import { WIDE } from '../src/motion/contact'
import { GROUPS, hit } from '../src/motion/moves'
import { createBody } from '../src/ring/body'
import { published } from './page'

/** The way between two fighters on a desktop, in units of the stage, and what is left of it when x is 1. */
const WAY = 4
const LEFT = 0.86 * WIDE
const scene = new Group()
const fighter = load(published()).fighters[0]!
const [me, you] = [0, 1].map((n) => createBody(scene, n as 0 | 1, fighter, '#4488cc', new Texture())) as [ReturnType<typeof createBody>, ReturnType<typeof createBody>]
me.place(0)
you.place(WAY + LEFT)

/** How much air is left between the blow and the body it is meant for. Below 0 it is inside. */
function gaps(word: string) {
  // No dice: the move itself, and not one of its relatives.
  const { clips, lands } = hit(0, `dash ${word}`, 0.9, () => 0.001)
  return lands.map(({ ms }) => {
    const p = sample(clips[0], ms)
    me.pose({ ...p, x: (p.x ?? 0) * (1 + ((p.near ?? 0) * WIDE) / WAY) }, WAY)
    you.pose(sample(clips[1], ms), WAY)
    scene.updateMatrixWorld(true)
    const core = you.parts[0]!
    const tall = new Box3().setFromObject(core)
    const mine = [...me.limbs, me.parts[0]!].map((l) => new Box3().setFromObject(l))
    const level = mine.filter((b) => b.min.y < tall.max.y && b.max.y > tall.min.y)
    // From the front of the body, at the height of the blow, however far it leans.
    return Math.min(...(level.length ? level : mine).map((b) => core.worldToLocal(new Vector3(b.max.x, Math.max(tall.min.y, Math.min(tall.max.y, (b.min.y + b.max.y) / 2)), 0)).x - 0.62))
  })
}

test.each(Object.keys(GROUPS.strike).filter((w) => !(GROUPS.strike as Record<string, Clip>)[w]!.take))('%s touches the other one, and does not go through', (word) => {
  for (const gap of gaps(word)) {
    expect(gap).toBeGreaterThan(-0.45)
    expect(gap).toBeLessThan(0.45)
  }
})

test('every blow of a series throws the other one back, a little further each time', () => {
  const { clips, lands, ms: all } = hit(0, 'dash flurry', 0.9, () => 0.001)
  const after = lands.slice(0, -1).map(({ ms }, i) => sample(clips[1], Math.min(ms + 45, (ms + lands[i + 1]!.ms) / 2)))
  expect(after.length).toBe(3)
  for (const p of after) expect(p.lean).toBeLessThan(-12)
  for (const [i, p] of after.slice(1).entries()) expect(p.x).toBeLessThan(after[i]!.x!)
  // And the last one sends it flying.
  const far = Math.min(...Array.from({ length: 60 }, (_, i) => sample(clips[1], (all * i) / 60).x ?? 0))
  expect(far).toBeLessThan(after.at(-1)!.x! * 2.5)
})
