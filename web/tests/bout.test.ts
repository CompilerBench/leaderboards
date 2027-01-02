import { expect, test } from 'vitest'
import { called, counts, field, find, headline, load, margin, ratio, reach, shelf, shown, standing, verdict } from '../src/lib/arena'
import { stage } from '../src/lib/bout'
import { judge, match, points } from '../src/lib/score'
import type { Fighter } from '../src/lib/types'
import { t } from '../src/lib/words'
import { published } from './page'

const data = load(published())
const real = data.real.map((id) => find(data, id)!)
const blank: Fighter = { ...real[0]!, id: 'blank-only', lang: 'blank', name: 'Blank', loads: null, skin: { id: 'blank-only', name: 'only', how: '', tags: [] } }
const swap = (f: Fighter, moves: Fighter['moves']): Fighter => ({ ...f, moves })
const mean = (list: number[]) => list.reduce((sum, n) => sum + n, 0) / list.length
const NONE = [0, 0, 0, 0, 0, 0]

const SHOW = { draw: data.draw, knockout: 70, usual: data.axes.map(() => null) }

test('five times faster beats 1.1 times quicker to build', () => {
  const m = judge([0, Math.log(1.1), 0, 0, 0, 0], [0, 0, 0, Math.log(5), 0, 0], SHOW)
  expect(m.winner).toBe(0)
  expect(m.score).toBeGreaterThan(54)
  expect(m.rounds[3]! - 50).toBeGreaterThan(10 * (50 - m.rounds[1]!))
})

test('half as much takes 67 points of 100, and nobody can take more than the round', () => {
  expect(points(0, Math.log(2))).toBeCloseTo(200 / 3, 9)
  expect([points(null, 1), points(1, null), points(1, 1)]).toEqual([50, 50, 50])
  expect(judge(NONE, [90, 0, 0, 0, 0, 0], SHOW).score).toBeCloseTo(50 + 50 / 6, 9)
  expect(judge(NONE, [0.05, 0, 0, 0, 0, 0], SHOW).winner).toBeNull()
  expect(judge(NONE, NONE.map(() => 90), SHOW)).toMatchObject({ score: 100, knockout: true })
})

test('a bad number counts for more, a usual one does not, and the page says so', () => {
  const usual = [null, 36_000, null, null, null, null]
  const row = (seconds: number) => [0, Math.log(seconds * 1000), 0, 0, 0, 0]
  const [quick, slow] = [judge(row(7.2), row(2), { ...SHOW, usual }), judge(row(90), row(25), { ...SHOW, usual })]
  expect(quick.rounds[1]).toBeCloseTo(slow.rounds[1]!, 6)
  expect(quick.weights[1]).toBeCloseTo(1, 1)
  expect(slow.weights[1]).toBeCloseTo(Math.hypot(1, 2.5), 9)
  expect(slow.score).toBeLessThan(quick.score - 3)
  expect(data.axes.filter((_, i) => data.usual[i] !== null).map((a) => a.id)).toEqual(['dev-loop', 'peak', 'memory'])
  expect(judge([-3, 20, -3, -3, -3, -3], row(5), { ...SHOW, usual }).score).toBeLessThan(1)
  const [first, last] = data.ladder.map((r) => find(data, r.skin)!).toSorted((a, b) => a.loads![1]! - b.loads![1]!).filter((_, i, all) => i === 0 || i === all.length - 1) as [Fighter, Fighter]
  const w = match(data, first, last)!.weights[1]!
  expect(counts(data, 1, first, last)).toBe(w < 1.05 ? '' : t('round.counts', { times: ratio(w) }))
  expect(w).toBeGreaterThan(1.05)
  expect(stage(data, [first, last]).rounds[1]!.log).toContain(counts(data, 1, first, last))
  expect(counts(data, 0, first, last)).toBe('')
})

