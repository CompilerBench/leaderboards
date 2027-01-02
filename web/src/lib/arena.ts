import type { ArenaData, Fighter, Rank, RawData, Unit, Verdict } from './types'
import type { Corner } from './types'
import { weight } from './score'
import { count, decimal, say, t } from './words'
import type { Token } from './words'

const SHELF = 6

export function load(raw: RawData): ArenaData {
  const teams = raw.fighters.map(({ skins, ...language }) => skins.map((skin): Fighter => (
    { ...language, id: skin.id, lang: language.id, own: language.color, skin, loads: skin.loads ?? null })))
  const skins = teams.flat()
  const best = raw.axes.map((_, i) => {
    const all = skins.flatMap((f) => f.loads?.[i] ?? [])
    return all.length ? Math.min(...all) : null
  })
  // The average fighter reaches half way in every stat, whatever the unit.
  const span = best.map((top, i) => {
    const behind = skins.flatMap((f) => (typeof f.loads?.[i] === 'number' ? f.loads[i]! - top! : []))
    return (2 * behind.reduce((sum, b) => sum + b, 0)) / behind.length || 1
  })
  return { ...raw, fighters: teams.map((team) => team[0]!), skins, best, span }
}

export const isBlank = (f: Fighter) => !f.loads
export const other = (corner: Corner): Corner => (corner === 0 ? 1 : 0)
/** "c-clang" is that skin. "c" is the language in its best one. */
export const find = (data: ArenaData, id: string | null) => data.skins.find((f) => f.id === id) ?? data.fighters.find((f) => f.lang === id) ?? null
/** What a fighter is called in an address: the language, or the skin when it isn't the one that fights for the ladder. */
export const slug = (data: ArenaData, f: Fighter) => (find(data, f.lang)?.id === f.id ? f.lang : f.id)
/** How a skin runs its code, in the reader's language. */
export const howOf = ({ skin }: Fighter) => say(`how.${skin.id}`, skin.how)
/** The same with its version, without the small print compilers put in brackets behind it. */
export const aboutOf = (f: Fighter) => [howOf(f), f.skin.version?.replace(/^\[| *\(.*/g, '')].filter(Boolean).join(' · ')
/** Its special moves, in the reader's language. */
export const kitOf = ({ lang, moves }: Fighter) => Object.entries(moves).map(([id, m]) => ({ id, icon: m.icon, script: m.script, fx: m.fx, name: say(`move.${lang}.${id}`, m.name), feature: say(`move.${lang}.${id}.feature`, m.feature) }))
export const team = (data: ArenaData, f: Fighter) => data.skins.filter((g) => g.lang === f.lang)
/** Two skins of one language go by the name of the skin. */
export const called = (f: Fighter, rival: Fighter) => (f.lang === rival.lang ? f.skin.name : f.name)

/** 1 for the top of the ladder, 0 when not ranked. */
export const place = (data: ArenaData, f: Fighter) => data.ladder.findIndex((r) => r.id === f.lang) + 1
export const beltsOf = (data: ArenaData, f: Fighter) => data.axes.map((axis, i) => ({ axis, i })).filter(({ i }) => find(data, data.holders[i] ?? '')?.lang === f.lang)
/** Without a `rank` it is a place among some of them, so there is no record to show. */
export interface Row { fighter: Fighter; rank: Rank | null; place: string }
/** The ladder, overall or for one round. Only equal numbers share a place. */
export function standings(data: ArenaData, at: number | null): { list: (Row & { rank: Rank })[]; best: Fighter | null } {
  if (at === null) return { list: data.ladder.map((rank, n) => ({ rank, fighter: find(data, rank.skin)!, place: String(n + 1) })), best: null }
  const { holder, rows } = field(data, at, data.ladder.map((r) => find(data, r.skin)!))
  const list = rows.map((fighter, n) => ({ fighter, rank: data.ladder.find((r) => r.id === fighter.lang)!, place: !holder && rows.length > 1 && verdict(data, rows[0]!, fighter, at) === '=' ? '=' : String(n + 1) }))
  return { list, best: rows[0] ?? null }
}

/** What decides, lower is better: the overall score, or one round. */
const weigh = (f: Fighter, at: number | null) => (at === null ? -(f.skin.score ?? 0) : f.loads?.[at] ?? null)
/** Everybody with all of these tags, best first. A language comes in its best skin that has them, which may not be the one it wears on the ladder. */
export function league(data: ArenaData, tags: string[], at: number | null = null): { list: Row[]; best: Fighter | null } {
  const rows = data.fighters.flatMap((f) => {
    const mine = team(data, f).flatMap((skin) => {
      const load = skin.loads && tags.every((tag) => skin.skin.tags.includes(tag)) ? weigh(skin, at) : null
      return load === null ? [] : [{ fighter: skin, load }]
    })
    return mine.toSorted((a, b) => a.load - b.load).slice(0, 1)
  }).toSorted((a, b) => a.load - b.load)
  return { list: rows.map(({ fighter, load }) => ({ fighter, rank: null, place: String(rows.findIndex((r) => r.load === load) + 1) })), best: rows[0]?.fighter ?? null }
}
const mean = (all: number[]) => Math.exp(all.reduce((sum, v) => sum + Math.log(v), 0) / all.length)
/** What a tag is good for in one round: the geometric mean of everybody who has it, each in their best skin, part by part. It is how the parts of one fighter are averaged too. */
export function typical(data: ArenaData, tag: string, axis: number): { load: number; says: string; full: string } | null {
  const all = league(data, [tag], axis).list.flatMap(({ fighter: f }) => (f.skin.parts?.[axis] ? [f.skin.parts[axis]!] : []))
  if (!all.length) return null
  const parts = all[0]!.map((_, n) => mean(all.map((p) => p[n]!)))
  const units = new Set(data.axes[axis]!.parts.map((p) => p.unit))
  return {
    load: parts.reduce((sum, v) => sum + Math.log(v), 0) / parts.length, 
    // Three parts of different kinds don't fit in a few characters, and the first alone could contradict the order.
    says: units.size > 1 && parts.length > 2 ? '' : inShort(data, parts, axis),
    full: data.axes[axis]!.parts.map((p, n) => `${t(`part.${p.id}` as Token)}: ${shown(parts[n]!, p.unit)}`).join('\n'),
  }
}
/** Where this very skin stands in a category, against everybody else's best. */
export function seed(data: ArenaData, f: Fighter, tag: string): { n: number; total: number } | null {
  const rivals = league(data, [tag]).list.filter((r) => r.fighter.lang !== f.lang)
  return f.loads && { n: rivals.filter((r) => weigh(r.fighter, null)! < weigh(f, null)!).length + 1, total: rivals.length + 1 }
}
/** All programs, in the order of the page. */
export const programs = (data: ArenaData) => [...Object.values(data.groups).flat(), ...data.chores]
/** The program before or after this one. It goes round. */
export function beside(data: ArenaData, job: string, way: number): string {
  const all = programs(data)
  return all[(all.indexOf(job) + way + all.length) % all.length]!
}
/** Everybody at one program in their best skin, best first: by speed, or by the code where nobody takes the time. */
export const feats = (data: ArenaData, job: string) => data.fighters
  .map((f) => ({ f, n: (data.chores.includes(job) ? f.skin.more && f.source?.programs[job] : f.skin.more?.jobs[job]?.[0]) ?? Infinity }))
  .filter((r) => r.n < Infinity).toSorted((a, b) => a.n - b.n)
/** Everybody with this tag, measured or not. */
export const members = (data: ArenaData, tag: string) => data.fighters.filter((f) => team(data, f).some((g) => g.skin.tags.includes(tag)))
/** The tags somebody has, by question. */
export const categories = (data: ArenaData) => Object.entries(data.tags).map(([question, tags]) => ({ question, tags: tags.filter((tag) => members(data, tag).length) })).filter((c) => c.tags.length)

export const standing = (data: ArenaData, f: Fighter) => (place(data, f) ? `#${place(data, f)}` : t('roster.unranked'))

export function shown(value: number, unit: Unit): string {
  if (unit === 'x') return `${decimal(value, 2)}×`
  if (unit === 'tokens') return t('unit.tokens', { n: count(Math.round(value)) })
  if (unit === 'ms' && value >= 1000) return `${decimal(value / 1000, 1)} s`
  return `${decimal(value, value >= 100 ? 0 : value >= 1 ? 1 : 2)} ${unit}`
}

/** A whole stat in a few characters: the average of like with like, both of a pair, otherwise the first part. */
export function headline(data: ArenaData, f: Fighter, axis: number): string {
  const values = f.skin.parts?.[axis]
  return values ? inShort(data, values, axis) : f.loads ? '–' : '?'
}
function inShort(data: ArenaData, values: number[], axis: number): string {
  const { parts } = data.axes[axis]!
  const alike = parts.every((p) => p.unit === parts[0]!.unit)
  // Time and memory decide together, so showing only one could make the winner look slower.
  if (!alike && parts.length === 2) return parts.map((p, i) => shown(values[i]!, p.unit)).join(' · ')
  return shown(alike ? Math.exp(values.reduce((sum, v) => sum + Math.log(v), 0) / values.length) : values[0]!, parts[0]!.unit)
}

/** 1 is the best measured fighter, 0.05 the floor. */
export function reach(data: ArenaData, value: number | null | undefined, axis: number): number {
  if (value === null || value === undefined) return 0
  return Math.min(1, Math.max(0.05, 1 - (value - (data.best[axis] ?? value)) / data.span[axis]!))
}

/** A letter for how close to the best that is, one per fifth of the chart. */
export const grade = (far: number) => (far >= 0.8 ? 'A' : far >= 0.6 ? 'B' : far >= 0.4 ? 'C' : far >= 0.2 ? 'D' : 'E')

/** Who has the better number in one round. */
export function verdict(data: ArenaData, a: Fighter, b: Fighter, axis: number): Verdict {
  const x = data.real.indexOf(a.id)
  const y = data.real.indexOf(b.id)
  if (x < 0 || y < 0 || x === y) return '='
  const [low, high] = x < y ? [x, y] : [y, x]
  const pair = (low * (2 * data.real.length - low - 1)) / 2 + high - low - 1
  const v = (data.verdicts[pair * data.axes.length + axis] ?? '=') as Verdict
  if (x < y || v === '=') return v
  return v === 'a' ? 'b' : 'a'
}

/** How many times apart two loads are. */
export const times = (a: number, b: number) => Math.exp(Math.abs(a - b))
/** A tiny lead gets the digits it needs. It never reads as 1.00 times better. */
export const ratio = (n: number) => `${n >= 10 ? count(Math.round(n)) : decimal(n, n > 1 && n < 1.0005 ? 4 : n > 1 && n < 1.005 ? 3 : n < 1.1 ? 2 : 1)}×`
/** What a round counts, in words, when these are in it. Empty while it counts like any other. One fighter alone gives the least it can be. */
export const counts = (data: ArenaData, axis: number, ...fighters: Fighter[]) => {
  const loads = fighters.map((f) => f.loads?.[axis] ?? null)
  const w = loads.includes(null) ? 1 : weight(Math.max(...(loads as number[])), data.usual[axis])
  return w < 1.05 ? '' : t(fighters.length > 1 ? 'round.counts' : 'round.counts.least', { times: ratio(w) })
}
export const margin = (a: Fighter, b: Fighter, axis: number) => ratio(times(a.loads![axis]!, b.loads![axis]!))

/** Everybody measured in one round, best first. The holder leads. */
export function field(data: ArenaData, axis: number, fighters = data.fighters) {
  const holder = find(data, data.holders[axis] ?? '')
  // The champion may be a skin that is not its language's best overall.
  const rows = fighters.map((f) => (holder?.lang === f.lang ? holder : f)).filter((f) => typeof f.loads?.[axis] === 'number')
    .toSorted((a, b) => Number(b === holder) - Number(a === holder) || a.loads![axis]! - b.loads![axis]!)
  return { holder: rows.includes(holder!) ? holder : null, rows }
}

/** What everybody but the first one manages in a stat, on average. Loads are logarithms, so this is the geometric mean. */
export const average = (rows: Fighter[], axis: number) => rows.slice(1).reduce((sum, f) => sum + f.loads![axis]!, 0) / Math.max(1, rows.length - 1)

/** Next to each other on the ladder means a close fight. Then the top against the bottom, and a language against itself. */
export function shelf(data: ArenaData): [Fighter, Fighter][] {
  const real = data.ladder.map((r) => find(data, r.skin)!)
  const bouts: [Fighter, Fighter][] = []
  for (let i = 0; i + 1 < real.length && bouts.length < SHELF - 2; i += 2) bouts.push([real[i]!, real[i + 1]!])
  if (real.length > 2) bouts.push([real[0]!, real.at(-1)!])
  for (const f of real) {
    const [one, two] = team(data, f).filter((g) => g.loads)
    if (one && two) bouts.push([one, two])
  }
  return bouts.slice(0, SHELF)
}
