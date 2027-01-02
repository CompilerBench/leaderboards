import { expect, test } from 'vitest'
import { sample } from '../src/motion/clip'
import { DEFEATS, ENTRANCES, GROUPS, PLAIN, VICTORIES, clash, hit, perform } from '../src/motion/moves'
import { createBits, painter } from '../src/motion/particles'
import { EFFECTS, direct, perform as play } from '../src/motion/show'
import type { EffectName, Room } from '../src/motion/show'
import { ULTIMATES } from '../src/motion/ultimate'
import { published } from './page'

const raw = published()
/** The same dice every time, so a failure can be repeated. */
function dice(seed: number) {
  let n = seed
  return () => { n = (n * 16807) % 2147483647; return n / 2147483647 }
}

test('every move of every language can be performed', () => {
  for (const { id, moves, shapes } of raw.fighters) {
    expect(Object.keys(moves).length, id).toBeGreaterThan(0)
    for (const [key, { script, fx }] of Object.entries(moves)) {
      const named = <T>(work: () => T) => { try { return work() } catch (e) { throw new Error(`fighters/${id}/look.json, ${key}: ${(e as Error).message}`) } }
      const clip = named(() => perform(script, dice(3)))
      expect(clip.lands.length, `${id} ${key} never hits`).toBeGreaterThan(0)
      const cues = named(() => direct(fx, raw.effects.combos, clip.lands, clip.ms))
      expect(cues.some((c) => ['travel', 'payoff'].includes(EFFECTS[c.name].role)), `${id} ${key} has nothing to hit with`).toBe(true)
      for (const c of cues) {
        expect(c.at, `${id} ${key} ${c.name}`).toBeLessThan(clip.ms + 1500)
        if (c.shape && c.shape !== 'logo') expect({ ...raw.effects.shapes, ...shapes }, `${id} ${key}`).toHaveProperty([c.shape])
      }
    }
  }
})

test('a move reads like a sentence, and hits when the fist does', () => {
  const [ball, boom, ring] = direct(['fireball size=2 > $x'], { x: 'blast + shockwave' }, [900], 1500)
  expect([ball!.name, ball!.at + ball!.ms, ball!.size]).toEqual(['fireball', 900, 2])
  expect([boom!.at, ring!.at]).toEqual([900, 900])
  expect(direct(['zap x3/140'], {}, [500], 900).map((c) => c.at)).toEqual([500, 640, 780])
  expect(direct(['@end-100 dizzy'], {}, [500], 900)[0]!.at).toBe(800)
  // Too much before the hit gets squeezed, never dropped.
  const quick = direct(['gather > tornado > blast'], {}, [300], 900)
  expect(quick[1]!.at + quick[1]!.ms).toBeCloseTo(300)
  for (const [line, words] of [['explode', 'No effect called explode'], ['$nope', 'No combo called nope'], ['blast loud=1', 'does not understand loud=1'], ['@later blast', '@later is not a moment']] as const) expect(() => direct([line], {}, [1], 2)).toThrow(words)
})

test('every effect draws something, whatever it is told', () => {
  for (const name of Object.keys(EFFECTS) as EffectName[]) {
    const bits = createBits()
    const felt: number[] = []
    const room: Room = { ...painter(bits), wide: 900, tall: 500, shake: (p) => felt.push(p), slow: (ms) => felt.push(ms), outline: () => 'M0 0h24v24z' }
    play(room, direct([`${name} size=1.5`], {}, [400], 900), { from: { x: 200, y: 300 }, to: { x: 700, y: 300 }, floor: 400, color: '#ff0000', way: 1, power: 1 })
    let most = 0
    for (let t = 0; t < 4000; t += 16) { bits.step(16); most = Math.max(most, bits.list().length); for (const b of bits.list()) expect(Number.isFinite(b.x + b.y + b.z + b.size), name).toBe(true) }
    expect(most + felt.length, name).toBeGreaterThan(0)
    expect(bits.busy(), `${name} never ends`).toBe(false)
  }
})

test('there are ten ways or more to do anything', () => {
  const roles = Object.fromEntries(['windup', 'travel', 'payoff', 'mood'].map((role) => [`effects: ${role}`, Object.values(EFFECTS).filter((e) => e.role === role)]))
  const all = { ...GROUPS, entrances: ENTRANCES, victories: VICTORIES, defeats: DEFEATS, breakouts: ULTIMATES, ...roles }
  for (const [name, ways] of Object.entries(all)) expect(Object.keys(ways).length, name).toBeGreaterThanOrEqual(10)
  // What a language leaves open is drawn from all of them.
  for (const [named, made] of [[raw.show.entrances, ENTRANCES], [raw.show.victories, VICTORIES], [raw.show.defeats, DEFEATS]] as const) expect(named.toSorted()).toEqual(Object.keys(made).toSorted())
})

test('every named entrance, victory and defeat exists', () => {
  for (const name of raw.show.entrances) expect(ENTRANCES).toHaveProperty(name)
  for (const name of raw.show.victories) expect(VICTORIES).toHaveProperty(name)
  for (const name of raw.show.defeats) expect(DEFEATS).toHaveProperty(name)
})

test('whatever they do, they end up back home and standing', () => {
  for (const [style, script] of [...PLAIN, ...raw.fighters.flatMap((f) => Object.values(f.moves).map((m) => m.script))].map((s) => [s, s] as const)) {
    for (let seed = 1; seed < 30; seed++) {
      const clip = perform(script, dice(seed * 7919))
      const end = sample(clip, clip.ms)
      expect(clip.ms, style).toBeLessThan(4200)
      for (const ch of ['x', 'y', 'lean', 'fade'] as const) expect(Math.abs(end[ch] ?? 0), `${style} ${seed} ${ch}`).toBeLessThan(0.01)
      expect(Math.abs((end.rot ?? 0) % 360), `${style} ${seed}`).toBeLessThan(0.01)
    }
  }
  for (const [name, clip] of Object.entries(ENTRANCES)) {
    const end = sample(clip, clip.ms)
    for (const ch of ['x', 'y', 'fade', 'sx'] as const) expect(Math.abs(end[ch] ?? 0), name).toBeLessThan(0.01)
  }
})

test('the winner of a round lands every blow, and only on the other one', () => {
  for (let seed = 1; seed < 60; seed++) {
    const scene = hit(1, seed % 2 ? null : 'dash flurry hopback', 0.9, dice(seed))
    expect(scene.lands.length).toBeGreaterThan(0)
    expect(scene.lands.every((l) => l.on === 0 && l.clean && l.ms <= scene.ms)).toBe(true)
  }
})

test('a dead heat means both attack and nothing gets through', () => {
  for (let seed = 1; seed < 60; seed++) {
    const { lands } = clash(dice(seed))
    expect(new Set(lands.map((l) => l.on)).size).toBe(2)
    expect(lands.some((l) => l.clean)).toBe(false)
  }
})

test('there is a lot to choose from', () => {
  expect(Object.keys(EFFECTS).length).toBeGreaterThan(50)
  expect(Object.keys(GROUPS.strike).length).toBeGreaterThan(12)
  expect(Object.keys(GROUPS.defend).length).toBeGreaterThan(7)
  expect(() => perform('moonwalk nosuchmove')).toThrow('No move called nosuchmove')
})
