import { AdditiveBlending, BoxGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, HalfFloatType, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, ShaderMaterial, SphereGeometry, Vector3, WebGLRenderTarget } from 'three'
import type { BufferGeometry, MeshLambertMaterial, Object3D, Scene, WebGLRenderer } from 'three'
import { markPaint, markParts, monogram } from '../lib/mark'
import type { Fighter } from '../lib/types'
import { cel, pen } from './cel'
import { paint } from './paint'
import { slab, solid } from './shapes'

/** How a place puts the two fighters on display behind the ring. Every place does it its own way. */
export interface Show {
  root: Group
  dress(n: number, fighter: Fighter, color: Color): void
  tick(time: number, dt: number, excited: number): void
  /** Only for places with cameras. `hide` stays out of the picture. */
  film?(renderer: WebGLRenderer, scene: Scene, chests: Vector3[], hide: Object3D[], time: number): void
  drop?(): void
}

const sides = [-1, 1]
/** The logo as a solid, about `size` across, around its own middle. */
const emblem = ({ logo }: Fighter, size: number, depth: number): BufferGeometry =>
  logo ? solid(logo.path, { scale: size / 24, depth, bevel: size * 0.012, curve: 12, even: true }).translate(-size / 2, size / 2, depth / 2) : slab(size, size, size * 0.22, depth, 0.05)
function swap(mesh: Mesh, g: BufferGeometry) {
  mesh.visible = true // there was nothing to show before
  mesh.geometry.dispose()
  mesh.geometry = g
}

