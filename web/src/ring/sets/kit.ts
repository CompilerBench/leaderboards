import { AdditiveBlending, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'
import type { BufferGeometry, Color, Fog, Group, Material, PointLight, SpotLight, Texture } from 'three'
import { paint } from '../paint'
import type { FanKind } from '../crowd'
import type { Show } from '../shows'

export interface Lamp { color: string; power: number; at: [number, number, number] }
/** How a place is lit. No two places should look like the same room with other wallpaper. */
export interface Light {
  /** The lamp that throws the shadows. */
  key: Lamp & { wide: number; soft: number }
  sky: string
  ground: string
  ambient: number
  /** The big light behind the stage. The middle of the picture is bright, the sides are dark, and shadows fall towards you. */
  pool: { color: string; power: number; at: [number, number]; wide: number; tall: number; /** What is left of the scenery at the sides. */ dark: number; /** The lamp on the floor. */ lamp: number }
  /** Coloured light from behind, left and right. */
  edges: [string, string]
  mist: number
  /** Two free lamps. `tick` may move them and make them flicker. */
  lamps: [Lamp, Lamp]
  /** Roof lamps in the fighters' colours, 0 for none. */
  beams: number
  /** Shafts of light that run from the bright middle past everybody in front of it. 0 for none. */
  rays: number
  /** The last touch of colour: what goes into the shadows, and into the light. */
  grade: { low: string; high: string }
}
/** What is in the air. Each falls, floats or turns in its own way. */
export type Weather = 'ember' | 'petal' | 'bit' | 'snow' | 'firefly'
/** What `tick` may move. */
export interface Rig { lamps: PointLight[]; key: SpotLight }

/** A place to fight. Far things are drawn blurred, near things share the light with the fighters. */
export interface RingSet {
  far: Group
  near: Group
  fog: Fog
  floor: { map: Texture; mirror: number }
  /** The lit lip at the back of the stage, and the colour of the haze. */
  edge: string
  light: Light
  /** How this place puts the two fighters on display. */
  show: Show
  /** Who comes to watch here. */
  fans: FanKind
  weather: { kind: Weather; color: string; n: number; size: number; fall: number; drift: number; lit: boolean }
  tick: (time: number, dt: number, rig: Rig) => void
  /** What the place does when somebody gets hit. */
  react?: (power: number, color: Color) => void
}

export const basic = (color: string, bright = 1, more: Partial<MeshBasicMaterial> = {}) => {
  const m = new MeshBasicMaterial({ color, ...(more as object) })
  m.color.multiplyScalar(bright)
  return m
}
export const put = (to: Group, g: BufferGeometry, m: Material, x = 0, y = 0, z = 0) => {
  const mesh = new Mesh(g, m)
  mesh.position.set(x, y, z)
  to.add(mesh)
  return mesh
}
export const backdrop = (to: Group, draw: (c: CanvasRenderingContext2D) => void) => put(to, new PlaneGeometry(110, 44), new MeshBasicMaterial({ map: paint(1024, 410, draw), fog: false }), 0, 12, -70)
/** One mesh for many copies. */
export function copies(to: Group, g: BufferGeometry, m: Material, places: Matrix4[]) {
  const mesh = new InstancedMesh(g, m, places.length)
  places.forEach((p, i) => mesh.setMatrixAt(i, p))
  mesh.frustumCulled = false
  to.add(mesh)
  return mesh
}
export const put4 = (x: number, y: number, z: number, sx = 1, sy = sx, sz = sx) => new Matrix4().makeScale(sx, sy, sz).setPosition(x, y, z)
/** The centre circle every arena floor has. */
export function circle(c: CanvasRenderingContext2D, ink: string) {
  c.strokeStyle = ink
  const [x, y] = [c.canvas.width / 2, c.canvas.height / 2]
  for (const [r, w] of [[190, 9], [168, 3]] as const) {
    c.lineWidth = w
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.stroke()
  }
}

/** A flat sheet of light that fades out along its height. */
export function sheet(w: number, h: number, color: string, much: number) {
  const map = paint(64, 64, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 64)
    g.addColorStop(0, '#fff')
    g.addColorStop(1, '#000')
    c.fillStyle = g
    c.fillRect(0, 0, 64, 64)
    // Soft sides.
    const s = c.createLinearGradient(0, 0, 64, 0)
    for (const [at, a] of [[0, 1], [0.35, 0], [0.65, 0], [1, 1]] as const) s.addColorStop(at, `rgb(0 0 0/${a})`)
    c.fillStyle = s
    c.fillRect(0, 0, 64, 64)
  })
  return new Mesh(new PlaneGeometry(w, h), basic(color, much, { map, transparent: true, blending: AdditiveBlending, depthWrite: false, side: 2, fog: false }))
}
