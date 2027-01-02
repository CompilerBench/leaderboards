import type { Dice } from '../motion/clip'
import { ULTIMATES } from '../motion/ultimate'
import type { Ultimate } from '../motion/ultimate'
import { DUST, DUST_PAINT, QUAD, RIBBON, RIBBON_PAINT, SKY } from './glsl'

interface Point { x: number; y: number }
/** One line of light or one crack, from its first point to its last. */
interface Line { points: Point[]; width: number; born: number }

/** A jagged line: the middle is pushed aside again and again. */
export function jagged(a: Point, b: Point, rough: number, roll: Dice, splits = 6): Point[] {
  let points = [a, b]
  for (let i = 0; i < splits; i++, rough *= 0.54) {
    points = points.flatMap((p, j) => {
      const q = points[j + 1]
      if (!q) return [p]
      const long = Math.hypot(q.x - p.x, q.y - p.y) || 1
      const off = (roll() - 0.5) * 2 * rough
      return [p, { x: (p.x + q.x) / 2 - ((q.y - p.y) / long) * off, y: (p.y + q.y) / 2 + ((q.x - p.x) / long) * off }]
    })
  }
  return points
}
const branch = (from: Point[], n: number, reach: number, width: number, born: number, roll: Dice): Line[] => Array.from({ length: n }, () => {
  const i = Math.floor(from.length * (0.08 + roll() * 0.8))
  const [p, q] = [from[i]!, from[Math.min(i + 3, from.length - 1)]!]
  const a = Math.atan2(q.y - p.y, q.x - p.x) + (roll() < 0.5 ? -1 : 1) * (0.4 + roll() * 0.7)
  const long = reach * (0.3 + roll() * 0.7)
  return { points: jagged(p, { x: p.x + Math.cos(a) * long, y: p.y + Math.sin(a) * long }, long * 0.16, roll, 5), width, born }
})
/** Lightning from where the blow landed to the panels around it, most of it the way the blow went. It leaves burns. */
export function bolts(at: Point, reach: number, way: number, roll: Dice = Math.random): { light: Line[]; marks: Line[] } {
  const light: Line[] = []
  const marks: Line[] = []
  for (let i = 0; i < 9; i++) {
    const late = i > 5
    // Six at once, and three more when the first are gone.
    const a = ((i % 6) + roll()) / 6 * Math.PI * 1.5 - Math.PI * 0.75
    const long = reach * (0.5 + roll() * 0.45) * (0.75 + 0.25 * Math.cos(a))
    const end = { x: at.x + Math.cos(a) * long * way, y: at.y + Math.sin(a) * long }
    const main = jagged(at, end, long * 0.16, roll, 7)
    const born = late ? 0.36 : i * 0.012
    light.push({ points: main, width: late ? 18 : 26, born }, ...branch(main, 4, long * 0.34, 9, born, roll))
    if (!late) marks.push({ points: main, width: 6, born: born + 0.05 }, ...branch(main, 3, long * 0.14, 3.5, 0.12, roll))
  }
  return { light, marks }
}
/** Cracks from one point into the page around it, longest the way the blow went. */
export function cracks(at: Point, reach: number, way: number, roll: Dice = Math.random): Line[] {
  return Array.from({ length: 10 }, (_, i) => {
    const a = ((i + roll() * 0.7) / 10) * Math.PI * 2
    const long = reach * (0.35 + roll() * 0.3 + 0.35 * Math.max(0, Math.cos(a) * way))
    const main = jagged(at, { x: at.x + Math.cos(a) * long, y: at.y + Math.sin(a) * long }, long * 0.09, roll, 6)
    return [{ points: main, width: 9, born: roll() * 0.08 }, ...branch(main, 3, reach * 0.2, 4.5, 0.14 + roll() * 0.12, roll)]
  }).flat()
}

