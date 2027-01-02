import type { Pose } from './clip'

/**
 * How far a blow reaches, worked out from the drawing: the same joints as in src/ring/body.ts, flat and seen from the side.
 * With it an attacker stops where the fist touches, and not where it comes out at the back.
 * One unit is 100 of the drawing, and a fighter takes up 1.8 of them.
 */
type Point = [x: number, y: number]
export const WIDE = 1.8
/** Half a body, from the middle to where it is hit. */
const HALF = 0.62
/** How far apart two fighters stand when x is 1. See reach() in useCamera.ts. */
const APART = 0.86 * WIDE
/** A blow has to sink in a little to look like one. */
const SINK = 0.12
/** Clockwise, like everything that leans forwards. */
const turn = ([x, y]: Point, deg: number): Point => {
  const [c, s] = [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)]
  return [x * c + y * s, y * c - x * s]
}
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]]
const limb = (root: Point, upper: Point, lower: Point, a = 0, b = 0, long = 0): Point =>
  add(root, turn(add([upper[0] * (1 + long), upper[1] * (1 + long)], turn([lower[0] * (1 + long), lower[1] * (1 + long)], b)), a))

/** How far in front of its own middle a fighter in this pose can hit somebody, in units. */
export function tip(p: Pose): number {
  const { lean = 0, rot = 0, sx = 0, sy = 0, y = 0 } = p
  // They stand a little turned towards you, and whoever spins reaches nowhere sideways.
  const facing = Math.cos(0.42 + (p.turn ?? 0) * Math.PI / 180)
  const parts: [Point, number][] = [
    [limb([0.53, 0.96], [0.23, -0.2], [0.14, 0.28], p.uf, p.lf, p.af), 0.62 + 0.42 * (p.glove ?? 0)],
    [limb([-0.53, 0.96], [-0.23, -0.2], [-0.14, 0.28], p.ub, p.lb, p.ab), 0.62],
    [limb([0.18, 0.52], [0.09, -0.24], [-0.03, -0.28], p.tf, p.sf, p.leg), 0.44],
    [limb([-0.18, 0.52], [-0.07, -0.25], [-0.05, -0.27], p.tb, p.sb, p.leg), 0.44],
    [[0.5, 1.5], 0.3], [[0.5, 0.6], 0.3],
  ]
  const at = parts.map(([q, r]): [x: number, y: number, r: number] => {
    const [a, b] = turn([q[0] * facing, q[1] - 0.91], rot)
    const [c, d] = turn([a * (1 + sx), (b + 0.91) * (1 + sy)], lean)
    return [c, d + y * 0.135, r]
  })
  // Only what is as high as the other one's body can hit it.
  const level = at.filter(([, high]) => high > 0.25 && high < 2.3)
  return Math.max(...(level.length ? level : at).map(([x, , r]) => x + r))
}
/** How much nearer than usual it has to stand for that to touch, in fighter widths. Below 0 is further away. */
export const near = (p: Pose): number => Math.max(-1, Math.min(0.12, (APART - HALF - tip(p) + SINK) / WIDE))
