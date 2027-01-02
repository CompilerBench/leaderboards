import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide, Matrix4, Mesh, PlaneGeometry, Points, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, Vector3 } from 'three'
import type { CanvasTexture, Curve } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { cel } from '../cel'
import { paint } from '../paint'
import type { dice } from '../paint'

/** What scenery is made of: bark, leaves, pines, rock and roofs. Everything is worked out here, and nothing was modelled by hand. */
export type Roll = ReturnType<typeof dice>
const TAU = Math.PI * 2
const mixed = new Color()
const hash = (x: number, y: number) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v) }
/** Smooth noise, from 0 to 1. */
export function noise(x: number, y: number) {
  const [i, j] = [Math.floor(x), Math.floor(y)]
  const [u, v] = [x - i, y - j].map((t) => t * t * (3 - 2 * t)) as [number, number]
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v
}
export const rough = (x: number, y: number, n = 4) => { let [sum, a] = [0, 0.5]; for (let i = 0; i < n; i++) { sum += a * noise(x, y); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; a *= 0.5 } return sum }

/** One colour for a whole shape, or one that depends on the place. */
export function tinted(g: BufferGeometry, color: string | ((p: Vector3, n: Vector3, into: Color) => void)): BufferGeometry {
  const [p, n, c] = [new Vector3(), new Vector3(), new Color()]
  const spots = g.attributes.position!
  const out = new Float32Array(spots.count * 3)
  if (typeof color === 'string') c.set(color)
  for (let i = 0; i < spots.count; i++) {
    if (typeof color !== 'string') color(p.fromBufferAttribute(spots, i), n.fromBufferAttribute(g.attributes.normal!, i), c)
    c.toArray(out, i * 3)
  }
  g.setAttribute('color', new BufferAttribute(out, 3))
  return g
}
/** Many shapes in one, so that they are one thing to draw. All of them have an index, or none. */
export function fused(parts: BufferGeometry[]): BufferGeometry {
  const loose = parts.some((g) => !g.index) ? parts.map((g) => { const flat = g.index ? g.toNonIndexed() : g; if (flat !== g) g.dispose(); return flat }) : parts
  const all = mergeGeometries(loose)
  loose.forEach((g) => g.dispose())
  return all
}
export const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => new BoxGeometry(w, h, d).translate(x, y, z)
export const rod = (r: number, h: number, x = 0, y = 0, z = 0, round = 10, top = r) => new CylinderGeometry(top, r, h, round).translate(x, y, z)