const FLOATS = 8
/** Two triangles per step, thinner towards the end. */
function strip(lines: Line[]): Float32Array {
  const out: number[] = []
  for (const { points, width, born } of lines) {
    const edge = points.map((p, i) => {
      const [a, b] = [points[Math.max(0, i - 1)]!, points[Math.min(points.length - 1, i + 1)]!]
      const long = Math.hypot(b.x - a.x, b.y - a.y) || 1
      const along = i / (points.length - 1)
      return [-1, 1].map((s) => [p.x, p.y, -(b.y - a.y) / long, (b.x - a.x) / long, s, along, width * (1 - along * 0.72), born])
    })
    for (let i = 1; i < edge.length; i++) {
      const [[a, b], [c, d]] = [edge[i - 1]!, edge[i]!]
      out.push(...a!, ...b!, ...c!, ...b!, ...d!, ...c!)
    }
  }
  return new Float32Array(out)
}

export interface Weather {
  kind: Ultimate
  /** 0 to 1 while it builds up. */
  omen: number
  /** Seconds since the blow. Below 0 before it. */
  t: number
  /** The stage, and where in it the blow lands, in pixels of the window. */
  ring: { left: number; top: number; right: number; bottom: number }
  at: Point
  /** Nothing happens further away than this. */
  reach: number
  /** 1 when the blow goes to the right, -1 when it goes to the left. */
  way: number
  /** The colour of the move. */
  mine: [number, number, number]
}
export type Storm = NonNullable<ReturnType<typeof createStorm>>

