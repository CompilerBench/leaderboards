import { spread, type Spot } from './spread'
import type { ArenaData, Fighter, Unit } from './types'
import { headline, ratio } from './arena'
import { decimal } from './words'

export interface Dot extends Spot { f: Fighter; /** Nobody is better at both. */ edge: boolean }
export interface Mark extends Dot { /** Where its logo fits. */ mark: Spot; /** So far from its own point that a line has to join them. */ away: boolean }

export interface Tick { at: number; label: string }

const measured = (fighters: readonly Fighter[], x: number, y: number) => fighters.filter((f) => typeof f.loads?.[x] === 'number' && typeof f.loads[y] === 'number')
/** How far along an axis a load is. Less is further. Loads are logarithms, so equal steps are equal factors. */
function ruler(loads: readonly number[], room: number, pad: number) {
  const [low, high] = [Math.min(...loads), Math.max(...loads)]
  return { low, high, at: (load: number) => pad + (high === low ? 0.5 : (high - load) / (high - low)) * (room - 2 * pad) }
}

/** Everybody measured in both stats, at their own point. Right and up are better. */
export function plot(fighters: readonly Fighter[], x: number, y: number, wide: number, high: number, pad: number): Dot[] {
  const all = measured(fighters, x, y)
  const scale = (axis: number, room: number) => {
    const { at } = ruler(all.map((f) => f.loads![axis]!), room, pad)
    return (f: Fighter) => at(f.loads![axis]!)
  }
  const [across, up] = [scale(x, wide), scale(y, high)]
  return all.map((f) => ({ f, x: across(f), y: high - up(f), edge: !all.some((g) => g !== f && g.loads![x]! <= f.loads![x]! && g.loads![y]! <= f.loads![y]!) }))
}

/** The unit of a stat, or null when it mixes several. Such a stat has no unit of its own, only a distance to the best. */
export function unitOf(data: ArenaData, axis: number): Unit | null {
  const [first, ...rest] = data.axes[axis]!.parts
  return rest.every((p) => p.unit === first!.unit) ? first!.unit : null
}

/** What the axis says about somebody. */
export function reading(data: ArenaData, f: Fighter, axis: number): string {
  if (unitOf(data, axis) || typeof f.loads?.[axis] !== 'number') return headline(data, f, axis)
  return ratio(Math.exp(f.loads[axis]! - Math.min(...data.fighters.flatMap((g) => g.loads?.[axis] ?? []))))
}

const STEPS = [[1, 1.5, 2, 3, 4, 5, 6, 8], [1, 2, 3, 5], [1, 2, 5], [1, 3], [1]]
function label(value: number, unit: Unit | null): string {
  const seconds = unit === 'ms' && value >= 1000
  const n = Number((seconds ? value / 1000 : value).toPrecision(2))
  const digits = String(n).split('.')[1]?.length ?? 0
  return `${decimal(n, digits)}${unit ? ` ${seconds ? 's' : unit}` : '×'}`
}
/** Round numbers along one axis of `plot`, as many as fit `gap` apart. `across` for the one that goes right. */
export function ticks(data: ArenaData, x: number, y: number, across: boolean, room: number, pad: number, gap: number): Tick[] {
  const axis = across ? x : y
  const loads = measured(data.fighters, x, y).map((f) => f.loads![axis]!)
  const { low, high, at } = ruler(loads, room, pad)
  if (!(high > low)) return []
  const unit = unitOf(data, axis)
  const zero = unit ? 0 : low
  const all = STEPS.map((steps) => {
    const out: Tick[] = []
    for (let ten = Math.floor((low - zero) / Math.LN10) - 1; ten <= (high - zero) / Math.LN10 + 1; ten++) {
      for (const step of steps) {
        const value = step * 10 ** ten
        const place = at(Math.log(value) + zero)
        // Nobody is better than the best.
        if (place >= gap / 4 && place <= room - gap / 4 && (unit || value > 0.99)) out.push({ at: across ? place : room - place, label: label(value, unit) })
      }
    }
    return out.toSorted((a, b) => a.at - b.at)
  })
  return all.find((list) => list.every((tick, i) => !i || tick.at - list[i - 1]!.at >= gap)) ?? all.at(-1)!
}

/** Logos need more room than points do. */
export function marks(dots: readonly Dot[], size: number, wide: number, high: number): Mark[] {
  const spots = spread(dots, size + 6, wide, high)
  return dots.map((d, i) => ({ ...d, mark: spots[i]!, away: Math.hypot(d.x - spots[i]!.x, d.y - spots[i]!.y) > size * 0.3 }))
}

/** Along everybody on the edge, from the left side down to the bottom. */
export function outline(dots: readonly Dot[], high: number): string {
  const steps = dots.filter((d) => d.edge).toSorted((a, b) => a.x - b.x)
  return steps.length ? `M0 ${steps[0]!.y.toFixed(1)}${steps.map((d) => `V${d.y.toFixed(1)}H${d.x.toFixed(1)}`).join('')}V${high}` : ''
}

/** Whoever is closest to the pointer, if anybody is close. */
export function nearest(dots: readonly Dot[], at: Spot, reach: number): Dot | null {
  const far = (d: Dot) => Math.hypot(d.x - at.x, d.y - at.y)
  const best = dots.toSorted((a, b) => far(a) - far(b))[0]
  return best && far(best) <= reach ? best : null
}