/** A surface from a grid of points. */
function grid(across: number, along: number, at: (u: number, v: number, into: Vector3) => void, round = false) {
  const g = new BufferGeometry()
  const p = new Vector3()
  const spots = new Float32Array((across + 1) * (along + 1) * 3)
  const uv = new Float32Array((across + 1) * (along + 1) * 2)
  const index: number[] = []
  for (let j = 0, k = 0; j <= along; j++) for (let i = 0; i <= across; i++, k++) {
    at(round && i === across ? 0 : i / across, j / along, p)
    p.toArray(spots, k * 3)
    uv.set([i / across, j / along], k * 2)
    if (i < across && j < along) { const a = k, b = k + 1, c = k + across + 1, d = c + 1; index.push(a, b, d, a, d, c) }
  }
  g.setAttribute('position', new BufferAttribute(spots, 3))
  g.setAttribute('uv', new BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

/** One big leaf, painted: ribs, light between them, and for a fruit salad plant the cuts that let the wind through. It is 1 long, from its stalk at the bottom up to its tip. */
export function frondPicture(cuts: boolean, roll: Roll) {
  return paint(256, 512, (c) => {
    const edge = (t: number) => 118 * Math.sin(Math.PI * t ** (cuts ? 0.62 : 0.74)) ** 0.9 + 3
    c.beginPath()
    for (const s of [1, -1]) for (let k = 0; k <= 60; k++) {
      const t = s > 0 ? k / 60 : 1 - k / 60
      c.lineTo(128 + s * edge(t), 508 - t * 500)
    }
    c.closePath()
    c.save()
    c.clip()
    const g = c.createLinearGradient(0, 512, 0, 0)
    g.addColorStop(0, '#4a5a50')
    g.addColorStop(0.35, '#9aa89a')
    g.addColorStop(1, '#f4ffe8')
    c.fillStyle = g
    c.fillRect(0, 0, 256, 512)
    for (let k = 1; k < 11; k++) for (const s of [1, -1]) {
      const y = 508 - k * 44
      const [x2, y2] = [128 + s * 128, y - 74]
      // Every field between two ribs is a little cushion, light at the top and dark below.
      const f = c.createLinearGradient(128, y, 128, y - 44)
      f.addColorStop(0, 'rgb(0 20 10/.34)')
      f.addColorStop(1, 'rgb(255 255 220/.2)')
      c.fillStyle = f
      c.beginPath()
      c.moveTo(128, y)
      c.quadraticCurveTo(128 + s * 70, y - 20, x2, y2)
      c.lineTo(x2, y2 - 44)
      c.quadraticCurveTo(128 + s * 70, y - 64, 128, y - 44)
      c.fill()
      c.strokeStyle = 'rgb(240 255 220/.5)'
      c.lineWidth = 2.4
      c.beginPath()
      c.moveTo(128, y)
      c.quadraticCurveTo(128 + s * 70, y - 20, x2, y2)
      c.stroke()
    }
    c.strokeStyle = '#eaf7d0'
    c.lineWidth = 6
    c.beginPath()
    c.moveTo(128, 512)
    c.lineTo(128, 14)
    c.stroke()
    c.restore()
    if (!cuts) return
    c.globalCompositeOperation = 'destination-out'
    for (let k = 1; k < 9; k++) for (const s of [1, -1]) {
      const y = 480 - k * 46 + roll(-6, 6)
      c.beginPath()
      c.moveTo(128 + s * 134, y - 62)
      c.quadraticCurveTo(128 + s * 74, y - 26, 128 + s * roll(34, 52), y - 8)
      c.quadraticCurveTo(128 + s * 80, y - 44, 128 + s * 134, y - 92)
      c.fill()
    }
    c.globalCompositeOperation = 'source-over'
  })
}
/** The card that leaf is painted on. It hangs over under its own weight, and folds a little along the middle. */
export const frond = (wide: number) => grid(4, 9, (u, v, p) => {
  const x = (u - 0.5) * 2
  p.set(x * wide, v - 0.2 * v ** 3, v ** 2 * 0.5 - Math.abs(x) * wide * 0.4 * (1 - v * 0.4))
})

/** A trunk or a branch along a curve. `thick` says how wide it is at a place along it and around it. */
export function wood(curve: Curve<Vector3>, thick: (along: number, turn: number) => number, along = 18, round = 12) {
  const frames = curve.computeFrenetFrames(along, false)
  const middle = new Vector3()
  return grid(round, along, (u, v, p) => {
    const j = Math.round(v * along)
    const a = u * TAU
    curve.getPointAt(v, middle)
    p.copy(middle).addScaledVector(frames.normals[j]!, Math.cos(a) * thick(v, a)).addScaledVector(frames.binormals[j]!, Math.sin(a) * thick(v, a))
  }, true)
}

/** A bunch of painted leaves. Cut out of the picture, so the edge of a bush is leaves and not a ball. */
export function leaves(kind: 'broad' | 'small' | 'petal', roll: Roll) {
  return paint(256, 256, (c) => {
    const [n, long, wide] = kind === 'broad' ? [26, 74, 0.3] : kind === 'petal' ? [70, 26, 0.72] : [60, 40, 0.34]
    for (let i = 0; i < n; i++) {
      const [a, d] = [roll(0, TAU), Math.sqrt(roll()) * (kind === 'broad' ? 62 : 92)]
      const s = long * roll(0.7, 1.15)
      c.save()
      c.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d)
      c.rotate(a + roll(-0.7, 0.7))
      const v = Math.round(150 + (i / n) * 105 - roll(0, 30))
      c.fillStyle = `rgb(${v} ${v} ${v})`
      c.beginPath()
      c.moveTo(-s * 0.3, 0)
      c.quadraticCurveTo(s * 0.1, -s * wide, s * 0.5, 0)
      c.quadraticCurveTo(s * 0.1, s * wide, -s * 0.3, 0)
      c.fill()
      c.strokeStyle = `rgb(${v - 46} ${v - 46} ${v - 46})`
      c.lineWidth = 1.6
      c.beginPath()
      c.moveTo(-s * 0.3, 0)
      c.lineTo(s * 0.44, 0)
      c.stroke()
      c.restore()
    }
  })
}
export interface Clump { x: number; y: number; z: number; r: number; /** How flat it is. */ flat?: number }
/** Clouds of leaves. Light falls on a clump as if it was round, and the leaves inside are darker than those on top. */
export function foliage(clumps: Clump[], { n, size, top, deep }: { n: number; size: number; top: string; deep: string }, roll: Roll) {
  const count = clumps.length * n
  const [spots, faces, uv, color, index] = [new Float32Array(count * 12), new Float32Array(count * 12), new Float32Array(count * 8), new Float32Array(count * 12), [] as number[]]
  const [dir, right, up, c, dark, lit] = [new Vector3(), new Vector3(), new Vector3(), new Color(), new Color(deep), new Color(top)]
  let k = 0
  for (const { x, y, z, r, flat = 0.7 } of clumps) for (let i = 0; i < n; i++) {
    // Evenly over a ball, each card facing outwards and turned by chance.
    const h = 1 - ((i + 0.5) / n) * 1.7
    const a = i * 2.39996 + roll(-0.3, 0.3)
    const d = Math.sqrt(Math.max(0, 1 - h * h))
    dir.set(Math.cos(a) * d, h, Math.sin(a) * d)
    right.set(-dir.z + roll(-0.5, 0.5), roll(-0.6, 0.6), dir.x + roll(-0.5, 0.5)).normalize()
    up.crossVectors(dir, right).normalize()
    const far = r * roll(0.62, 1)
    const s = size * r * roll(0.7, 1.2)
    c.lerpColors(dark, lit, Math.min(1, Math.max(0, 0.42 + h * 0.5 + roll(-0.16, 0.16))))
    for (const [j, [u, v]] of ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).entries()) {
      const at = (k * 4 + j) * 3
      spots[at] = x + dir.x * far + (right.x * u + up.x * v) * s
      spots[at + 1] = y + (dir.y * far + (right.y * u + up.y * v) * s) * flat
      spots[at + 2] = z + dir.z * far + (right.z * u + up.z * v) * s
      dir.toArray(faces, at)
      c.toArray(color, at)
      uv.set([(u + 1) / 2, (v + 1) / 2], (k * 4 + j) * 2)
    }
    index.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3)
    k++
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(spots, 3))
  g.setAttribute('normal', new BufferAttribute(faces, 3))
  g.setAttribute('uv', new BufferAttribute(uv, 2))
  g.setAttribute('color', new BufferAttribute(color, 3))
  g.setIndex(index)
  return g
}
/** What leaves are made of. They move in the wind, all from one clock. */
export function leafy(map: CanvasTexture, wind: { value: number }, much = 0.05) {
  return cel({
    map, vertexColors: true, alphaTest: 0.5, side: DoubleSide, shine: 0, rim: 0, name: `leafy${much}`,
    before: (s) => {
      s.uniforms.wind = wind
      s.vertexShader = `uniform float wind;\n${s.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
        transformed+=vec3(sin(wind*1.3+position.x*1.7+position.y),sin(wind*1.9+position.z*2.+position.x)*.6,cos(wind*1.1+position.y*2.))*${much.toFixed(3)};`)
      // A leaf has no dark side: the light comes through it.
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;')
    },
  })
}