/** One canvas over the whole window, for the few seconds an ultimate takes. It catches no click, and nothing of it stays. */
export function createStorm(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' })
  if (!gl) return null
  const made: WebGLProgram[] = []
  function build(vertex: string, fragment: string) {
    const p = gl!.createProgram()
    for (const [type, text] of [[gl!.VERTEX_SHADER, vertex], [gl!.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl!.createShader(type)!
      gl!.shaderSource(s, text)
      gl!.compileShader(s)
      gl!.attachShader(p, s)
    }
    gl!.linkProgram(p)
    made.push(p)
    const places = new Map<string, WebGLUniformLocation | null>()
    return { p, at: (name: string) => { if (!places.has(name)) places.set(name, gl!.getUniformLocation(p, name)); return places.get(name)! } }
  }
  // The driver works on all of them at once, in the background where it can. Nobody waits for it here.
  const [sky, dust, ribbon] = [build(QUAD, SKY), build(DUST, DUST_PAINT), build(RIBBON, RIBBON_PAINT)]
  const later = gl.getExtension('KHR_parallel_shader_compile')
  const ready = () => !later || made.every((p) => gl.getProgramParameter(p, later.COMPLETION_STATUS_KHR) as boolean)

  let [wide, tall, dpr] = [1, 1, 1]
  let fine = 1
  const empty = gl.createVertexArray()
  const quads = gl.createVertexArray()
  let set = false
  function arrange() {
    set = true
    gl!.bindVertexArray(quads)
    gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer())
    gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl!.STATIC_DRAW)
    const corner = gl!.getAttribLocation(dust.p, 'corner')
    gl!.enableVertexAttribArray(corner)
    gl!.vertexAttribPointer(corner, 2, gl!.FLOAT, false, 0, 0)
  }
  function load(lines: Line[]) {
    const data = strip(lines)
    const vao = gl!.createVertexArray()
    const buffer = gl!.createBuffer()
    gl!.bindVertexArray(vao)
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer)
    gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW)
    for (const [name, n, from] of [['spot', 2, 0], ['side', 2, 2], ['how', 4, 4]] as const) {
      const place = gl!.getAttribLocation(ribbon.p, name)
      gl!.enableVertexAttribArray(place)
      gl!.vertexAttribPointer(place, n, gl!.FLOAT, false, FLOATS * 4, from * 4)
    }
    return { vao, buffer, n: data.length / FLOATS }
  }
  let light: ReturnType<typeof load> | null = null
  let marks: ReturnType<typeof load> | null = null
  let home: Point = { x: 0, y: 0 }
  let paper: WebGLTexture | null = null
  /** While the page is being copied. The copy is as sharp as the canvas is. */
  let posing = false
  let taken: Point = { x: 0, y: 0 }

  const drop = () => { for (const it of [light, marks]) if (it) { gl.deleteVertexArray(it.vao); gl.deleteBuffer(it.buffer) } light = marks = null }
  function size() {
    [wide, tall] = [window.innerWidth, window.innerHeight]
    dpr = Math.min(window.devicePixelRatio, wide < 700 ? 1.5 : 1.25) * (posing ? 1 : fine)
    const [w, h] = [Math.round(wide * dpr), Math.round(tall * dpr)]
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  }

  /** The blow lands here. Lightning and cracks are drawn from this point. */
  function strike(kind: Ultimate, at: Point, way: number, reach: number) {
    drop()
    home = at
    if (!ready()) return
    if (kind === 'bolt') {
      const all = bolts(at, reach, way)
      light = load(all.light)
      marks = load(all.marks)
    }
    if (kind === 'crack') marks = load(cracks(at, reach, way))
  }
  function common({ p, at }: typeof sky, w: Weather) {
    gl!.useProgram(p)
    gl!.uniform2f(at('size'), wide, tall)
    gl!.uniform2f(at('at'), w.at.x, w.at.y)
    gl!.uniform4f(at('ring'), w.ring.left, w.ring.top, w.ring.right, w.ring.bottom)
    gl!.uniform1f(at('omen'), w.omen)
    gl!.uniform1f(at('t'), w.t)
    gl!.uniform1f(at('now'), (performance.now() % 1e6) / 1000)
    gl!.uniform3fv(at('mine'), w.mine)
    gl!.uniform1f(at('way'), w.way)
    gl!.uniform1f(at('reach'), w.reach)
    gl!.uniform1i(at('kind'), ULTIMATES.indexOf(w.kind))
  }
  function frame(w: Weather) {
    if (!ready() || gl!.isContextLost()) return
    if (!set) arrange()
    size()
    gl!.viewport(0, 0, canvas.width, canvas.height)
    gl!.clearColor(0, 0, 0, 0)
    gl!.clear(gl!.COLOR_BUFFER_BIT)
    gl!.enable(gl!.BLEND)
    gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA)
    common(sky, w)
    gl!.uniform1f(sky.at('dpr'), dpr)
    gl!.uniform1f(sky.at('held'), paper ? 1 : 0)
    gl!.uniform2f(sky.at('slid'), window.scrollX - taken.x, window.scrollY - taken.y)
    if (paper) gl!.bindTexture(gl!.TEXTURE_2D, paper)
    gl!.bindVertexArray(empty)
    gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    for (const [it, look] of [[marks, 1], [light, 0]] as const) {
      if (!it || w.t < 0) continue
      common(ribbon, w)
      // Whoever scrolls takes the burn along: it is on the page, not on the glass.
      gl!.uniform2f(ribbon.at('moved'), w.at.x - home.x, w.at.y - home.y)
      gl!.uniform1f(ribbon.at('look'), look)
      gl!.bindVertexArray(it.vao)
      gl!.drawArrays(gl!.TRIANGLES, 0, it.n)
    }
    common(dust, w)
    gl!.bindVertexArray(quads)
    gl!.drawArraysInstanced(gl!.TRIANGLE_STRIP, 0, 4, wide < 700 ? 420 : 800)
  }
  return {
    ready, strike, frame, size, gl,
    /** A picture of the page itself, which the blow can bend. See paper.ts. */
    hold(texture: WebGLTexture | null) {
      paper = texture
      posing = false
      taken = { x: window.scrollX, y: window.scrollY }
    },
    holds: () => paper !== null,
    /** Somebody wants to copy the page, so no corners are cut until they have. */
    pose() { posing = true; size() },
    /** Too slow here: fewer pixels from now on. */
    coarser() { fine = Math.max(0.5, fine * 0.8) },
    stop() {
      drop()
      paper = null
      for (const p of made) gl.deleteProgram(p)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
