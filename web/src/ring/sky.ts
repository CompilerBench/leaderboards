import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, NormalBlending, Points, ShaderMaterial, Vector3 } from 'three'
import type { Scene } from 'three'
import type { RingSet } from './sets'
import { rand } from './paint'

const KINDS = ['ember', 'petal', 'bit', 'snow', 'firefly'] as const
const WIDE = 6.8
const TALL = 5.6

/** Snow, petals, embers, bits or fireflies, whatever the place has in the air. Where each of them is, only the graphics card knows. */
export function createWeather(scene: Scene, back: number) {
  let cloud: Points<BufferGeometry, ShaderMaterial> | null = null
  const clock = { value: 0 }
  return {
    make(w: RingSet['weather']) {
      const g = new BufferGeometry()
      g.setAttribute('position', new BufferAttribute(new Float32Array(Array.from({ length: w.n }, () => [rand(-WIDE, WIDE), rand(0, TALL), rand(back, 5)]).flat()), 3))
      g.setAttribute('luck', new BufferAttribute(new Float32Array(Array.from({ length: w.n * 2 }, () => Math.random())), 2))
      const m = new ShaderMaterial({
        transparent: true, depthWrite: false, blending: w.lit ? AdditiveBlending : NormalBlending,
        uniforms: { t: clock, high: { value: 800 }, size: { value: w.size }, fall: { value: w.fall }, drift: { value: w.drift }, tint: { value: new Color(w.color).multiplyScalar(w.lit ? 1.7 : 1) }, kind: { value: KINDS.indexOf(w.kind) } },
        vertexShader: `attribute vec2 luck; uniform float t,high,size,fall,drift; uniform int kind; varying vec2 k; varying float a,spin;
          void main(){ vec3 p=position; float pace=.6+luck.x*.8; p.y=mod(p.y-fall*t*pace,${TALL.toFixed(1)}); p.x+=sin(t*.9*pace+luck.y*6.3)*drift*(kind==3?.5:1.)+(kind==1?sin(t*.37+luck.x*6.)*.5:0.);
            if(kind==4){ p.x+=sin(t*.5+luck.y*20.)*.7; p.y+=sin(t*.8+luck.x*20.)*.5; p.z+=cos(t*.4+luck.y*9.)*.5; }
            if(kind==1) p.z+=sin(t*.6+luck.y*9.)*.3; p.x=mod(p.x+${WIDE.toFixed(1)},${(WIDE * 2).toFixed(1)})-${WIDE.toFixed(1)};
            vec4 q=modelViewMatrix*vec4(p,1.); k=luck; spin=t*pace; float near=smoothstep(2.2,5.,p.z);
            // What passes close to the camera is big and soft.
            a=mix(1.,.16,near)*smoothstep(0.,.3,p.y)*smoothstep(${TALL.toFixed(1)},${(TALL - 0.6).toFixed(1)},p.y);
            gl_PointSize=size*(.6+luck.x*.9)*(1.+near*1.3)*1.9*high*projectionMatrix[1][1]/-q.z*.5; gl_Position=projectionMatrix*q; }`,
        fragmentShader: `uniform vec3 tint; uniform float t; uniform int kind; varying vec2 k; varying float a,spin;
          void main(){ vec2 p=(gl_PointCoord-.5)*2.; float s=0.; vec3 c=tint;
            if(kind==0){ float d=length(p); s=(exp(-d*d*7.)+smoothstep(.3,.1,d))*(.5+.5*sin(spin*7.+k.y*20.)); c=mix(tint,vec3(1.,.35,.1),k.x*.6); }
            else if(kind==1){ float r=spin*1.3+k.y*6.3; p=mat2(cos(r),-sin(r),sin(r),cos(r))*p; p.y/=.25+.75*abs(cos(spin*2.1+k.x*6.)); p.x+=.25; float d=length(vec2(p.x*.9,p.y*(1.5-p.x*.5))); s=smoothstep(.72,.62,d)*step(0.,1.-smoothstep(.0,.14,p.x-.42)*smoothstep(.16,.0,abs(p.y))); c=tint*(.72+.36*k.x+.2*p.x); }
            else if(kind==2){ vec2 q=abs(p); float one=step(q.x,.16)*step(q.y,.62), zero=step(max(q.x*1.35,q.y),.62)-step(max(q.x*1.35,q.y),.36); s=(mod(floor(spin*.7+k.y*9.),2.)<1.?one:zero)+exp(-dot(p,p)*5.)*.28; }
            else if(kind==3){ float d=length(p); s=mix(smoothstep(1.,.1,d),smoothstep(.95,.7,d)*.8,step(a,.6)); }
            else { float d=length(p); s=(exp(-d*d*6.)+smoothstep(.26,.1,d)*1.4)*pow(.5+.5*sin(spin*2.4+k.y*30.),3.); }
            if(s<.01) discard; gl_FragColor=vec4(c,min(1.,s*a)); }`,
      })
      const next = new Points(g, m)
      next.frustumCulled = false
      next.onBeforeRender = (r) => { m.uniforms.high!.value = r.getRenderTarget()?.height ?? r.domElement.height }
      return next
    },
    dress(next: Points<BufferGeometry, ShaderMaterial>) {
      if (cloud) {
        cloud.removeFromParent()
        cloud.geometry.dispose()
        cloud.material.dispose()
      }
      cloud = next
      scene.add(cloud)
    },
    tick(time: number) { clock.value = time },
  }
}