/** A fir with branches that hang under the snow. Every tier is a skirt with a ragged hem. */
export function fir(roll: Roll, green: string, snow: string) {
  const parts: BufferGeometry[] = [tinted(rod(0.13, 1.2, 0, 0.5, 0, 7, 0.09), '#3b2a2a')]
  const [G, S] = [new Color(green), new Color(snow)]
  const tiers = 8
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1)
    const [r, y, h] = [1.3 * (1 - t) ** 0.85 + 0.16, 0.75 + t * 3.1, 0.95 - t * 0.35]
    const teeth = 18
    const jag = Array.from({ length: teeth }, (_, k) => (k % 2 ? 0.66 : 1) * roll(0.86, 1.12))
    const skirt = (grow: number, lift: number) => grid(teeth, 4, (u, v, p) => {
      const k = Math.round(u * teeth) % teeth
      const out = v * r * grow * (1 - v + v * jag[k]!)
      // Out first, then down.
      p.set(Math.cos(u * TAU) * out, y + h * (1 - v) - 0.34 * v ** 3 * (k % 2 ? 0.4 : 1) + lift, Math.sin(u * TAU) * out)
    }, true)
    parts.push(tinted(skirt(1, 0), (p, _, c) => c.copy(G).multiplyScalar(0.5 + 0.75 * Math.min(1, Math.hypot(p.x, p.z) / r))))
    parts.push(tinted(skirt(roll(0.7, 0.86), 0.055), (p, _, c) => c.copy(S).multiplyScalar(0.8 + 0.2 * Math.min(1, Math.hypot(p.x, p.z) / r))))
  }
  return fused(parts)
}