/** The rooftop: one huge billboard, showing both of them live with a slash between. */
export function billboard(): Show {
  const [wide, tall] = [4.9, 2.5]
  const root = new Group()
  const frame = new MeshBasicMaterial({ color: '#0d0920', fog: false })
  const shots = [0, 1].map(() => new WebGLRenderTarget(320, 326, { type: HalfFloatType, samples: 2 }))
  const camera = new PerspectiveCamera(30, wide / 2 / tall, 0.5, 20)
  const tints = [new Color(), new Color()]
  const glass = new ShaderMaterial({
    uniforms: { a: { value: shots[0]!.texture }, b: { value: shots[1]!.texture }, ta: { value: tints[0] }, tb: { value: tints[1] }, t: { value: 0 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D a,b; uniform vec3 ta,tb; uniform float t;
      void main(){ float cut=v.x-.5-(v.y-.5)*.16; vec3 c=cut<0.?texture2D(a,vec2(v.x*2.-(v.y-.5)*.16+.04,v.y)).rgb+ta*(.12+.2*(1.-v.y)):texture2D(b,vec2(v.x*2.-1.-(v.y-.5)*.16-.04,v.y)).rgb+tb*(.12+.2*(1.-v.y));
        c=mix(vec3(2.2),c,smoothstep(.006,.011,abs(cut))); c*=.88+.12*sin(v.y*330.); c*=1.+.2*smoothstep(.06,0.,abs(fract(v.y+t*.17)-.5)); gl_FragColor=vec4(c*1.2,1.); }`,
  })
  const stand = new Group()
  stand.position.set(-4.3, 2.95, -12.6)
  stand.rotation.set(0, 0.2, 0.015)
  stand.add(new Mesh(new BoxGeometry(wide + 0.22, tall + 0.22, 0.3), frame))
  const screen = new Mesh(new PlaneGeometry(wide, tall), glass)
  screen.position.z = 0.16
  stand.add(screen)
  // Scaffolding, and lamps along the bottom edge.
  for (const x of [-2, -0.7, 0.7, 2]) {
    const leg = new Mesh(new BoxGeometry(0.1, 5, 0.1), frame)
    leg.position.set(x, -tall / 2 - 2.4, -0.1)
    const brace = new Mesh(new BoxGeometry(0.06, 1.9, 0.06), frame)
    brace.position.set(x + 0.6, -tall / 2 - 0.8, -0.1)
    brace.rotation.z = 0.85
    const lamp = new Mesh(new SphereGeometry(0.07, 10, 8), new MeshBasicMaterial({ color: new Color('#ffd9a0').multiplyScalar(2.6), fog: false }))
    lamp.position.set(x, -tall / 2 - 0.2, 0.4)
    stand.add(leg, brace, lamp)
  }
  root.add(pen(stand, 0.6))
  pen(screen, 0)
  let turn = 0
  return {
    root,
    dress(n, _, color) { tints[n]!.copy(color) },
    tick(time) { glass.uniforms.t!.value = time },
    // One of them per frame costs half as much.
    film(renderer, scene, chests, hide, time) {
      turn = turn ? 0 : 1
      const at = chests[turn]!
      const side = turn ? -1 : 1
      camera.position.set(at.x + side * (1.5 + Math.sin(time * 0.7) * 0.25), at.y + 0.25 + Math.sin(time * 1.3) * 0.06, 4.4)
      camera.lookAt(at.x, at.y - 0.1, 0)
      const shown = hide.map((o) => o.visible)
      hide.forEach((o) => { o.visible = false })
      const shadows = renderer.shadowMap.autoUpdate
      renderer.shadowMap.autoUpdate = false
      renderer.setRenderTarget(shots[turn]!)
      renderer.render(scene, camera)
      renderer.shadowMap.autoUpdate = shadows
      hide.forEach((o, i) => { o.visible = shown[i]! })
    },
    drop() { shots.forEach((s) => s.dispose()) },
  }
}

/** The dojo: two tall banners on bamboo, moving in the evening wind. */
export function banners(): Show {
  const root = new Group()
  const [wide, tall] = [1.55, 4.3]
  const wood = cel({ color: '#8a5a34', shine: 0, rim: 0, haze: 0.12 })
  const flags = sides.map((s) => {
    const g = new PlaneGeometry(wide, tall, 10, 26)
    const cloth = new Mesh(g, cel({ side: DoubleSide, fog: false, shine: 0, rim: 0, haze: 0.12 }))
    const pole = new Mesh(new CylinderGeometry(0.06, 0.07, 6.4, 10), wood)
    pole.position.set(-wide / 2 - 0.06, -0.9, 0)
    const arm = new Mesh(new CylinderGeometry(0.04, 0.04, wide + 0.2, 8), wood)
    arm.rotation.z = Math.PI / 2
    arm.position.set(0, tall / 2 + 0.03, 0)
    const hold = new Group()
    hold.position.set(s * 3.5 + 0.1, 2.5, -11.6)
    hold.add(cloth, pole, arm)
    root.add(pen(hold, 0.6))
    return { g, cloth, flat: Float32Array.from(g.attributes.position!.array) }
  })
  return {
    root,
    dress(n, fighter, color) {
      const mark = markPaint(fighter)
      const m = flags[n]!.cloth.material
      m.map?.dispose()
      m.map = paint(256, 710, (c) => {
        const own = `#${color.getHexString()}`
        c.fillStyle = mark.tile
        c.fillRect(0, 0, 256, 710)
        c.fillStyle = own
        for (const [y, h] of [[0, 34], [44, 8], [668, 42], [650, 8]] as const) c.fillRect(0, y, 256, h)
        if (fighter.logo) {
          c.save()
          c.translate(34, 150)
          c.scale(188 / 24, 188 / 24)
          for (const [fill, d] of markParts(fighter)) {
            c.fillStyle = fill
            c.fill(new Path2D(d), 'evenodd')
          }
          c.restore()
        } else {
          c.fillStyle = mark.ink
          c.font = '800 120px "Saira Variable", Saira, sans-serif'
          c.textAlign = 'center'
          c.fillText(monogram(fighter.name), 128, 290)
        }
        // Brush strokes underneath, like a name nobody can read from here.
        c.fillStyle = own
        for (let i = 0; i < 4; i++) c.fillRect(104 - (i % 2) * 14, 400 + i * 58, 48 + (i % 2) * 28, 34)
      })
      m.needsUpdate = true
    },
    tick(time, _, excited) {
      flags.forEach(({ g, flat }, n) => {
        const p = g.attributes.position!
        for (let i = 0; i < p.count; i++) {
          const [x, y] = [flat[i * 3]!, flat[i * 3 + 1]!]
          // Tied to the pole on the left and to the bar on top.
          const loose = ((x + wide / 2) / wide) * 0.8 + ((tall / 2 - y) / tall) * 0.35
          p.setZ(i, Math.sin(time * (2.4 + excited * 2) + x * 2.2 - y * 1.5 + n * 2) * 0.24 * loose)
          p.setX(i, x - Math.abs(Math.sin(time * 1.3 + n)) * 0.05 * loose)
        }
        p.needsUpdate = true
        g.computeVertexNormals()
      })
    },
  }
}

