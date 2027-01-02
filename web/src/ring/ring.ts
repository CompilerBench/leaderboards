import { AdditiveBlending, BoxGeometry, Color, CylinderGeometry, DoubleSide, Group, HalfFloatType, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PCFShadowMap, PMREMGenerator, PlaneGeometry, PointLight, Points, Quaternion, RingGeometry, Scene, ShaderMaterial, SpotLight, Vector2, Vector3, Vector4, WebGLRenderTarget, WebGLRenderer } from 'three'
import type { Material, Object3D } from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import type { Balloon, Corner, Fighter } from '../lib/types'
import type { Pose } from '../motion/clip'
import { createBody, readyMade } from './body'
import { createChart } from './chart'
import type { Body } from './body'
import { ROOM, cel } from './cel'
import { release } from './keep'
import { createLens } from './lens'
import { LOOK } from './look'
import { puff, rand } from './paint'
import { createAir } from './bits'
import { createCrowd } from './crowd'
import type { Crowd } from './crowd'
import { SETS } from './sets'
import type { RingSet } from './sets'
import { createPrint } from './print'
import { breathe, createJobs } from './slices'
import { createSparks, createTrails, createWeather } from './sky'
import { createStudio } from './studio'
import { releaseGrain } from './stuff'
import { createTalk } from './talk'
import { createTiles } from './tiles'
import type { CreateRing, Spot } from './types'
import { createWarmer, shadows } from './warm'

const CORNERS: Corner[] = [0, 1]
/** The stage ends here, and the crowd starts behind it. */
const BACK = -4.7
/** Seconds to swap one place for another. */
const WIPE = 0.9
const DEBRIS = 90
const STEAM = 26
/** Thrown at a job that is still busy when the ring stops. Not an Error: making one up here has the browser read this whole file two more times. */
const GONE = Symbol('gone')
/** Smooth things need stronger lamps than painted ones, which measure everything against the main lamp. */
const BRIGHT = 2.5