/** Mountains from noise, with snow wherever it can lie. */
export function range({ wide, deep, tall, seed, low = 0.25 }: { wide: number; deep: number; tall: number; seed: number; low?: number }, rock: string, snow: string, steps = 150) {
  const [R, S] = [new Color(rock), new Color(snow)]
  const high = (x: number, z: number) => {
    const ridge = 1 - Math.abs(rough(x * 0.055 + seed, z * 0.09 + seed, 5) * 2.1 - 1)
    return Math.max(0, ridge ** 2.2 * (0.6 + 0.7 * noise(x * 0.03 + seed * 3, 1)) + 0.34 * (rough(x * 0.5, z * 0.5 + seed, 5) - 0.35) * ridge)
  }
  const g = grid(steps, 44, (u, v, p) => {
    const [x, z] = [(u - 0.5) * wide, (0.5 - v) * deep]
    const rim = Math.sin(Math.PI * Math.min(1, v * 1.04)) ** 0.7
    p.set(x, (low + high(x, z)) * tall * rim, z)
  })
  return tinted(g, (p, n, c) => {
    const lies = Math.min(1, Math.max(0, (n.y - 0.42) * 3.4 + (p.y / tall - 0.45) * 1.5 + (noise(p.x * 0.9, p.z * 0.9) - 0.5) * 0.9))
    c.copy(mixed.copy(R).multiplyScalar(0.75 + 0.5 * noise(p.x * 0.5, p.y * 0.8))).lerp(S, lies)
  })
}

