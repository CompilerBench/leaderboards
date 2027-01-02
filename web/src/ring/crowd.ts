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
  body: Part[]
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

/** Each place has its own crowd. The ducks are here to debug. */
const LOOKS: Record<FanKind, () => Look> = {
  people: () => ({
    across: 44, size: 1, waving: 0.42, lit: 'arm', hand: [0.3, 0.86],
    body: [[new CapsuleGeometry(0.27, 0.7, 4, 10), INK], [ball(0.19, 0, 0.78, 0), INK]],
    badge: [], arm: [[new CapsuleGeometry(0.035, 0.34, 3, 6).translate(0, 0.14, 0), '#fff']],
  }),
  // Lucky cats. One paw is always up.
  cats: () => ({
    across: 25, size: 1.35, waving: 1, hand: [0.27, 0.3],
    body: [
      [ball(0.34, 0, 0, 0, 1, 1.12, 0.85), '#fff6ea'], [ball(0.29, 0, 0.5, 0.02, 1.12, 0.92, 0.9), '#fff6ea'],
      ...pair((s) => new ConeGeometry(0.1, 0.2, 4).translate(s * 0.19, 0.78, 0), '#fff6ea'),
      ...pair((s) => new ConeGeometry(0.055, 0.12, 4).translate(s * 0.19, 0.77, 0.05), '#ff8f8f'),
      ...pair((s) => new BoxGeometry(0.1, 0.025, 0.03).rotateZ(s * 0.35).translate(s * 0.12, 0.53, 0.28), INK),
      [ball(0.03, 0, 0.46, 0.3), '#ff6b7a'], [new CylinderGeometry(0.13, 0.13, 0.04, 16).rotateX(Math.PI / 2).translate(0, 0, 0.3), '#ffc83d'],
    ],
    badge: [[collar(0.24, 0.055, 0.27), '#fff']],
    arm: [[new CapsuleGeometry(0.085, 0.24, 4, 8).translate(0, 0.17, 0.06), '#fff6ea'], [ball(0.105, 0, 0.34, 0.07), '#fff6ea']],
  }),
  ducks: () => ({
    across: 21, size: 1.5, waving: 1, hand: [0.31, 0.05],
    body: [
      [ball(0.38, 0, 0, -0.04, 1, 0.78, 1.1), '#ffd21f'], [ball(0.25, 0, 0.46, 0.06), '#ffd21f'],
      [ball(0.12, 0, 0.42, 0.31, 1.2, 0.42, 0.9), '#ff7a1a'], ...pair((s) => ball(0.042, s * 0.11, 0.53, 0.27), INK),
      ...pair((s) => ball(0.014, s * 0.11 + 0.012, 0.545, 0.306), '#ffffff'),
    ],
    badge: [[collar(0.2, 0.06, 0.26), '#fff']], lit: 'badge',
    arm: [[ball(0.15, 0.06, 0.1, 0, 0.45, 1, 1.2), '#ffc400']],
  }),
  penguins: () => ({
    across: 27, size: 1.3, waving: 1, hand: [0.27, 0.22],
    body: [
      [ball(0.33, 0, 0, 0, 0.95, 1.4, 0.85), '#1b2740'], [ball(0.27, 0, -0.04, 0.09, 0.92, 1.3, 0.8), '#f7fbff'],
      [ball(0.23, 0, 0.5, 0), '#1b2740'], ...pair((s) => ball(0.11, s * 0.085, 0.5, 0.13, 1, 1.15, 0.8), '#f7fbff'),
      ...pair((s) => ball(0.035, s * 0.08, 0.53, 0.215), INK), [new ConeGeometry(0.055, 0.17, 8).rotateX(Math.PI / 2).translate(0, 0.45, 0.28), '#ff9a2e'],
    ],
    badge: [[collar(0.22, 0.075, 0.32), '#fff'], [new BoxGeometry(0.12, 0.3, 0.05).rotateZ(0.16).translate(0.13, 0.12, 0.27), '#fff']],
    arm: [[ball(0.2, 0.02, 0.16, 0, 0.32, 1, 0.6), '#1b2740']],
  }),
  frogs: () => ({
    across: 23, size: 1.4, waving: 1, hand: [0.3, 0.08],
    body: [
      [ball(0.38, 0, 0, 0, 1.05, 0.85, 0.9), '#8fdc4c'], [ball(0.29, 0, -0.05, 0.13, 1, 0.9, 0.8), '#f7fbd0'],
      [ball(0.31, 0, 0.4, 0.04, 1.2, 0.72, 0.95), '#8fdc4c'], [new BoxGeometry(0.4, 0.025, 0.04).translate(0, 0.35, 0.33), INK],
      ...pair((s) => ball(0.125, s * 0.2, 0.62, 0.08), '#8fdc4c'), ...pair((s) => ball(0.09, s * 0.2, 0.64, 0.15), '#fffbe0'), ...pair((s) => ball(0.045, s * 0.2, 0.645, 0.225), INK),
    ],
    badge: [[collar(0.27, 0.06, 0.22), '#fff']],
    arm: [[new CapsuleGeometry(0.06, 0.26, 4, 8).translate(0, 0.16, 0), '#8fdc4c'], [ball(0.1, 0, 0.34, 0, 1.3, 0.7, 0.8), '#b6f06a']],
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
      size: roll(0.88, 1.12) * look.size, beat: roll(0, 6.3), pep: roll(0.6, 1.4), waves: roll() < look.waving, corner: 0,
    }
  })
  for (const f of fans) f.corner = f.x + roll(-3, 3) < 0 ? 0 : 1
  const plain = kind === 'people' ? new MeshBasicMaterial({ color: '#8f86c8', vertexColors: true, fog: false }) : cel({ vertexColors: true, fog: false, shine: 0, rim: 0, haze: LOOK.back.haze })
  const mesh = (parts: Part[], lit: boolean) => {
    if (!parts.length) return null
    const m = new InstancedMesh(lump(parts), lit ? new MeshBasicMaterial({ vertexColors: true, fog: false }) : plain, n)
    m.frustumCulled = false
    root.add(pen(m, kind === 'people' ? 0 : LOOK.back.line))
    return m
  }
  const bodies = mesh(look.body, false)!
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
        bodies.setMatrixAt(i, m)
        badges?.setMatrixAt(i, m)
        const wave = sad ? -2.5 : Math.sin(time * (2 + up * 5) + f.beat) * (0.3 + up * 0.5)
        const s = f.waves && !(sad && look.lit === 'arm') ? 1 : 0
        lean.makeRotationZ(wave - 0.15).multiply(grow.makeScale(s, s, s)).setPosition(look.hand[0], look.hand[1] + up * 0.05, 0)
        arms.setMatrixAt(i, m.multiply(lean))
      })
      for (const each of [bodies, badges, arms]) if (each) each.instanceMatrix.needsUpdate = true
    },
  }
}
export type Crowd = ReturnType<typeof createCrowd>