const SPARKS = 420
/** Showers of sparks that jump over the floor. JavaScript says when and where. The rest happens on the graphics card. */
export function createSparks(scene: Scene) {
  const showers = [0, 1, 2].map(() => {
    const g = new InstancedBufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), 3))
    g.setAttribute('luck', new InstancedBufferAttribute(new Float32Array(Array.from({ length: SPARKS * 4 }, () => Math.random())), 4))
    g.instanceCount = SPARKS
    const m = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { age: { value: 9 }, from: { value: new Vector3() }, tint: { value: new Color() }, power: { value: 1 }, way: { value: 1 } },
      vertexShader: `attribute vec4 luck; uniform float age,power,way; uniform vec3 from; varying vec2 v; varying float hot;
        vec3 place(float u,vec3 s){ vec3 p=from+s*u*exp(-u*.55); float g=5.4; p.y-=g*u*u;
          // Down to the floor, and up again with what is left.
          float fall=(s.y+sqrt(s.y*s.y+4.*g*from.y))/(2.*g); if(u>fall){ float w=u-fall; p.y=max(0.,s.y*.42*w+1.3*w-g*w*w); } p.y=abs(p.y)+.012; return p; }
        void main(){ float a=luck.x*6.2832, e=luck.y*2.-1., f=(1.2+5.4*luck.z*luck.z)*(.5+.75*power); float d=sqrt(1.-e*e*.8); vec3 s=vec3(cos(a)*d+way*.55,abs(e)*1.15+.15,sin(a)*d*.8)*f;
          float life=.35+luck.w*.95*power+.2; float u=age; vec3 p=place(u,s), q=place(max(0.,u-.022),s); vec4 P=modelViewMatrix*vec4(p,1.), Q=modelViewMatrix*vec4(q,1.);
          vec2 dir=P.xy-Q.xy; float l=length(dir); dir=l>1e-5?dir/l:vec2(1.,0.); hot=u<life?1.-u/life:0.; float w=(.009+.012*luck.y)*(.4+.6*hot);
          P.xy+=dir*position.x*(l*.5+w)+vec2(-dir.y,dir.x)*position.y*w; v=position.xy; gl_Position=hot>0.?projectionMatrix*P:vec4(9.); }`,
      fragmentShader: 'uniform vec3 tint; varying vec2 v; varying float hot; void main(){ float s=(1.-v.y*v.y)*smoothstep(1.,.5,abs(v.x)); gl_FragColor=vec4(mix(tint,vec3(1.,.93,.78),hot*hot)*s*(1.2+2.6*hot),s*min(1.,hot*3.)); }',
    })
    const mesh = new Mesh(g, m)
    mesh.frustumCulled = false
    mesh.visible = false
    scene.add(mesh)
    return { mesh, u: m.uniforms as Record<'age' | 'power' | 'way', { value: number }> & { from: { value: Vector3 }; tint: { value: Color } } }
  })
  let next = 0
  return {
    burst(from: Vector3, color: Color, power: number, way: number) {
      const { mesh, u } = showers[next]!
      next = (next + 1) % showers.length
      u.age.value = 0
      u.from.value.copy(from)
      u.tint.value.copy(color)
      u.power.value = power
      u.way.value = way
      mesh.geometry.instanceCount = Math.round(SPARKS * (0.25 + 0.75 * power))
      mesh.visible = true
    },
    tick(dt: number) {
      for (const { mesh, u } of showers) {
        if (!mesh.visible) continue
        u.age.value += dt
        if (u.age.value > 1.7) mesh.visible = false
      }
    },
  }
}