/** The data center: the logos as light, turning above a projector. */
export function holograms(): Show {
  const root = new Group()
  const steel = cel({ color: '#28456a', shine: 0, rim: 0, haze: 0.12 })
  const all = sides.map((s) => {
    const tint = new Color()
    const uniforms = { tint: { value: tint }, t: { value: 0 }, wild: { value: 0 } }
    const light = new ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: 'varying vec3 n,e; varying float y; uniform float t,wild; void main(){ vec3 p=position; float band=step(.965,sin(p.y*3.+t*2.3)*sin(t*1.7)); p.x+=band*.22*(1.+wild*2.); vec4 w=modelMatrix*vec4(p,1.); y=w.y; vec4 q=viewMatrix*w; n=normalize(normalMatrix*normal); e=normalize(-q.xyz); gl_Position=projectionMatrix*q; }',
      fragmentShader: 'varying vec3 n,e; varying float y; uniform vec3 tint; uniform float t; void main(){ float rim=pow(1.-abs(dot(n,e)),1.5); float line=.72+.28*sin(y*46.-t*7.); vec3 c=(mix(tint,vec3(1.),.1)*.26+tint*rim*1.25)*line; gl_FragColor=vec4(c*(.93+.07*sin(t*37.)),1.); }',
    })
    const logo = new Mesh<BufferGeometry, ShaderMaterial>(new BoxGeometry(), light)
    logo.visible = false
    const hold = new Group()
    hold.position.set(s * 3.6, 2.95, -11.8)
    const cone = new Mesh(new ConeGeometry(1.5, 3.2, 36, 1, true).rotateX(Math.PI), new MeshBasicMaterial({ transparent: true, opacity: 0.09, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false }))
    cone.position.y = -1.3
    const base = new Mesh(new CylinderGeometry(0.6, 0.8, 0.5, 24), steel)
    base.position.y = -3
    hold.add(logo, cone, base)
    root.add(hold)
    return { logo, cone, uniforms, tint }
  })
  return {
    root,
    dress(n, fighter, color) {
      const h = all[n]!
      swap(h.logo, emblem(fighter, 2.5, 0.3))
      h.tint.copy(color)
      h.cone.material.color.copy(color)
    },
    tick(time, _, excited) {
      all.forEach(({ logo, uniforms }, n) => {
        // It swings rather than spins, so it can be read most of the time.
        logo.rotation.y = Math.sin(time * 0.6 + n * 1.4) * 0.95
        logo.position.y = Math.sin(time * 1.1 + n) * 0.1
        uniforms.t.value = time + n * 3
        uniforms.wild.value = excited
      })
    },
  }
}

