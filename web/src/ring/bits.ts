import { Color, CustomBlending, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, ShaderMaterial } from 'three'
import type { BufferGeometry, MeshPhysicalMaterial, Scene } from 'three'
import { createBits, painter, solidity } from '../motion/particles'
import type { Bit } from '../motion/particles'
import { paint } from './paint'
import { solid } from './shapes'
import { STUFF } from './stuff'

const MOST = 2600
/** Numbers per bit: place 3, size 2, turn, kind, lies flat, colour 3, alpha, light, extra. */
const EACH = 14
const KIND = { dot: 0, soft: 1, ring: 2, streak: 3, beam: 4, glyph: 5, shard: 6, paper: 7 } as const
const [COLS, ROWS] = [4, 8]

/** Page pixels to stage units: where the middle is, where the floor is, and how many pixels one unit takes. */
export interface Frame { middle: number; floor: number; unit: number; width: number; height: number }

/** Draws the bits of motion/particles.ts in 3D: everything soft in one go, and every solid thing cut from its outline. */
export function createAir(scene: Scene) {
  const bits = createBits()
  const g = new InstancedBufferGeometry()
  const quad = new PlaneGeometry(2, 2)
  g.index = quad.index
  g.setAttribute('position', quad.attributes.position!)
  const data = new Float32Array(MOST * EACH)
  const parts = [['a', 3, 0], ['b', 4, 3], ['c', 4, 7], ['d', 3, 11]] as const
  const lists = parts.map(([name, n]) => {
    const list = new InstancedBufferAttribute(new Float32Array(MOST * n), n)
    list.setUsage(DynamicDrawUsage)
    g.setAttribute(name, list)
    return list
  })

  // Lettering. A word is drawn once and then reused, and the oldest one makes room.
  const page = paint(2048, 1024, () => {})
  const pen = (page.image as HTMLCanvasElement).getContext('2d')!
  const cells = new Map<string, number>()
  let nextCell = 0
  function cell(text: string): number {
    const have = cells.get(text)
    if (have !== undefined) return have
    const n = nextCell
    nextCell = (nextCell + 1) % (COLS * ROWS)
    for (const [old, at] of cells) if (at === n) cells.delete(old)
    cells.set(text, n)
    const [x, y] = [(n % COLS) * 512, Math.floor(n / COLS) * 128]
    pen.clearRect(x, y, 512, 128)
    pen.save()
    pen.translate(x + 256, y + 64)
    pen.font = '900 92px "Saira Variable", Saira, sans-serif'
    const fit = Math.min(1, 470 / pen.measureText(text).width)
    pen.scale(fit, fit)
    pen.textAlign = 'center'
    pen.textBaseline = 'middle'
    pen.lineJoin = 'round'
    pen.lineWidth = 15
    pen.strokeStyle = '#0b0812'
    pen.fillStyle = '#fff'
    pen.strokeText(text, 0, 4)
    pen.fillText(text, 0, 4)
    pen.restore()
    page.needsUpdate = true
    return n
  }

  const material = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { page: { value: page } },
    vertexShader: `attribute vec3 a; attribute vec4 b,c; attribute vec3 d; varying vec2 v; varying vec4 tint; varying vec3 how;
      void main(){ v=position.xy; tint=vec4(c.rgb,d.x); how=vec3(b.w,d.y,d.z); float flat_=step(100.,b.w); how.x=b.w-flat_*100.;
        vec2 q=position.xy*b.xy; float s=sin(b.z),k=cos(b.z); q=vec2(q.x*k-q.y*s,q.x*s+q.y*k);
        vec3 p=a+(flat_>.5?vec3(q.x,0.,-q.y):vec3(q,0.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying vec2 v; varying vec4 tint; varying vec3 how; uniform sampler2D page;
      void main(){ float r=length(v),k=how.x,m=0.; vec3 col=tint.rgb;
        // Light is richer in colour than paint. Only its core is white.
        if(how.y>.5) col=max(vec3(0.),mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.7));
        if(k<.5){ m=smoothstep(1.,.25,r); col=mix(col,vec3(1.),smoothstep(.4,0.,r)*.45*how.y); }
        else if(k<1.5){ m=exp(-r*r*3.2)*smoothstep(1.,.7,r); }
        else if(k<2.5){ float w=how.z; float e=abs(r-.86); m=smoothstep(w,w*.25,e)+.35*smoothstep(w*2.6,0.,e); col=mix(col,vec3(1.),smoothstep(w*.4,0.,e)*.28*how.y); }
        else if(k<3.5){ float w=(v.x*.5+.5); m=smoothstep(w,w*.2,abs(v.y))*w; col=mix(col,vec3(1.),smoothstep(.4,0.,abs(v.y))*w*.4); }
        else if(k<4.5){ float w=abs(v.y); float ends=smoothstep(1.,.985,abs(v.x)); m=(exp(-w*w*7.)*.75+smoothstep(.34,.2,w))*ends; col=mix(col,vec3(1.4),smoothstep(.32,.12,w)*how.y); }
        else if(k<5.5){ vec2 n=vec2(mod(how.z,${COLS}.),floor(how.z/${COLS}.)); vec2 uv=(n+vec2(v.x*.5+.5,.5-v.y*.5))/vec2(${COLS}.,${ROWS}.); vec4 t=texture2D(page,vec2(uv.x,1.-uv.y)); m=t.a; col*=t.r; }
        else if(k<6.5){ float e=min(1.-v.x*.9-abs(v.y)*1.1,v.x+.75); m=smoothstep(0.,.05,e); col*=.55+.75*smoothstep(-.4,.6,v.y+how.z); }
        else m=1.;
        m*=tint.a; if(m<.004) discard; // Light adds up, but it also covers a little. So a hundred sparks in one spot are bright, and not just white.
        gl_FragColor=vec4(col*m,m*(1.-how.y*.62)); }`,
  })
  const cloud = new Mesh(g, material)
  cloud.frustumCulled = false
  cloud.renderOrder = 5
  scene.add(cloud)

  // Solid things. Cutting an outline takes a moment, so every shape is kept.
  const cut = new Map<string, BufferGeometry>()
  const spare: Mesh<BufferGeometry, MeshPhysicalMaterial>[] = []
  const shown = new Map<Bit, Mesh<BufferGeometry, MeshPhysicalMaterial>>()
  function form(path: string) {
    let have = cut.get(path)
    if (!have) {
      have = solid(path, { scale: 1 / 24, depth: 0.2, bevel: 0.035, even: true })
      have.center()
      cut.set(path, have)
    }
    return have
  }

  const tone = new Color()
  let n = 0
  let frame: Frame = { middle: 0, floor: 0, unit: 1, width: 0, height: 0 }
  const X = (x: number) => (x - frame.middle) / frame.unit
  const Y = (y: number) => (frame.floor - y) / frame.unit
  function put(kind: keyof typeof KIND, b: Bit, x: number, y: number, z: number, w: number, h: number, turn: number, alpha: number, more: { flat?: boolean; extra?: number; color?: string; gain?: number } = {}) {
    if (n >= MOST) return
    tone.set(more.color ?? b.color).multiplyScalar(more.gain ?? (b.lit ? 1.5 : 1))
    data.set([x, y, z, w, h, turn, KIND[kind] + (more.flat ? 100 : 0), tone.r, tone.g, tone.b, 0, Math.max(0, alpha), b.lit ? 1 : 0, more.extra ?? 0], n * EACH)
    n++
  }

  function show(b: Bit) {
    const t = b.age / b.life
    const left = 1 - t
    const { unit } = frame
    const size = Math.max(0, b.size + b.grow * t) / unit
    // Loose bits fly in front of the boxes unless they say otherwise.
    const [x, y, z] = [X(b.x), Y(b.y), (b.z || 80) / unit]
    if (b.shape === 'veil') return put('paper', b, 0, 3, -1.5, 30, 14, 0, Math.min(1, t * 6, left * 4) * b.size, { gain: 1 })
    if (b.shape === 'ring') {
      const flat = b.turn > 0 && b.turn < 0.5
      const extra = Math.min(0.5, Math.max(0.5, 7 * left) / Math.max(1, size * unit))
      return put('ring', b, x, flat ? Math.max(0.02, y) : y, flat && !b.z ? 0 : z, size / 0.86, size / 0.86 * (flat ? 1 : b.turn || 1), 0, left * 0.85, { flat, extra })
    }
    if (b.shape === 'spark') {
      const [dx, dy] = [b.vx * 0.045 / unit, -b.vy * 0.045 / unit]
      const long = Math.hypot(dx, dy) / 2 + b.size / unit
      return put('streak', b, x - dx / 2, y - dy / 2, z, long, b.size * 1.5 * left / unit, Math.atan2(dy, dx), left)
    }
    if (b.shape === 'line' || b.shape === 'path') {
      const wide = b.lit ? 2.4 : 1.1
      b.points.slice(1).forEach((q, i) => {
        const p = b.points[i]!
        const [ax, ay, az, dx, dy, dz] = [X(p.x), Y(p.y), (p.z ?? 60) / unit, X(q.x) - X(p.x), Y(q.y) - Y(p.y), ((q.z ?? 60) - (p.z ?? 60)) / unit]
        const flat = Math.abs(dz) > Math.hypot(dx, dy)
        const long = flat ? Math.hypot(dx, dz) : Math.hypot(dx, dy)
        put('beam', b, ax + dx / 2, ay + dy / 2, az + dz / 2, long / 2 + 0.01, size * wide * (b.lit ? left : 0.6) / 2, flat ? Math.atan2(-dz, dx) : Math.atan2(dy, dx), b.lit ? left : Math.min(1, left * 4), { flat })
      })
      return
    }
    if (b.shape === 'glow' || b.shape === 'smoke') return put('soft', b, x, y, b.shape === 'glow' && !b.z ? 0.05 : z, size * 1.25, size * 1.25, 0, Math.sin(Math.PI * Math.min(1, t + 0.12)) * (b.shape === 'glow' ? 0.6 : 0.4))
    if (b.shape === 'glyph') return put('glyph', b, x, y, z, size * 2.78, size * 0.695, -b.turn, Math.min(1, left * 3), { extra: cell(b.text) })
    if (b.shape === 'shard') return put('shard', b, x, y, z, size, size * Math.max(0.2, Math.abs(Math.cos((b.flip || 5) * b.age / 1000))), -b.turn, Math.min(1, left * 3), { extra: Math.sin(b.turn) })
    if (b.shape === 'paper') return put('paper', b, x, y, z, size / 2, size / 2 * Math.abs(Math.cos(b.age / 90)), -b.turn, Math.min(1, left * 3))
    if (b.shape === 'dot') return put('dot', b, x, y, z, size * (0.4 + left * 0.6) * 1.3, size * (0.4 + left * 0.6) * 1.3, 0, Math.min(1, left * 2))
    // Solid.
    let m = shown.get(b)
    if (!m) {
      m = spare.pop() ?? new Mesh<BufferGeometry, MeshPhysicalMaterial>(undefined, STUFF.print('#ffffff', { roughness: 0.42, clearcoat: 0.4 }))
      m.castShadow = true
      m.geometry = form(b.text)
      m.material.color.set(b.color).multiplyScalar(0.75)
      m.material.emissive.set(b.color)
      shown.set(b, m)
      scene.add(m)
    }
    m.position.set(x, y, z)
    m.rotation.set(0, 0.35 + b.flip * b.age / 1000, -b.turn)
    m.scale.setScalar(Math.max(0.001, size * solidity(b)))
  }

  return {
    show: painter({ ...bits, clear: () => bits.clear() }),
    /** Milliseconds. */
    tick(ms: number, to: Frame) {
      frame = to
      bits.step(ms)
      n = 0
      const alive = bits.list()
      for (const b of alive) if (b.shape === 'veil') show(b)
      for (const b of alive) if (b.shape !== 'veil') show(b)
      const keep = new Set(alive)
      for (const [b, m] of shown) {
        if (keep.has(b)) continue
        m.removeFromParent()
        spare.push(m)
        shown.delete(b)
      }
      g.instanceCount = n
      cloud.visible = n > 0
      if (!n) return
      parts.forEach(([, many, from], i) => {
        const list = lists[i]!
        const to_ = list.array as Float32Array
        for (let j = 0; j < n; j++) for (let k = 0; k < many; k++) to_[j * many + k] = data[j * EACH + from + k]!
        list.clearUpdateRanges()
        list.addUpdateRange(0, n * many)
        list.needsUpdate = true
      })
    },
    drop() {
      cut.forEach((c) => c.dispose())
      for (const m of [...spare, ...shown.values()]) m.material.dispose()
      page.dispose()
      material.dispose()
      g.dispose()
      quad.dispose()
    },
  }
}