const LONG = 16
/** The streak a fast fist or boot leaves in the air. */
export function createTrails(scene: Scene, n: number) {
  const trails = Array.from({ length: n }, () => {
    const g = new BufferGeometry()
    const spots = new BufferAttribute(new Float32Array(LONG * 2 * 3), 3)
    const along = new Float32Array(LONG * 4)
    const index: number[] = []
    for (let i = 0; i < LONG; i++) {
      along.set([i / (LONG - 1), -1, i / (LONG - 1), 1], i * 4)
      if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2)
    }
    g.setAttribute('position', spots)
    g.setAttribute('uv', new BufferAttribute(along, 2))
    g.setIndex(index)
    const m = new ShaderMaterial({
      transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms: { tint: { value: new Color() }, much: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 v; uniform vec3 tint; uniform float much; void main(){ float e=1.-v.y*v.y; float tail=pow(1.-v.x,1.6); gl_FragColor=vec4((tint*e+vec3(1.)*pow(e,6.)*.5)*tail*much,1.); }',
    })
    const mesh = new Mesh(g, m)
    mesh.frustumCulled = false
    scene.add(mesh)
    return { mesh, spots, past: Array.from({ length: LONG }, () => new Vector3()), much: 0, fresh: true }
  })
  const [side, way] = [new Vector3(), new Vector3()]
  return {
    color(i: number, c: Color) { (trails[i]!.mesh.material.uniforms.tint!.value as Color).copy(c) },
    /** Where the fist is now. Slow ones leave nothing behind. */
    move(i: number, at: Vector3, dt: number, wide: number) {
      const t = trails[i]!
      if (t.fresh) { t.past.forEach((p) => p.copy(at)); t.fresh = false }
      const speed = dt > 0 ? t.past[0]!.distanceTo(at) / dt : 0
      // Gone and back somewhere else is not fast, it is a trick.
      if (speed > 90) { t.past.forEach((p) => p.copy(at)); t.much = 0 } else if (dt > 0) {
        t.past.unshift(t.past.pop()!.copy(at))
        t.much += (Math.min(1, Math.max(0, (speed - 4.5) / 9)) - t.much) * Math.min(1, dt * 16)
      }
      t.mesh.visible = t.much > 0.02
      if (!t.mesh.visible) return
      t.mesh.material.uniforms.much!.value = t.much * 0.75
      for (let j = 0; j < LONG; j++) {
        const [a, b] = [t.past[Math.max(0, j - 1)]!, t.past[Math.min(LONG - 1, j + 1)]!]
        way.subVectors(a, b)
        side.set(-way.y, way.x, 0)
        if (side.lengthSq() < 1e-8) side.set(0, 0, 0)
        else side.normalize().multiplyScalar(wide * (1 - j / LONG))
        const p = t.past[j]!
        t.spots.setXYZ(j * 2, p.x - side.x, p.y - side.y, p.z)
        t.spots.setXYZ(j * 2 + 1, p.x + side.x, p.y + side.y, p.z)
      }
      t.spots.needsUpdate = true
    },
  }
}