/** A temple roof: it sags in the middle of its slope, and the corners look up. */
export function pagodaRoof(w: number, h: number, d = w, lift = 0.16) {
  const top = 0.34
  const corner = (u: number): [number, number, number] => {
    // Around the four sides, as far along each side as `s` says.
    const side = Math.floor(u * 4) % 4
    const s = (u * 4 - Math.floor(u * 4)) * 2 - 1
    const [x, z] = [[s, 1], [1, -s], [-s, -1], [-1, s]][side] as [number, number]
    return [x, z, Math.abs(s)]
  }
  const shell = (drop: number) => grid(64, 7, (u, v, p) => {
    const [x, z, c] = corner(u)
    const r = top + (1 - top) * (1 - v)
    const up = c ** 4 * lift * w * (1 - v) ** 2.5
    p.set((x * w * r) / 2 * (1 + c ** 6 * 0.05 * (1 - v)), h * v ** 1.55 + up - drop, (z * d * r) / 2 * (1 + c ** 6 * 0.05 * (1 - v)))
  })
  return fused([shell(0), box(w * top * 1.02, h * 0.16, d * top * 1.02, 0, h * 1.02)])
}
/** Roof tiles in rows, for anything that wears `pagodaRoof`. */
export const tiles = (base: string, line: string) => paint(256, 64, (c) => {
  c.fillStyle = base
  c.fillRect(0, 0, 256, 64)
  for (let x = 0; x < 256; x += 8) {
    const g = c.createLinearGradient(x, 0, x + 8, 0)
    g.addColorStop(0, line)
    g.addColorStop(0.5, 'rgb(255 255 255/.16)')
    g.addColorStop(1, line)
    c.fillStyle = g
    c.fillRect(x, 0, 8, 64)
  }
  c.fillStyle = line
  for (let y = 0; y < 64; y += 9) c.fillRect(0, y, 256, 2)
  c.fillStyle = '#ffcf7a'
  c.fillRect(0, 62, 256, 2)
}, [1, 1])

/** A boulder. No two corners are alike. */
export function boulder(roll: Roll, rings = 9) {
  const [a, b] = [roll(0, 50), roll(0, 50)]
  const g = new SphereGeometry(1, rings * 2, rings)
  const spots = g.attributes.position!
  const p = new Vector3()
  for (let i = 0; i < spots.count; i++) {
    p.fromBufferAttribute(spots, i)
    const k = 0.72 + 0.62 * rough(p.x * 1.4 + p.z * 0.8 + a, p.y * 1.4 - p.z * 0.9 + b, 3)
    spots.setXYZ(i, p.x * k, p.y * k, p.z * k)
  }
  const flat = g.toNonIndexed()
  flat.computeVertexNormals()
  return flat
}
/** A flat outline, for anything seen only against the sky. */
export function cutout(points: [number, number][]) {
  const s = new Shape()
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  return new ShapeGeometry(s)
}
export const placed = (x: number, y: number, z: number, turn = 0, s = 1, tall = s) => new Matrix4().makeRotationY(turn).scale(new Vector3(s, tall, s)).setPosition(x, y, z)

/** Small lamps with a halo, all in one. Each spot is x, y, z and how big. */
export function bulbs(spots: [number, number, number, number][], color: string, bright = 1.6) {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(spots.flatMap(([x, y, z]) => [x, y, z])), 3))
  g.setAttribute('wide', new BufferAttribute(new Float32Array(spots.map((s) => s[3])), 1))
  const tint = new Color(color).multiplyScalar(bright)
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { tint: { value: tint }, high: { value: 800 }, t: { value: 0 }, blink: { value: 0 } },
    vertexShader: 'attribute float wide; uniform float high,t,blink; varying float on; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); on=mix(1.,smoothstep(.1,.4,sin(t*2.2+position.x*3.)),blink); gl_PointSize=wide*high*projectionMatrix[1][1]/-p.z*.5; gl_Position=projectionMatrix*p; }',
    fragmentShader: 'uniform vec3 tint; varying float on; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*9.)+.9*smoothstep(.2,.12,d); gl_FragColor=vec4(tint*a*on*smoothstep(1.,.7,d),1.); }',
  })
  const all = new Points(g, m)
  all.frustumCulled = false
  // The dots keep their size in the world, whatever the picture is drawn on.
  all.onBeforeRender = (r) => { m.uniforms.high!.value = r.getRenderTarget()?.height ?? r.domElement.height }
  return all
}