/** The scenery, a little out of focus, behind everything. The next place wipes over the last one. */
function createBackdrop() {
  const targets = [0, 1].map(() => new WebGLRenderTarget(8, 8, { type: HalfFloatType, samples: 2 }))
  const material = new ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { from: { value: targets[0]!.texture }, to: { value: targets[1]!.texture }, wipe: { value: 1 }, px: { value: new Vector2() }, dim: { value: 1 }, tint: { value: new Color() }, pool: { value: new Vector4(0.5, 0.5, 0.3, 0.4) }, dark: { value: 0.3 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D from,to; uniform float wipe,dim,dark; uniform vec2 px; uniform vec3 tint; uniform vec4 pool;
      vec3 soft(sampler2D s){ vec3 c=vec3(0.); for(int i=0;i<28;i++){ float a=float(i)*2.4; c+=texture2D(s,v+vec2(cos(a),sin(a))*sqrt(float(i)+.5)*.28*px).rgb; } return c/28.; }
      void main(){ float line=v.x+v.y*.35-wipe*1.45; vec3 c=line<0.?soft(to):soft(from);
        // One bright place in the middle of the picture. Everything else steps back into the dark.
        vec2 q=(v-pool.xy)/pool.zw; float near=exp(-dot(q,q)); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86)*mix(dark,1.,near)+tint*near*near; c+=vec3(.9,.8,1.)*smoothstep(.03,0.,abs(line))*step(wipe,.999); gl_FragColor=vec4(c*dim,1.); }`,
  })
  const quad = new Mesh(new PlaneGeometry(2, 2), material)
  quad.frustumCulled = false
  quad.renderOrder = -10
  // Only the main camera sees it. The mirror in the floor does not.
  quad.layers.set(1)
  let on = 1
  return {
    quad, material,
    get target() { return targets[on]! },
    size(w: number, h: number) {
      for (const t of targets) t.setSize(Math.ceil(w), Math.ceil(h))
      material.uniforms.px!.value.set(LOOK.back.blur * 1.6 / w, LOOK.back.blur * 1.6 / h)
    },
    swap() {
      on = on ? 0 : 1
      material.uniforms.to!.value = targets[on]!.texture
      material.uniforms.from!.value = targets[on ? 0 : 1]!.texture
    },
    drop() { targets.forEach((t) => t.dispose()) },
  }
}

function createDebris(scene: Scene) {
  const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), cel({ color: '#ffffff' }), DEBRIS)
  mesh.castShadow = true
  mesh.frustumCulled = false
  scene.add(mesh)
  const bits = Array.from({ length: DEBRIS }, () => ({ p: new Vector3(0, -9, 0), v: new Vector3(), q: new Quaternion(), axis: new Vector3(0, 1, 0), spin: 0, size: 0, left: 0 }))
  const m = new Matrix4()
  const s = new Vector3()
  const turn = new Quaternion()
  bits.forEach((_, i) => { mesh.setMatrixAt(i, m.makeScale(0, 0, 0)); mesh.setColorAt(i, new Color('#fff')) })
  let next = 0
  return {
    burst(from: Vector3, color: Color, n: number, power: number, way: number) {
      for (let i = 0; i < n; i++) {
        const b = bits[next]!
        b.p.copy(from)
        b.v.set(rand(-1.4, 2.6) * way, rand(0.8, 4.4), rand(-1.6, 1.8)).multiplyScalar(0.5 + power * 0.8)
        b.axis.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize()
        b.spin = rand(4, 16)
        b.size = rand(0.025, 0.08) * (0.7 + power * 0.6)
        b.left = rand(1.2, 2.4)
        mesh.setColorAt(next, i % 3 ? color : new Color('#fff4dc'))
        next = (next + 1) % DEBRIS
      }
      mesh.instanceColor!.needsUpdate = true
    },
    tick(dt: number) {
      bits.forEach((b, i) => {
        if (b.left <= 0) return
        b.left -= dt
        b.v.y -= 11 * dt
        b.p.addScaledVector(b.v, dt)
        if (b.p.y < b.size / 2 && b.p.z > BACK) {
          b.p.y = b.size / 2
          b.v.set(b.v.x * 0.6, -b.v.y * 0.42, b.v.z * 0.6)
          b.spin *= 0.55
        }
        b.q.premultiply(turn.setFromAxisAngle(b.axis, b.spin * dt))
        mesh.setMatrixAt(i, m.compose(b.p, b.q, s.setScalar(b.size * Math.min(1, Math.max(0, b.left) * 4))))
      })
      mesh.instanceMatrix.needsUpdate = true
    },
  }
}

export const createRing: CreateRing = (canvas, { speed, still, tell }) => {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  // Asking after each shader whether it worked makes the page wait for it.
  renderer.debug.checkShaderErrors = import.meta.env.DEV
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  // From everything down to the least. A busy machine steps down, and back up when it has room again.
  const most = Math.min(window.devicePixelRatio || 1, 2)
  const levels = [[most, true], [most, false], ...[1.5, 1].filter((n) => n < most).map((n) => [n, false] as const)] as const
  let level = 0
  let sharp = most

  const scene = new Scene()
  /** What is far away. Every place brings its own. */
  let distance = new Scene()
  const lens = createLens()
  const { camera } = lens

  // Light: one lamp that throws the shadows, one behind each fighter in its colour, and one that only flashes.
  const fill = new HemisphereLight()
  const key = new SpotLight('#fff', 150, 30, 0.62, 0.6)
  key.position.set(-1.6, 7.6, 6.4)
  key.target.position.set(0, 0.6, 0)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.radius = 5
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.02
  key.shadow.camera.near = 4
  key.shadow.camera.far = 16
  const rims = CORNERS.map((n) => {
    const l = new SpotLight('#fff', 90, 14, 0.8, 0.8)
    l.position.set(n ? 4.6 : -4.6, 3.6, -3.4)
    l.target.position.set(n ? 1.8 : -1.8, 0.9, 0)
    scene.add(l, l.target)
    return l
  })
  // The big light behind the stage. It throws the long shadows that fall towards you.
  const behind = new SpotLight('#fff', 100, 26, 0.85, 0.9)
  behind.position.set(0, 5.6, -8.4)
  behind.target.position.set(0, 0, 1)
  behind.castShadow = true
  behind.shadow.mapSize.set(1024, 1024)
  behind.shadow.radius = 6
  behind.shadow.bias = -0.0006
  behind.shadow.normalBias = 0.03
  behind.shadow.camera.near = 3
  behind.shadow.camera.far = 20
  const blast = new PointLight('#fff', 0, 9, 1.6)
  // Always the same number of lamps, or every material would have to be built again for each place.
  const lamps = [0, 1].map(() => new PointLight('#fff', 0, 14, 1.7))
  scene.add(fill, key, key.target, behind, behind.target, blast, ...lamps)
  const rig = { lamps, key }

  // The floor, with a mirror laid over it.
  const tiles = createTiles(BACK)
  const mirror = new Reflector(new PlaneGeometry(18, 9), {
    textureWidth: 640, textureHeight: 360, multisample: 0, clipBias: 0.002,
    shader: {
      name: 'WetFloor',
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, much: { value: 0.5 }, far: { value: null }, size: { value: new Vector2(1, 1) }, brim: { value: 0.3 }, dark: { value: 0.3 }, pool: { value: new Vector4(0.5, 0.5, 0.3, 0.4) } },
      vertexShader: 'uniform mat4 textureMatrix; varying vec4 u; varying vec3 at; void main(){ u=textureMatrix*vec4(position,1.); at=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform sampler2D tDiffuse,far; uniform float much,brim,dark; uniform vec2 size; uniform vec4 pool; varying vec4 u; varying vec3 at;
        float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float n(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
        void main(){ vec2 p=u.xy/u.w; vec3 c=vec3(0.); for(int i=-3;i<=3;i++) c+=texture2D(tDiffuse,p+vec2(float(i)*.0011,float(i)*.0042)).rgb; // Wet in some spots, dry in others.
          float wet=smoothstep(.35,.7,n(at.xz*.9)*.7+n(at.xz*3.1)*.3); c=c/7.*(.3+.9*wet);
          // The mirror only knows what stands on the stage. The place behind it is turned over at the back edge, and it runs the way light does on wet ground.
          vec2 s=gl_FragCoord.xy/size; float deep=max(0.,brim-s.y); vec2 q=vec2(s.x+(n(at.xz*vec2(5.,14.))-.5)*.02,brim+deep*1.5); vec3 b=vec3(0.); for(int i=-4;i<=4;i++) b+=texture2D(far,q+vec2(float(i)*.0015,float(i)*.011)).rgb;
          vec2 g=(q-pool.xy)/pool.zw; b=b/9.*mix(dark,1.,exp(-dot(g,g)))*exp(-deep*3.4)*(.45+.75*wet); gl_FragColor=vec4((c+b)*much,1.); }`,
    },
  })
  const wet = mirror.material as ShaderMaterial
  wet.transparent = true
  wet.blending = AdditiveBlending
  wet.depthWrite = false
  mirror.rotation.x = -Math.PI / 2
  mirror.position.set(0, 0.003, BACK + 4.5)
  const lip = new MeshBasicMaterial()
  const edge = new Mesh(new BoxGeometry(18, 0.035, 0.04), lip)
  edge.position.set(0, 0.02, BACK)
  // The front of the stage. Tall screens see it below the floor.
  const apron = new Mesh(new PlaneGeometry(40, 14).translate(0, -7, 0), new ShaderMaterial({
    uniforms: { tint: { value: new Color() } }, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 p; uniform vec3 tint; void main(){ float d=-p.y; float seam=smoothstep(.03,.0,abs(fract(p.x/1.5)-.5)*1.5); gl_FragColor=vec4(tint*(.05+.3*exp(-d*1.5)+.9*exp(-d*22.))*(1.-seam*.35),1.); }',
  }))
  apron.position.set(0, 0, BACK + 9.01)
  scene.add(tiles.mesh, mirror, edge, apron)

  // Lamps in the roof, in the fighters' colours.
  const beams = [-1, 1].map((s) => {
    const m = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { tint: { value: new Color() }, much: { value: 0.12 } },
      vertexShader: 'varying float h; varying vec3 n,e; void main(){ h=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); e=normalize(-p.xyz); gl_Position=projectionMatrix*p; }',
      fragmentShader: 'varying float h; varying vec3 n,e; uniform vec3 tint; uniform float much; void main(){ float edge=pow(abs(dot(normalize(n),normalize(e))),2.2); gl_FragColor=vec4(tint*much*edge*h*h,1.); }',
    })
    const cone = new Mesh(new CylinderGeometry(0.12, 1.5, 8, 40, 1, true).translate(0, -4, 0), m)
    cone.position.set(s * 3.4, 7, -2.6)
    scene.add(cone)
    return { cone, m, s }
  })

  // Mist that hangs over the floor and takes the colour of the light behind it.
  const mist = [-4.4, -1.9].map((z, i) => {
    const m = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, tint: { value: new Color() }, much: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 v; uniform float t,much; uniform vec3 tint;
        float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float n(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
        void main(){ vec2 p=vec2(v.x*9.,v.y*2.2); float a=n(p+vec2(t*.16,-t*.05))*.6+n(p*2.3-vec2(t*.1,t*.04))*.4; a=smoothstep(.25,.95,a)*pow(max(1.-v.y,0.),1.7)*smoothstep(0.,.05,v.y);
          float mid=exp(-pow((v.x-.5)*3.4,2.)); gl_FragColor=vec4(tint*a*much*(.25+mid),1.); }`,
    })
    const plane = new Mesh(new PlaneGeometry(18, i ? 1.1 : 2.4), m)
    plane.position.set(0, i ? 0.55 : 1.2, z)
    scene.add(plane)
    return m
  })

  const dot = puff()
  const steam = Array.from({ length: STEAM }, (_, i) => {
    const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: dot, transparent: true, opacity: 0, depthWrite: false }))
    m.position.set(rand(-6, 6), rand(0, 0.6), rand(BACK + 0.2, -1.8))
    m.userData = { age: i / STEAM, pace: rand(0.05, 0.11) }
    scene.add(m)
    return m
  })
  const waves = Array.from({ length: 4 }, () => {
    const m = new Mesh(new RingGeometry(0.86, 1, 72), new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false }))
    m.rotation.x = -Math.PI / 2
    m.visible = false
    scene.add(m)
    return { m, age: 1, size: 1 }
  })
  // A lit ring under whoever you are picking for.
  const spot = new Mesh(new RingGeometry(0.62, 0.7, 64), new MeshBasicMaterial({ transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false }))
  spot.rotation.x = -Math.PI / 2
  spot.position.y = 0.006
  scene.add(spot)

  const view = createBackdrop()
  scene.add(view.quad)
  const debris = createDebris(scene)
  const talk = createTalk(scene, dot)
  const weather = createWeather(scene, BACK)
  const sparks = createSparks(scene)
  // Two hands and two feet each.
  const trails = createTrails(scene, 8)
  const air = createAir(scene)
  // Behind somebody's big moment there is only speed, in their colour.
  const rush = new Mesh(new PlaneGeometry(40, 24), new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, much: { value: 0 }, tint: { value: new Color() }, at: { value: new Vector2() }, way: { value: 1 } },
    vertexShader: 'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 p; uniform float t,much,way; uniform vec3 tint; uniform vec2 at;
      float h(float n){ return fract(sin(n*91.7)*4375.5); }
      void main(){ vec2 q=p-at; float lane=floor(q.y*7.+q.x*way*.9); float x=q.x*way*.32-t*(2.2+h(lane)*3.); float s=smoothstep(.72,1.,h(lane+floor(x)*17.))*smoothstep(0.,.25,fract(x))*smoothstep(1.,.3,fract(x));
        float near=exp(-dot(q,q)*.45); vec3 c=tint*(.05+.5*near)+mix(tint,vec3(1.),.35)*s*.75; gl_FragColor=vec4(c,much); }`,
  }))
  rush.position.set(0, 0, -1.35)
  rush.layers.set(1)
  rush.visible = false
  scene.add(rush)

  const chart = createChart(scene)

  const print = createPrint(renderer)
  // The billboard films them live, unless this machine is slow.
  let rich = true
  let bang = 0
  let studio: Awaited<ReturnType<typeof createStudio>> | null = null
  const where = new Vector2()

  const bodies: (Body | null)[] = [null, null]
  /** What they stand in. */
  const stands: (Group | null)[] = [null, null]
  /** What each of them was last told, so a new body can pick up from there. */
  const told: { pose: Pose; far: number; flag: boolean }[] = CORNERS.map(() => ({ pose: {}, far: 0, flag: false }))
  const homes = [-3, 3]
  const colors = [new Color(), new Color()]
  let unit = 119
  let low = 0
  let roof = 0
  let set: RingSet | null = null
  /** What the materials know about the place, see cel.ts. */
  const room = { uKey: { value: new Vector3(0, 1, 1) }, uGain: { value: 1 }, uLeft: { value: new Color() }, uRight: { value: new Color() }, uHaze: { value: new Color() } }
  let crowd: Crowd | null = null
  const worn: (Fighter | null)[] = [null, null]
  let size = { w: 0, h: 0 }
  let time = 0
  let then = 0
  let frame = 0
  let wipe = 1
  let mood = 0
  let calm = 0
  let look = 0
  let eye = 0
  let picked: Corner = 0
  let glow = 0
  let seen = true
  let slow = 0
  let frames = 0
  let good = 0
  let tries = 6
  /** Goes from 1 to 0 while the camera swings around the last blow. */
  let swing = 0
  /** Goes from 0 to 1 for a close-up of one corner. */
  let close = 0
  let star: Corner | null = null
  let face: Corner = 0
  /** Where the star stood when the camera turned. */
  let there = 0
  let side = 1
  /** A blow pushes the camera aside, and it swings back. */
  let kick = 0
  const v = new Vector3()
  const chests = [new Vector3(), new Vector3()]

  function fit() {
    renderer.setPixelRatio(sharp)
    renderer.setSize(size.w, size.h, false)
    print.size(size.w, size.h, sharp)
    ;(wet.uniforms.size!.value as Vector2).set(size.w * sharp, size.h * sharp)
    view.size(size.w * 1.2, size.h * 1.2)
  }

  const frameOf = () => ({ middle: size.w / 2, floor: (lens.half.h * 2 - low) * unit, unit, width: size.w, height: size.h })

  /** Draws one frame, in steps. Only the very first one takes a break between them. `dt` follows the slow motion. `real` does not: the camera keeps its pace. */
  function* passes(dt: number, real = dt) {
    if (!set || !size.w) return
    // Every ring has its own light, and they all share these.
    for (const k of Object.keys(ROOM) as (keyof typeof ROOM)[]) (ROOM[k] as { value: unknown }).value = room[k].value
    time += dt
    // The room quietens down when nobody is fighting.
    calm += (mood - calm) * Math.min(1, dt * 2)
    for (const n of CORNERS) bodies[n]?.chest(chests[n]!)
    const middle = (chests[0]!.x + chests[1]!.x) / 2
    swing = Math.max(0, swing - real / 2.6)
    const round = Math.sin((1 - swing) * Math.PI * 2) * (swing > 0 ? 3.4 : 0) * side
    const want = look * 1.3 + middle * 0.35 + Math.sin(time * 0.23) * 0.22 + round
    eye += (want - eye) * (still ? 1 : Math.min(1, real * (swing > 0 ? 7 : 3.2)))
    close = still ? 0 : Math.max(0, Math.min(1, close + (star === null ? -real / 0.22 : real / 0.3)))
    const ease = close * close * (3 - 2 * close)
    kick *= Math.exp(-real * 9)
    lens.aim(eye + kick + ease * (face ? 1.6 : -1.6), 0.55 - Math.sin(swing * Math.PI) * 0.75 - ease * 0.5, 1 - ease * 0.5, ease * (there + (face ? -1 : 1) * lens.half.w * 0.16), ease * (1.12 - lens.middle))
    rush.visible = close > 0
    if (rush.visible) {
      const u = rush.material.uniforms
      u.much!.value = ease
      u.t!.value += real
      u.way!.value = face ? -1 : 1
      u.at!.value.set(there, 1.2)
      u.tint!.value.copy(colors[face]!)
    }
    chart.tick(real, ease, still)
    air.tick(dt * 1000, frameOf())
    set.tick(time, dt, rig)
    set.show.tick(time, dt, calm)
    crowd?.tick(time, dt, calm)
    weather.tick(time)
    sparks.tick(dt)
    mist.forEach((m, i) => { m.uniforms.t!.value = time * (i ? 1.4 : 1) })
    debris.tick(dt)
    tiles.tick(dt)
    // The balloons stay below the life bars.
    talk.tick(real, chests, camera.position.y - 0.55 + lens.half.h - roof / unit, lens.half.w, still)
    for (const n of CORNERS) {
      bodies[n]?.tick(time, dt)
      bodies[n]?.limbs.forEach((l, i) => trails.move(n * 4 + i, v.setFromMatrixPosition(l.matrixWorld), dt, i < 2 ? 0.17 : 0.13))
    }
    const u = wet.uniforms
    v.set(0, 0, BACK).project(camera)
    u.brim!.value = v.y * 0.5 + 0.5
    u.far!.value = view.target.texture
    beams.forEach(({ cone, m, s }, i) => {
      cone.rotation.z = s * (0.34 + Math.sin(time * 0.5 + i * 2) * 0.13) * -1
      cone.visible = set!.light.beams > 0
      m.uniforms.much!.value = set!.light.beams * (1 + calm * 1.2 + glow * 1.2)
    })
    for (const s of steam) {
      const d = s.userData as { age: number; pace: number }
      d.age += dt * d.pace
      if (d.age > 1) {
        d.age = 0
        s.position.set(rand(-6, 6), rand(0, 0.5), rand(BACK + 0.2, -1.8))
      }
      s.position.y += dt * 0.1
      s.position.x += dt * 0.12
      s.scale.setScalar(1.4 + d.age * 2.2)
      ;(s.material as MeshBasicMaterial).opacity = Math.sin(d.age * Math.PI) * 0.06
    }
    for (const w of waves) {
      if (w.age >= 1) continue
      w.age = Math.min(1, w.age + dt * 1.9)
      w.m.visible = w.age < 1
      w.m.scale.setScalar(0.3 + (1 - (1 - w.age) ** 3) * w.size)
      ;(w.m.material as MeshBasicMaterial).opacity = (1 - w.age) ** 2 * 0.9
    }
    glow = Math.max(0, glow - dt * 3.4)
    blast.intensity = glow * glow * 26
    const mine = bodies[picked]
    spot.visible = !!mine && mood < 0.5
    if (mine) spot.position.x = homes[picked]!
    spot.scale.setScalar(1 + Math.sin(time * 2.4) * 0.04)
    wipe = still ? 1 : Math.min(1, wipe + dt / WIPE)
    view.material.uniforms.wipe!.value = wipe
    view.material.uniforms.dim!.value = 1 - calm * 0.3

    yield
    if (rich) set.show.film?.(renderer, scene, chests, [mirror, view.quad, spot], time)
    yield
    renderer.setRenderTarget(view.target)
    renderer.render(distance, camera)
    renderer.setRenderTarget(null)
    yield
    bang = Math.max(0, bang - real)
    // Two frames of ink and paper: first one way round, then the other.
    print.draw(scene, distance, camera, talk.root, time, bang > 0.045 ? 2 : bang > 0 ? 1 : 0, where, real, rich)
  }
  let seeing: (() => void) | null = null
  function draw(dt: number, real = dt) {
    const all = passes(dt, real)
    while (!all.next().done);
    seeing?.()
  }

  function step(to: number) {
    level = to
    ;[sharp, rich] = levels[level]!
    fit()
  }
  /** A slow machine loses the live billboard first, then pixels. After ten good seconds it may try again, but not forever. */
  function watch(ms: number) {
    if (ms > 250) return
    slow += ms
    if (++frames < 90) return
    const each = slow / frames
    slow = frames = 0
    good = each < 20 ? good + 1 : 0
    if (each >= 26 && level < levels.length - 1) step(level + 1)
    else if (good > 6 && level && tries) { tries--; good = 0; step(level - 1) }
  }

  function tick(t: number) {
    frame = requestAnimationFrame(tick)
    const ms = t - (then || t)
    then = t
    if (!seen || !open) return
    watch(ms)
    draw(Math.min(50, ms) / 1000 * speed(), Math.min(50, ms) / 1000)
  }
  /** Without motion, one picture per change is enough. */
  function redraw() {
    if (!still || frame || !open) return
    frame = requestAnimationFrame(() => {
      frame = 0
      snap()
    })
  }
  function snap() {
    for (const n of CORNERS) bodies[n]?.settle()
    draw(0)
  }
  const eyes = new IntersectionObserver(([e]) => { seen = e?.isIntersecting ?? true; then = 0 })
  eyes.observe(canvas)

  /** Each fighter has the coloured light of their side behind them. */
  function rim(n: Corner) {
    if (!set) return
    rims[n]!.color.set(set.light.edges[n])
    rims[n]!.intensity = 190
  }

  function clear(root: Object3D) {
    root.traverse((o) => {
      if (!(o instanceof Mesh || o instanceof Points)) return
      if (o instanceof InstancedMesh) o.dispose()
      o.geometry.dispose()
      for (const m of [o.material].flat() as (Material & { map?: { dispose(): void } | null })[]) {
        m.map?.dispose()
        m.dispose()
      }
    })
    root.removeFromParent()
  }

  // Everything slow is a job, done in small pieces between the frames. Until the first picture is up nothing is drawn at all.
  let open = false
  let gone = false
  let broken: unknown = null
  const mark = (done: number) => { if (!open && !gone) tell?.(done) }
  async function pause() {
    await breathe()
    if (gone) throw GONE
  }
  const warm = createWarmer(renderer, camera, pause)
  const maker = new PMREMGenerator(renderer)
  const shade = new Group().add(...shadows())
  const queue = createJobs(async () => {
    if (!open && set && size.w) await unveil()
    redraw()
  }, (why) => {
    if (gone) return
    broken = why
    stop()
  })

  const job = (name: string, work: () => Promise<void> | void) => { if (!gone) queue.add(name, work) }

  job('shapes', () => readyMade(pause))

  /** The first picture. What the page asks for in the meantime comes right after it. */
  async function unveil() {
    const { tags, inks, last, page } = print.samples
    await warm(talk.samples, page, { last: true })
    await warm(talk.root, page, { last: true })
    await warm(last, page, { last: true })
    await warm(inks, page)
    await warm(tags, scene)
    await warm(shade, scene)
    await warm(distance, distance)
    await warm(scene, scene, { tell: (n) => mark(0.7 + n * 0.2) })
    const all = passes(0)
    for (const n of [0.92, 0.94, 0.96, 0.98]) {
      await pause()
      if (all.next().done) break
      mark(n)
    }
    then = 0
    open = true
    tell?.(1)
    for (const n of CORNERS) job(`fade ${n}`, async () => { if (stands[n]) await warm(stands[n]!, scene, { faded: true }) })
  }

  async function build(n: number) {
    const next = (SETS[n] ?? SETS[0]!)()
    await pause()
    const fans = createCrowd(next.fans)
    await pause()
    const { light } = next
    const glass = await createStudio(maker, light, warm)
    // Before anybody is dressed for the first time, so their shaders are the right ones.
    scene.environment ??= glass.texture
    mark(0.3)
    for (const n of CORNERS) {
      const f = worn[n]
      if (!f) continue
      await pause()
      fans.dress(n, colors[n]!)
      next.show.dress(n, f, colors[n]!)
    }
    const around = new Scene()
    around.add(next.far, next.show.root, fans.root)
    renderer.initTexture(next.floor.map)
    // The pen draws without fog.
    await warm(print.samples.tags, around)
    around.fog = next.fog
    await warm(around, around, { tell: (n) => mark(0.3 + n * 0.1) })
    await warm(next.near, scene)
    const sky = weather.make(next.weather)
    await warm(sky, scene)
    await pause()

    // From here on it is all one step.
    if (set) {
      view.swap()
      wipe = 0
      clear(distance)
      clear(set.near)
      set.show.drop?.()
      set.floor.map.dispose()
    } else wipe = 1
    set = next
    crowd = fans
    distance = around
    scene.add(next.near)
    tiles.dress(next.floor.map)
    wet.uniforms.much!.value = next.floor.mirror
    lip.color.set(next.edge).multiplyScalar(2.2)
    apron.material.uniforms.tint!.value.set(next.edge)
    key.color.set(light.key.color)
    key.intensity = light.key.power * BRIGHT
    key.position.set(...light.key.at)
    key.angle = light.key.wide
    key.penumbra = light.key.soft
    fill.color.set(light.sky)
    fill.groundColor.set(light.ground)
    fill.intensity = light.ambient
    lamps.forEach((l, i) => {
      const to = light.lamps[i]!
      l.color.set(to.color)
      l.intensity = to.power
      l.position.set(...to.at)
    })
    studio?.dispose()
    studio = glass
    scene.environment = studio.texture
    room.uKey.value.set(...light.key.at).normalize()
    room.uLeft.value.set(light.edges[0])
    room.uRight.value.set(light.edges[1])
    const { pool } = light
    behind.color.set(pool.color)
    behind.intensity = pool.lamp * BRIGHT
    Object.assign(view.material.uniforms, { dark: { value: pool.dark }, tint: { value: new Color(pool.color).multiplyScalar(pool.power) }, pool: { value: new Vector4(...pool.at, pool.wide, pool.tall) } })
    mist.forEach((m, i) => {
      m.uniforms.tint!.value.set(pool.color)
      m.uniforms.much!.value = light.mist * (i ? 0.22 : 0.42)
    })
    Object.assign(wet.uniforms, { dark: { value: pool.dark }, pool: view.material.uniforms.pool })
    print.dress(light)
    room.uGain.value = (Math.PI * new Vector3(...light.key.at).lengthSq()) / key.intensity
    room.uHaze.value.copy(next.fog.color)
    for (const n of CORNERS) if (worn[n]) rim(n)
    for (const s of steam) (s.material as MeshBasicMaterial).color.set(next.edge).lerp(new Color('#fff'), 0.5)
    weather.dress(sky)
  }

  async function change(n: Corner, fighter: Fighter, color: string) {
    const home = new Group()
    const b = createBody(home, n, fighter, color, dot)
    mark(n ? 0.6 : 0.45)
    await pause()
    await warm(home, scene, { tell: (d) => mark((n ? 0.6 : 0.45) + d * 0.1) })
    // They also come and go, and are see-through while they do. The very first picture does not wait for that.
    if (open) await warm(home, scene, { faded: true })
    set?.show.dress(n, fighter, b.color)
    await pause()
    bodies[n]?.drop()
    stands[n]?.removeFromParent()
    stands[n] = home
    scene.add(home)
    b.place(homes[n]!)
    b.pose(told[n]!.pose, told[n]!.far / unit)
    b.surrender(told[n]!.flag)
    b.settle()
    bodies[n] = b
    colors[n]!.copy(b.color)
    worn[n] = fighter
    rim(n)
    beams[n]!.m.uniforms.tint!.value.copy(b.color)
    b.limbs.forEach((_, i) => trails.color(n * 4 + i, b.color))
    crowd?.dress(n, b.color)
    if (picked === n) (spot.material as MeshBasicMaterial).color.copy(b.color).multiplyScalar(1.6)
  }

  function stop() {
    if (gone) return
    gone = true
    open = false
    queue.clear()
    cancelAnimationFrame(frame)
    eyes.disconnect()
    if (set) {
      clear(set.near)
      set.show.drop?.()
      set.floor.map.dispose()
    }
    clear(distance)
    clear(scene)
    mirror.dispose()
    view.drop()
    talk.drop()
    air.drop()
    chart.drop()
    print.drop()
    studio?.dispose()
    maker.dispose()
    release()
    releaseGrain()
    renderer.dispose()
    // The rest of its memory goes at once, and not whenever the browser gets around to it.
    renderer.forceContextLoss()
    tell?.(0)
  }

  if (!still) frame = requestAnimationFrame(tick)
  return {
    film(see) { seeing = see },
    size(w, h, spots, bars, box) {
      if (!w || !h) return
      roof = bars
      size = { w, h }
      unit = spots[0].width / 1.8
      low = (h - spots[0].floor) / unit
      lens.fit(w / unit, h / unit, h / unit / 2 - low)
      chart.place(box && { x: (box.x - w / 2) / unit, y: (h - box.y) / unit - low, width: box.width / unit, height: box.height / unit }, lens)
      spots.forEach((s: Spot, n) => {
        homes[n] = (s.x - w / 2) / unit
        bodies[n]?.place(homes[n]!)
        rims[n]!.target.position.x = homes[n]!
        rims[n]!.position.x = homes[n]! + (n ? 2.2 : -2.2)
      })
      fit()
      // A stage without a size cannot open.
      if (!open) job('size', () => {})
      redraw()
    },
    dress(n, fighter, color) {
      told[n] = { pose: {}, far: 0, flag: false }
      job(`dress ${n}`, () => change(n, fighter, color))
    },
    pose(n, p, far) {
      Object.assign(told[n]!, { pose: p, far })
      bodies[n]?.pose(p, far / unit)
      redraw()
    },
    surrender(n, yes) {
      told[n]!.flag = yes
      bodies[n]?.surrender(yes)
      redraw()
    },
    scene(n) { job('scene', () => build(n)) },
    pick(n) {
      picked = n
      ;(spot.material as MeshBasicMaterial).color.copy(colors[n]!).multiplyScalar(1.6)
      redraw()
    },
    hit({ on, power, clean }) {
      const [target, from] = [bodies[on], on ? 0 : 1]
      if (!target || still) return
      const way = on ? 1 : -1
      target.chest(v)
      blast.position.set(v.x - way * 0.7, v.y, 1.3)
      if (!clean) {
        blast.color.set('#fff1cf')
        glow = Math.max(glow, 0.4)
        tiles.wave(v.x, 0, 0.12)
        return
      }
      blast.color.copy(colors[from]!)
      glow = Math.max(glow, 0.35 + power * 0.85)
      target.flash(0.2 + power * 0.8)
      if (power > 0.75) {
        bang = 0.09
        where.set(0.5 + v.x / lens.half.w / 2, (v.y - camera.position.y + 0.55 + lens.half.h) / lens.half.h / 2)
      }
      talk.knock(on, power)
      tiles.wave(v.x, 0, 0.12 + power * 0.8)
      crowd?.cheer(from, 0.4 + power * 0.9)
      if (power > 0.3) set?.react?.(power, colors[from]!)
      kick = way * (0.15 + power * 0.75)
      if (power > 0.55) print.ripple(0.5 + v.x / lens.half.w / 2, (v.y - camera.position.y + 0.55 + lens.half.h) / lens.half.h / 2, power * 0.7)
      sparks.burst(v.clone().setX(v.x - way * 0.45), colors[from]!, power, way)
      debris.burst(v.clone().setX(v.x - way * 0.4), colors[on]!, Math.round(4 + power * 26), power, way)
      const w = waves.find((q) => q.age >= 1) ?? waves[0]!
      w.age = 0
      w.size = 1.2 + power * 3.4
      w.m.position.set(v.x, 0.012, 0)
      ;(w.m.material as MeshBasicMaterial).color.copy(colors[from]!).multiplyScalar(1.8)
    },
    say(n, line, style: Balloon | null) { job(`say ${n}`, () => talk.say(n, line, style, colors[n]!)) },
    mood(level) { mood = level; redraw() },
    result(winner) {
      crowd?.end(winner)
      if (winner === null || still) return
      swing = 1
      side = winner ? 1 : -1
    },
    focus(n) {
      star = n
      if (n === null) return
      face = n
      there = chests[n]!.x
    },
    chart(picture) { chart.show(picture); redraw() },
    board(up) { chart.raise(up); redraw() },
    show: air.show,
    ripple(p, power) { if (!still && size.w) print.ripple(p.x / size.w, 1 - p.y / size.h, power) },
    look(x) { look = x },
    async ready() {
      await queue.idle()
      if (broken) throw broken
      if (gone) throw GONE
      if (!still) return
      cancelAnimationFrame(frame)
      frame = 0
      snap()
    },
    stop,
  }
}