/** The snow day: somebody carved both logos out of ice. */
export function iceStatues(): Show {
  const root = new Group()
  const snow = cel({ color: '#f2fbff', shine: 0, rim: 0, haze: 0.12 })
  const all = sides.map((s) => {
    const ice = cel({ color: '#a9e4f7', flatShading: true, haze: 0.08 })
    const logo = new Mesh<BufferGeometry, MeshLambertMaterial>(new BoxGeometry(), ice)
    logo.visible = false
    const hold = new Group()
    hold.position.set(s * 3.6, 2.7, -11.6)
    hold.rotation.y = -s * 0.32
    hold.add(logo)
    // A block of ice carries it, with last night's snow on top.
    const block = new Mesh(new CylinderGeometry(1.35, 1.6, 1.5, 7).translate(0, -2.5, 0), cel({ color: '#7fc4e4', flatShading: true, haze: 0.06 }))
    block.scale.z = 0.7
    hold.add(block)
    for (const [x, y, r] of [[0, -1.76, 1.12], [-0.72, -1.8, 0.62], [0.8, -1.8, 0.58]] as const) {
      const heap = new Mesh(new SphereGeometry(r, 20, 12), snow)
      heap.scale.set(1.2, 0.28, 0.8)
      heap.position.set(x, y, 0)
      hold.add(heap)
    }
    root.add(pen(hold, 0.6))
    return { logo, ice }
  })
  return {
    root,
    dress(n, fighter, color) {
      swap(all[n]!.logo, emblem(fighter, 2.8, 0.55))
      all[n]!.ice.emissive.copy(color)
      all[n]!.ice.color.set('#a8e6fa').lerp(color, 0.45)
    },
    tick(time, _, excited) {
      // A light somewhere inside breathes, faster when it gets loud.
      all.forEach(({ ice }, n) => { ice.emissiveIntensity = 0.14 + Math.sin(time * (1.2 + excited * 3) + n * 3) * 0.07 })
    },
  }
}

/** The jungle: a slice of a giant tree for each of them, hanging from lianas, with the logo burnt in and still glowing. */
export function rounds(): Show {
  const root = new Group()
  const bark = cel({ color: '#4b3826', shine: 0, rim: 0, haze: 0.12 })
  const wood = cel({ shine: 0, rim: 0, haze: 0.12, map: paint(256, 256, (c) => {
    c.fillStyle = '#d9a866'
    c.fillRect(0, 0, 256, 256)
    c.strokeStyle = 'rgb(140 88 44/.55)'
    for (let r = 8; r < 128; r += 9) {
      c.lineWidth = 1.5 + (r % 4)
      c.beginPath()
      c.ellipse(124, 130, r, r * 0.95, 0.4, 0, 7)
      c.stroke()
    }
  }) })
  const green = cel({ color: '#4fa83c', flatShading: true, shine: 0, rim: 0, haze: 0.12 })
  const all = sides.map((s) => {
    const glow = new MeshBasicMaterial({ fog: false })
    const logo = new Mesh<BufferGeometry, MeshBasicMaterial>(new BoxGeometry(), glow)
    logo.visible = false
    logo.position.z = 0.3
    const disc = new Mesh(new CylinderGeometry(1.5, 1.5, 0.42, 26).rotateX(Math.PI / 2), bark)
    const face = new Mesh(new CircleGeometry(1.34, 32), wood)
    face.position.z = 0.22
    // It swings from a point high above, so everything hangs below the group.
    const hold = new Group()
    hold.position.set(s * 3.6, 7.6, -11)
    const load = new Group()
    load.position.y = -4.7
    load.add(disc, face, logo)
    for (const x of [-0.85, 0.85]) {
      const rope = new Mesh(new CylinderGeometry(0.05, 0.05, 4, 6), green)
      rope.position.set(x, 3.1, 0)
      load.add(rope)
    }
    for (const [x, y, r] of [[-0.95, 1.2, 0.34], [-0.45, 1.42, 0.27], [0.85, 1.25, 0.36], [1.36, 0.7, 0.2], [-1.3, -0.75, 0.22]] as const) {
      const lump = new Mesh(new SphereGeometry(r, 8, 6), green)
      lump.scale.set(1.3, 0.7, 1)
      lump.position.set(x, y, 0.12)
      load.add(lump)
    }
    hold.add(load)
    root.add(pen(hold, 0.6))
    return { logo, glow, hold, tint: new Color() }
  })
  return {
    root,
    dress(n, fighter, color) {
      swap(all[n]!.logo, emblem(fighter, 1.7, 0.08))
      all[n]!.tint.copy(color)
    },
    tick(time, _, excited) {
      all.forEach(({ hold, glow, tint }, n) => {
        hold.rotation.z = Math.sin(time * 0.9 + n * 1.7) * (0.02 + excited * 0.05)
        // Embers in the lines. They flare up when it gets loud.
        glow.color.copy(tint).multiplyScalar(1 + excited * 0.5 + Math.sin(time * 2.3 + n * 2) * 0.12)
      })
    },
  }
}
