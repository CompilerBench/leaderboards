import { STOPS } from './moves'
import type { Defense } from './moves'
import type { Show, Spot } from './particles'
import type { Blow } from './show'

const rand = (a: number, b: number) => a + Math.random() * (b - a)

/** Every blow that connects gets this, scaled by how hard it is. */
export function impact(s: Show, { to, floor, color, way, power }: Blow) {
  s.add('glow', to, color, { size: 40, grow: 120 * power, life: 420 })
  s.ring(to, '#fff', 90 + 130 * power, 340)
  s.ring(to, color, 130 + 240 * power, 520)
  s.burst(to, color, Math.round(18 + 60 * power), 420 + 620 * power, way)
  if (power > 0.5) {
    s.shards(to, color, Math.round(18 * power), 460)
    s.ring({ x: to.x, y: floor }, color, 340 * power, 620, 0.22)
    s.dust({ x: to.x, y: floor }, 8)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + rand(-0.15, 0.15)
      const near = 60 + 40 * power
      s.ray({ x: to.x + Math.cos(a) * near, y: to.y + Math.sin(a) * near }, { x: to.x + Math.cos(a) * (near + 160 * power), y: to.y + Math.sin(a) * (near + 160 * power) }, color, 1.6, 300)
    }
  }
}
/** A small win: a few sparks where the glove lands, and nothing else. */
export function tap(s: Show, { to, color, way, power }: Blow) {
  s.burst(to, color, Math.round(6 + 30 * power), 320, way)
}
/** Nobody gets hurt: sparks when it was stopped, only wind when it missed. */
export function guard(s: Show, p: Spot, defense: Defense, way: 1 | -1) {
  if (!STOPS.includes(defense)) {
    for (const y of [-26, -8, 12]) s.ray({ x: p.x - 90 * way, y: p.y + y }, { x: p.x + 130 * way, y: p.y + y * 1.6 }, '#dff4ff', 1.8, 240)
    return
  }
  s.ring(p, '#fff', defense === 'parry' ? 130 : 80, 320)
  s.burst(p, defense === 'parry' ? '#ffe9b0' : '#e8dccb', defense === 'parry' ? 30 : 12, 520)
}

/** What a walk-on does to the floor. `p` is where the feet land. */
export function arrive(s: Show, how: string, p: Spot, color: string, lands: number[], tall: number) {
  const body = { x: p.x, y: p.y - 90 }
  if (how === 'portal') for (let i = 0; i < 5; i++) s.after(i * 110, () => s.add('ring', body, i % 2 ? '#fff' : color, { size: 20, grow: 120, life: 560, turn: 1.3 }))
  if (how === 'beam') { s.ray({ x: p.x, y: -20 }, p, color, 46, 900); s.gather(body, color, 420) }
  if (how === 'elevator') { for (let i = 0; i < 16; i++) s.after(i * 50, () => s.add('spark', { x: p.x + rand(-80, 80), y: p.y }, color, { vy: rand(-420, -200), life: 560, size: 3 })) }
  if (how === 'cannon') s.burst({ x: p.x < 400 ? 0 : p.x + 200, y: tall * 0.55 }, '#ffc648', 40, 800)
  if (how === 'assemble') s.gather(body, color, 700, 46)
  for (const ms of lands) s.after(ms, () => { s.dust(p, 11, 1.5); s.ring(p, color, 190, 560, 0.22); s.burst(p, color, 12, 380) })
}
