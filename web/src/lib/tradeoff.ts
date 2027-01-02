import { spread, type Spot } from './spread'
import type { Fighter } from './types'

export interface Dot extends Spot { f: Fighter; /** Nobody is better at both. */ edge: boolean }
export interface Mark extends Dot { /** Where its logo fits. */ mark: Spot; /** So far from its own point that a line has to join them. */ away: boolean }

/** Everybody measured in both stats, at their own point. Right and up are better. */
export function plot(fighters: readonly Fighter[], x: number, y: number, wide: number, high: number, pad: number): Dot[] {
  const all = fighters.filter((f) => typeof f.loads?.[x] === 'number' && typeof f.loads[y] === 'number')
  const scale = (axis: number, room: number) => {
    const loads = all.map((f) => f.loads![axis]!)
    const [low, high] = [Math.min(...loads), Math.max(...loads)]
    return (f: Fighter) => pad + (high === low ? 0.5 : (high - f.loads![axis]!) / (high - low)) * (room - 2 * pad)
  }
  const [across, up] = [scale(x, wide), scale(y, high)]
  return all.map((f) => ({ f, x: across(f), y: high - up(f), edge: !all.some((g) => g !== f && g.loads![x]! <= f.loads![x]! && g.loads![y]! <= f.loads![y]!) }))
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