test('the life bars follow the score, round by round', () => {
  for (const a of real) for (const b of real) {
    const m = match(data, a, b)!
    expect(m.life).toHaveLength(data.axes.length + 1)
    let ahead = 0
    m.life.slice(1).forEach(([mine, theirs], i) => {
      ahead += (2 * m.rounds[i]! - 100) * m.weights[i]!
      const over = i === data.axes.length - 1
      // Whoever has more life has more points so far, and nobody is out before the last round.
      if (Math.abs(mine - theirs) > 1e-6) expect(Math.sign(mine - theirs)).toBe(Math.sign(ahead))
      expect(mine).toBeLessThanOrEqual(m.life[i]![0])
      expect(theirs).toBeLessThanOrEqual(m.life[i]![1])
      expect(Math.min(mine, theirs) === 0).toBe(over && m.knockout)
    })
    const [mine, theirs] = m.life.at(-1)!
    expect(mine === theirs).toBe(m.winner === null)
  }
})

test('a bar runs empty exactly where a knockout begins', () => {
  const end = (gap: number) => judge(NONE, NONE.map(() => gap), SHOW)
  const edge = Math.log(70 / 30)
  expect(end(edge + 1e-6)).toMatchObject({ knockout: true, life: { 6: [expect.closeTo(100 - 30 / 0.7, 3), 0] } })
  expect(end(edge - 1e-6)).toMatchObject({ knockout: false, life: { 6: [expect.closeTo(100 - 30 / 0.7, 3), 1] } })
})

test('the page and Python agree on every score', () => {
  expect(real.length).toBeGreaterThan(1)
  const langs = [...new Set(real.map((f) => f.lang))]
  for (const f of real) {
    // Every other language counts once, however many skins it brought.
    const mine = mean(langs.filter((lang) => lang !== f.lang).map((lang) => mean(real.filter((g) => g.lang === lang).map((g) => match(data, f, g)!.score))))
    expect(Math.abs(mine - f.skin.score!), f.id).toBeLessThan(0.11)
  }
  for (const row of data.ladder) {
    const best = find(data, row.skin)!
    expect(find(data, row.id)).toBe(best)
    const won = data.ladder.filter((r) => r.id !== row.id).map((r) => match(data, best, find(data, r.skin)!)!.winner)
    expect([0, 1, null].map((side) => won.filter((w) => w === side).length), row.id).toEqual([row.wins, row.losses, row.draws])
  }
})

test('a pair gets the same call from either corner, and the scores add up to 100', () => {
  const flip = { a: 'b', b: 'a', '=': '=' }
  for (const a of real) {
    for (const b of real) {
      if (a === b) continue
      data.axes.forEach((_, i) => expect(verdict(data, b, a, i)).toBe(flip[verdict(data, a, b, i)]))
      expect(match(data, a, b)!.score + match(data, b, a)!.score).toBeCloseTo(100, 6)
    }
  }
})

test('a belt holder beats every other language', () => {
  data.holders.forEach((id, i) => {
    const { holder, rows } = field(data, i)
    expect(holder?.id ?? null).toBe(id)
    if (holder) for (const f of rows.slice(1)) expect(verdict(data, holder, f, i), f.id).toBe('a')
  })
})

test('a stat nobody measured is nobody\'s round', () => {
  const [a, b] = [real[0]!, real[1]!]
  data.axes.forEach((_, i) => {
    if (a.loads![i] !== null) return
    expect([verdict(data, a, b, i), headline(data, a, i), reach(data, a.loads![i], i)]).toEqual(['=', '–', 0])
    expect(stage(data, [a, b]).rounds[i]).toMatchObject({ scored: false, power: 0 })
  })
})

test('moves never change a result', () => {
  const every = Object.assign({}, ...data.fighters.map((f) => f.moves)) as Fighter['moves']
  for (const [one, two] of [[real[0]!, real[1]!], [real[1]!, real.at(-1)!], [real[0]!, blank]] as const) {
    const plain = stage(data, [swap(one, {}), swap(two, {})])
    const loaded = stage(data, [swap(one, every), swap(two, two.moves)])
    expect(loaded.outcome).toEqual(plain.outcome)
    expect(loaded.rounds.map((r) => [r.attacker, r.power, r.margin])).toEqual(plain.rounds.map((r) => [r.attacker, r.power, r.margin]))
  }
})