const NOISE = `float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float n(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
  float fb(vec2 p){ return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3+9.)*.15; }`
/** A flat picture that a few lines of shader paint anew in every frame: fire, falling water, clouds, curtains of light. `tint` and `deep` are its colours. */
export function living(w: number, h: number, tint: string, deep: string, body: string, clock: { value: number }, { bright = 1, add = true }: { bright?: number; add?: boolean } = {}) {
  const m = new ShaderMaterial({
    transparent: true, depthWrite: !add, side: DoubleSide, ...(add ? { blending: AdditiveBlending } : {}), uniforms: { t: clock, tint: { value: new Color(tint).multiplyScalar(bright) }, deep: { value: new Color(deep).multiplyScalar(bright) }, much: { value: 1 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v; uniform float t,much; uniform vec3 tint,deep; ${NOISE} void main(){ vec3 c=vec3(0.); float a=1.; ${body} gl_FragColor=vec4(${add ? 'c*a*much,1.' : 'c,a*much'}); }`,
  })
  return new Mesh(new PlaneGeometry(w, h), m)
}
/** What `living` can paint. */
export const FIRE = 'vec2 p=vec2((v.x-.5)*2.,v.y); float f=fb(vec2(p.x*2.2,p.y*2.-t*2.4))*.9+.1; p.x+=(fb(vec2(p.y*3.,t*1.7))-.5)*.7*p.y; float s=1.-abs(p.x)*(1.1+p.y*1.6)-p.y*.95+f*.55-.25; a=smoothstep(.0,.35,s)*smoothstep(0.,.06,v.y); c=mix(deep,tint,smoothstep(.15,.7,s))+vec3(1.,.8,.4)*smoothstep(.55,.95,s);'
export const CLOUDS = 'float f=fb(vec2(v.x*5.+t*.02,v.y*3.)+fb(v*7.-t*.015)); a=smoothstep(.42,.85,f)*smoothstep(0.,.3,v.y)*smoothstep(1.,.6,v.y)*smoothstep(0.,.1,v.x)*smoothstep(1.,.9,v.x); c=mix(deep,tint,smoothstep(.45,.9,f));'
export const FALLS = `float q=v.x*26.; float lane=n(vec2(q,v.y*1.2+t*1.25))*.5+n(vec2(q*2.6,v.y*3.+t*2.1))*.32+n(vec2(q*6.,v.y*7.+t*3.1))*.18;
  float edge=smoothstep(0.,.14,v.x+(n(vec2(v.y*9.+t,1.))-.5)*.1)*smoothstep(1.,.86,v.x+(n(vec2(v.y*9.+t,7.))-.5)*.1); c=mix(deep,tint,smoothstep(.3,.75,lane)); c+=vec3(.8)*smoothstep(.66,.84,lane); c+=vec3(.55)*smoothstep(.22,0.,v.y); a=edge;`
export const MIST = 'float f=fb(vec2(v.x*4.+t*.05,v.y*2.-t*.04)); vec2 q=(v-.5)*2.; a=smoothstep(.25,.8,f)*pow(max(0.,1.-dot(q,q)),1.4); c=mix(deep,tint,f);'
/** The northern lights: curtains that fold, made of thin rays. */
export const AURORA = `float x=v.x*6.; float fold=fb(vec2(x*.7+t*.05,t*.07))*1.6+x; float hem=.16+.2*fb(vec2(x*.9-t*.06,2.)); float y=(v.y-hem)/(1.-hem);
  float ray=.35+.65*n(vec2(fold*9.,t*.35))*(.6+.8*n(vec2(fold*27.,t*.6))); a=smoothstep(0.,.05,y)*exp(-max(y,0.)*3.4)*ray*(.35+1.1*n(vec2(x*.8+t*.1,5.)))*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x)*smoothstep(1.,.7,v.y);
  c=mix(tint,deep,smoothstep(.05,.6,y))*1.7;`
