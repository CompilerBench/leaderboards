import { BoxGeometry, BufferAttribute, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, Group, InstancedMesh, Matrix4, MeshBasicMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { cel, pen } from './cel'
import { LOOK } from './look'
import { dice } from './paint'

export type FanKind = 'people' | 'cats' | 'ducks' | 'penguins' | 'frogs'
type Part = [shape: BufferGeometry, color: string]
interface Look {
  /** How many sit in a row, and how much bigger than a person each one is. */
  across: number
  size: number
  /** Everybody is one of these. A crowd of twins looks like wallpaper. */
  bodies: Part[][]
  /** The part in the colour of the fighter they came for. */
  badge: Part[]
  /** What they wave, and where it is attached. */
  arm: Part[]
  hand: [number, number]
  /** The badge or the arm glows. */
  lit?: 'arm' | 'badge'
  /** Only some people bring a light stick. Every cat has a paw. */
  waving: number
}

const ball = (r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => new SphereGeometry(r, 14, 10).scale(sx, sy, sz).translate(x, y, z)
const collar = (r: number, thick: number, y: number) => new TorusGeometry(r, thick, 6, 18).rotateX(Math.PI / 2).translate(0, y, 0)
const pair = (make: (side: number) => BufferGeometry, color: string): Part[] => [-1, 1].map((s) => [make(s), color])
const INK = '#17121f'

/** Somebody from the city: a coat, a head, and hair of their own. */
function person(coat: string, skin: string, hair: string, style: number): Part[] {
  const parts: Part[] = [
    [new CapsuleGeometry(0.2, 0.55, 5, 14).scale(1.28, 1, 0.82).translate(0, -0.06, 0), coat], [ball(0.15, 0, 0.34, 0, 1.95, 0.62, 1), coat], [new CylinderGeometry(0.07, 0.08, 0.14, 10).translate(0, 0.47, 0), skin], [ball(0.155, 0, 0.66, 0.01, 0.92, 1.12, 0.98), skin],
    ...pair((s) => new CapsuleGeometry(0.066, 0.42, 4, 8).rotateZ(s * 0.24).translate(s * 0.33, 0.06, 0.04), coat), ...pair((s) => ball(0.07, s * 0.39, -0.2, 0.06), skin),
  ]
  const top = ball(0.172, 0, 0.71, -0.025, 0.98, 1, 1)
  if (style === 0) parts.push([top, hair], [new CylinderGeometry(0.045, 0.1, 0.5, 8).translate(0, 0.52, -0.14), hair]) // long
  if (style === 1) parts.push([ball(0.27, 0, 0.78, -0.04, 1.05, 0.95, 1), hair]) // round and proud
  if (style === 2) parts.push([top, hair], [new CylinderGeometry(0.19, 0.19, 0.03, 16).scale(1, 1, 1.5).translate(0, 0.74, 0.1), hair]) // a cap
  if (style === 3) parts.push(...[0, 1, 2, 3, 4].map((i): Part => [new ConeGeometry(0.05, 0.2, 6).rotateX(-0.5 + i * 0.26 - 0.3).translate(0, 0.9 - Math.abs(i - 1.5) * 0.02, 0.1 - i * 0.07), hair])) // a mohawk
  if (style === 4) parts.push([top, hair], [ball(0.1, 0, 0.92, -0.06), hair], [new TorusGeometry(0.18, 0.025, 6, 20, Math.PI).translate(0, 0.68, 0), '#22203a'], ...pair((s) => ball(0.06, s * 0.17, 0.66, 0, 0.6, 1, 1), '#ff5cb0')) // a bun and headphones
  if (style === 5) parts.push([top, hair], [new ConeGeometry(0.2, 0.3, 14).scale(1.1, 1, 1.1).translate(0, 0.5, -0.06), coat]) // a hood
  return parts
}
const cat = (coat: string, patch: string): Part[] => [
  [ball(0.34, 0, 0, 0, 1, 1.12, 0.85), coat], [ball(0.24, 0, -0.03, 0.13, 0.95, 1.1, 0.75), '#fff6ea'], [ball(0.29, 0, 0.5, 0.02, 1.16, 0.9, 0.9), coat],
  [ball(0.17, 0.14, 0.62, 0.06, 1, 0.8, 1), patch], [ball(0.19, -0.2, -0.05, -0.04, 1, 1.2, 1), patch], [ball(0.13, 0, 0.42, 0.2, 1.25, 0.75, 0.8), '#fff6ea'],
  ...pair((s) => new ConeGeometry(0.11, 0.24, 4).rotateZ(-s * 0.2).translate(s * 0.2, 0.77, 0), patch), ...pair((s) => new ConeGeometry(0.058, 0.14, 4).rotateZ(-s * 0.2).translate(s * 0.2, 0.765, 0.05), '#ff8f8f'),
  ...pair((s) => new TorusGeometry(0.052, 0.014, 5, 10, Math.PI).translate(s * 0.125, 0.52, 0.275), INK),
  [ball(0.028, 0, 0.455, 0.315), '#ff6b7a'], [new CylinderGeometry(0.13, 0.13, 0.04, 16).rotateX(Math.PI / 2).translate(0, 0, 0.32), '#ffc83d'], [new TorusGeometry(0.2, 0.05, 7, 16, 3.6).rotateZ(-0.4).translate(-0.34, 0, -0.16), patch],
]
const duck = (extra: Part[] = []): Part[] => [
  [ball(0.38, 0, 0, -0.04, 1, 0.78, 1.1), '#ffd21f'], [ball(0.25, 0, 0.46, 0.06), '#ffd21f'], [new ConeGeometry(0.13, 0.26, 8).rotateX(-2.1).translate(0, 0.16, -0.42), '#ffc400'],
  [ball(0.13, 0, 0.44, 0.31, 1.2, 0.28, 0.95), '#ff8a2a'], [ball(0.11, 0, 0.395, 0.29, 1.1, 0.24, 0.9), '#e65f12'], ...pair((s) => ball(0.046, s * 0.11, 0.53, 0.265), INK), ...pair((s) => ball(0.016, s * 0.11 + 0.014, 0.548, 0.305), '#ffffff'), ...extra,
]
const penguin = (extra: Part[] = []): Part[] => [
  [ball(0.33, 0, 0, 0, 0.95, 1.4, 0.85), '#1b2740'], [ball(0.27, 0, -0.04, 0.09, 0.92, 1.3, 0.8), '#f7fbff'], [ball(0.23, 0, 0.5, 0), '#1b2740'], ...pair((s) => ball(0.11, s * 0.085, 0.5, 0.13, 1, 1.15, 0.8), '#f7fbff'),
  ...pair((s) => ball(0.035, s * 0.08, 0.53, 0.215), INK), ...pair((s) => ball(0.05, s * 0.15, 0.44, 0.17, 1, 0.7, 0.5), '#ffb3a8'), [new ConeGeometry(0.055, 0.17, 8).rotateX(Math.PI / 2).translate(0, 0.45, 0.28), '#ff9a2e'], ...extra,
]
const frog = (skin: string, belly: string, extra: Part[] = []): Part[] => [
  [ball(0.38, 0, 0, 0, 1.05, 0.85, 0.9), skin], [ball(0.29, 0, -0.05, 0.13, 1, 0.9, 0.8), belly], [ball(0.31, 0, 0.4, 0.04, 1.2, 0.72, 0.95), skin], [new TorusGeometry(0.2, 0.014, 5, 16, Math.PI).rotateZ(Math.PI).translate(0, 0.42, 0.3), INK],
  ...pair((s) => ball(0.125, s * 0.2, 0.62, 0.08), skin), ...pair((s) => ball(0.09, s * 0.2, 0.64, 0.15), '#fffbe0'), ...pair((s) => ball(0.045, s * 0.2, 0.645, 0.225), INK), ...[0, 1, 2, 3].map((i): Part => [ball(0.05, -0.26 + i * 0.17, 0.2 + (i % 2) * 0.3, 0.2 - Math.abs(i - 1.5) * 0.05, 1, 1, 0.6), belly]), ...extra,
]
const hat = (r: number, h: number, y: number, color: string, band: string): Part[] => [[new CylinderGeometry(r * 1.55, r * 1.55, 0.03, 18).translate(0, y, 0), color], [new CylinderGeometry(r, r * 0.94, h, 18).translate(0, y + h / 2, 0), color], [new CylinderGeometry(r * 1.02, r * 1.02, h * 0.24, 18).translate(0, y + h * 0.16, 0), band]]
const beanie = (color: string): Part[] => [[ball(0.235, 0, 0.56, -0.005, 1.02, 0.95, 1.02).translate(0, 0.03, -0.02), color], [new TorusGeometry(0.215, 0.045, 7, 20).rotateX(1.45).translate(0, 0.6, 0), '#ffffff'], [ball(0.075, 0, 0.84, -0.02), '#ffffff']]
const phones = (y: number, r: number): Part[] => [[new TorusGeometry(r, 0.03, 6, 20, Math.PI).translate(0, y, 0), '#26324a'], ...pair((s) => new CylinderGeometry(0.09, 0.09, 0.08, 14).rotateZ(Math.PI / 2).translate(s * r, y, 0.02), '#3ad0ff')]

/** Each place has its own crowd. The ducks are here to debug. */
const LOOKS: Record<FanKind, () => Look> = {
  people: () => ({
    across: 40, size: 1.06, waving: 0.42, lit: 'arm', hand: [0.38, 0.5],
    bodies: [person('#6a3fa8', '#f0b890', '#2a1626', 0), person('#22508a', '#8a5638', '#1a0f18', 1), person('#a83a5e', '#e8a880', '#ffd257', 2), person('#2c2a4a', '#c98660', '#ff4fa3', 3), person('#2f7a78', '#ffd0a8', '#5a2c20', 4), person('#4a4560', '#6a3f2c', '#120c14', 5)],
    badge: [], arm: [[new CapsuleGeometry(0.03, 0.36, 3, 8).translate(0, 0.3, 0), '#fff'], [new CapsuleGeometry(0.055, 0.34, 3, 8).translate(0, -0.08, 0), '#3a2a5a']],
  }),
  // Lucky cats. One paw is always up.
  cats: () => ({
    across: 25, size: 1.35, waving: 1, hand: [0.27, 0.3],
    bodies: [cat('#fff6ea', '#fff6ea'), cat('#fff0dc', '#e8883a'), cat('#3a2c3c', '#3a2c3c'), cat('#f0a050', '#c86a2a'), cat('#c8b8b4', '#6a5a62')],
    badge: [[collar(0.24, 0.055, 0.27), '#fff']],
    arm: [[new CapsuleGeometry(0.085, 0.24, 4, 8).translate(0, 0.17, 0.06), '#fff6ea'], [ball(0.105, 0, 0.34, 0.07), '#fff6ea'], ...[-1, 0, 1].map((s): Part => [ball(0.026, s * 0.045, 0.37 - Math.abs(s) * 0.015, 0.165), '#ff8f8f'])],
  }),
  ducks: () => ({
    across: 21, size: 1.5, waving: 1, hand: [0.31, 0.05],
    bodies: [duck(), duck(hat(0.14, 0.24, 0.66, '#232a48', '#ff5a5a')), duck(phones(0.48, 0.25)), duck([...pair((s) => new TorusGeometry(0.075, 0.014, 6, 18).translate(s * 0.1, 0.53, 0.285), '#1b2740'), [new BoxGeometry(0.06, 0.014, 0.014).translate(0, 0.54, 0.3), '#1b2740']])],
    badge: [[collar(0.2, 0.06, 0.26), '#fff']], lit: 'badge',
    arm: [[ball(0.15, 0.06, 0.1, 0, 0.45, 1, 1.2), '#ffc400']],
  }),
  penguins: () => ({
    across: 27, size: 1.3, waving: 1, hand: [0.27, 0.22],
    bodies: [penguin(), penguin(beanie('#ff5a5a')), penguin(beanie('#4a7dff')), penguin([...pair((s) => ball(0.1, s * 0.23, 0.52, 0, 0.7, 1, 1), '#ffb84d'), [new TorusGeometry(0.225, 0.024, 6, 20, Math.PI).translate(0, 0.52, 0), '#ffb84d']])],
    badge: [[collar(0.22, 0.075, 0.32), '#fff'], [new BoxGeometry(0.12, 0.3, 0.05).rotateZ(0.16).translate(0.13, 0.12, 0.27), '#fff']],
    arm: [[ball(0.2, 0.02, 0.16, 0, 0.32, 1, 0.6), '#1b2740']],
  }),
  frogs: () => ({
    across: 23, size: 1.4, waving: 1, hand: [0.3, 0.08],
    bodies: [frog('#8fdc4c', '#f7fbd0'), frog('#3aa8e0', '#ffd24a'), frog('#ff7a3a', '#fff0c0'), frog('#5fbf4a', '#e8f7b0', [[new ConeGeometry(0.42, 0.2, 7).translate(0, 0.82, 0), '#2f8a3c'], [new CylinderGeometry(0.014, 0.014, 0.16, 5).translate(0, 0.96, 0), '#2f8a3c']])],
    badge: [[collar(0.27, 0.06, 0.22), '#fff']],
    arm: [[new CapsuleGeometry(0.06, 0.26, 4, 8).translate(0, 0.16, 0), '#8fdc4c'], ...[-1, 0, 1].map((s): Part => [ball(0.05, s * 0.07, 0.36 - Math.abs(s) * 0.03, 0), '#b6f06a'])],
  }),
}

/** Many small shapes in one, each with its own colour. */
function lump(parts: Part[]) {
  for (const [g, color] of parts) {
    const c = new Color(color)
    g.setAttribute('color', new BufferAttribute(new Float32Array(Array.from({ length: g.attributes.position!.count }, () => c.toArray()).flat()), 3))
  }
  const all = mergeGeometries(parts.map(([g]) => g))
  parts.forEach(([g]) => g.dispose())
  return all
}

/** Everybody who came to watch. Each fan wears or waves the colour of one fighter. */
export function createCrowd(kind: FanKind) {
  const root = new Group()
  const roll = dice(11)
  const look = LOOKS[kind]()
  const n = look.across * 3
  const fans = Array.from({ length: n }, (_, i) => {
    const row = i % 3
    return {
      x: ((Math.floor(i / 3) + (row % 2) * 0.5) / (look.across - 1) - 0.5) * 26 + roll(-0.15, 0.15), y: -1.2 + 0.25 * look.size + row * (0.24 + 0.1 * look.size), z: -7.4 - row * 1.2,
      size: roll(0.88, 1.12) * look.size, beat: roll(0, 6.3), pep: roll(0.6, 1.4), waves: roll() < look.waving, corner: 0, kind: Math.floor(roll(0, look.bodies.length)), slot: 0,
    }
  })
  // Each kind is one thing to draw, and everybody knows their number in it.
  const sizes = look.bodies.map((_, k) => fans.filter((f) => f.kind === k).map((f, i) => { f.slot = i }).length)
  for (const f of fans) f.corner = f.x + roll(-3, 3) < 0 ? 0 : 1
  const plain = cel({ vertexColors: true, fog: false, shine: 0, rim: 0.7, haze: LOOK.back.haze })
  const mesh = (parts: Part[], lit: boolean, many = n) => {
    if (!parts.length) return null
    const m = new InstancedMesh(lump(parts), lit ? new MeshBasicMaterial({ vertexColors: true, fog: false }) : plain, many)
    m.frustumCulled = false
    root.add(pen(m, LOOK.back.line))
    return m
  }
  const bodies = look.bodies.map((parts, k) => mesh(parts, false, Math.max(1, sizes[k]!))!)
  const badges = mesh(look.badge, look.lit === 'badge')
  const arms = mesh(look.arm, look.lit === 'arm')!
  const flag = badges ?? arms
  const m = new Matrix4()
  const grow = new Matrix4()
  const lean = new Matrix4()
  const p = new Vector3()
  const joy: [number, number] = [0, 0]
  let winner: number | null = null
  return {
    root,
    dress(corner: number, color: Color) {
      const c = color.clone().multiplyScalar(look.lit ? 1.4 : 1)
      fans.forEach((f, i) => { if (f.corner === corner) flag.setColorAt(i, c) })
      if (flag.instanceColor) flag.instanceColor.needsUpdate = true
    },
    /** The winner's side goes wild. The other side sulks. */
    end(corner: number | null) { winner = corner },
    cheer(corner: number, how: number) { joy[corner] = Math.max(joy[corner]!, how) },
    tick(time: number, dt: number, mood: number) {
      for (const c of [0, 1] as const) joy[c] = Math.max(winner === null ? mood * 0.35 : winner === c ? 1 : 0, joy[c] - dt * 0.55)
      fans.forEach((f, i) => {
        const up = joy[f.corner as 0 | 1]
        const sad = winner === 1 - f.corner
        // A happy crowd stops jumping about and does the wave.
        const wild = winner === null ? 0 : up
        const hop = Math.abs(Math.sin(time * (2.4 + up * 4.5) * f.pep + f.beat)) * (0.04 + up * 0.42) * (1 - wild * 0.5) + Math.max(0, Math.sin(time * 3.4 - f.x * 0.55)) ** 3 * 0.75 * wild
        p.set(f.x, f.y + hop - (sad ? 0.12 : 0), f.z)
        // They rock from side to side, and turn a little towards the middle.
        lean.makeRotationZ(Math.sin(time * (1.6 + up * 3) * f.pep + f.beat) * (0.05 + up * 0.1))
        m.makeRotationY(-f.x * 0.035).premultiply(lean).multiply(grow.makeScale(f.size, f.size, f.size)).setPosition(p)
        bodies[f.kind]!.setMatrixAt(f.slot, m)
        badges?.setMatrixAt(i, m)
        const wave = sad ? -2.5 : Math.sin(time * (2 + up * 5) + f.beat) * (0.3 + up * 0.5)
        const s = f.waves && !(sad && look.lit === 'arm') ? 1 : 0
        lean.makeRotationZ(wave - 0.15).multiply(grow.makeScale(s, s, s)).setPosition(look.hand[0], look.hand[1] + up * 0.05, 0)
        arms.setMatrixAt(i, m.multiply(lean))
      })
      for (const each of [...bodies, badges, arms]) if (each) each.instanceMatrix.needsUpdate = true
    },
  }
}
export type Crowd = ReturnType<typeof createCrowd>