test('about a third of all rounds are big wins, by one split for every stat, and only those get the show', () => {
  const best = data.ladder.map((r) => find(data, r.skin)!)
  const pairs = best.flatMap((a, i) => best.slice(i + 1).map((b) => [a, b] as const))
  const bouts = pairs.map((p) => stage(data, p))
  const rounds = bouts.flatMap((b) => b.rounds)
  expect(Math.abs(rounds.filter((r) => r.big).length - rounds.length / 3)).toBeLessThanOrEqual(rounds.length / 50)
  expect(Math.abs(bouts.filter((b) => b.outcome.knockout).length - bouts.length / 3)).toBeLessThanOrEqual(bouts.length / 20)
  for (const r of bouts.flatMap((b) => b.rounds)) {
    // Every winner names the move. Only the big ones get the show.
    expect(!!r.special).toBe(r.scored)
    expect(r.power >= 0.8).toBe(r.big)
  }
})

test('nobody throws the same move twice before all of them had a turn', () => {
  const one = swap(blank, real[0]!.moves)
  for (let n = 0; n < 20; n++) {
    const thrown = stage(data, [one, one]).rounds.filter((r) => r.attacker === 0).map((r) => r.special!.id)
    expect(new Set(thrown).size).toBe(thrown.length)
  }
})

test('a fighter without numbers only spars: turns alternate and nobody wins', () => {
  for (const pair of [[blank, real[0]!], [real[0]!, blank], [blank, blank]] as const) {
    const bout = stage(data, pair)
    expect(bout.sparring).toBe(true)
    expect(bout.outcome.winner).toBeNull()
    expect(bout.rounds.map((r) => r.attacker)).toEqual([0, 1, 0, 1, 0, 1])
    expect(bout.rounds.some((r) => r.scored || r.margin)).toBe(false)
    expect(bout.life).toEqual([])
  }
})

test('a fighter cannot beat itself', () => {
  expect(stage(data, [real[0]!, real[0]!]).outcome).toMatchObject({ winner: null, head: 'Draw' })
})

test('ids name a skin or a language, and a mirror match uses the names of the skins', () => {
  for (const f of data.skins) expect(find(data, f.id)).toBe(f)
  for (const f of data.fighters) expect(find(data, f.lang)).toBe(f)
  expect(find(data, 'who')).toBeNull()
  const [one, two] = data.skins.filter((f) => f.lang === 'c') as [Fighter, Fighter]
  expect([called(one, two), called(one, blank)]).toEqual([one.skin.name, 'C'])
})

test('the shelf opens with the top of the ladder and never repeats a bout', () => {
  const bouts = shelf(data)
  expect(bouts[0]!.map((f) => f.lang)).toEqual(data.ladder.slice(0, 2).map((r) => r.id))
  expect(bouts.length).toBeLessThanOrEqual(6)
  expect(new Set(bouts.map((b) => b.map((f) => f.id).join())).size).toBe(bouts.length)
})

test('numbers, reaches and standings read naturally', () => {
  expect([shown(1100, 'ms'), shown(2048, 'MiB'), shown(12.34, 'ms'), shown(5853, 'tokens'), shown(3.004, 'x')]).toEqual(['1.1 s', '2,048 MiB', '12.3 ms', '5,853 tokens', '3.00×'])
  expect([1.05, 4.13, 5000].map(ratio)).toEqual(['1.05×', '4.1×', '5,000×'])
  // A win never reads as 1.00 times better.
  expect([1.0002, 1.003].map(ratio)).toEqual(['1.0002×', '1.003×'])
  expect(margin(real[0]!, real[0]!, 0)).toBe('1.00×')
  expect(reach(data, data.best[0], 0)).toBe(1)
  expect(reach(data, data.best[0]! + 99, 0)).toBe(0.05)
  expect([standing(data, blank), standing(data, find(data, data.ladder[0]!.id)!)]).toEqual(['0 bouts', '#1'])
})
