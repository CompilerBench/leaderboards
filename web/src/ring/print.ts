import { Color, DoubleSide, FloatType, Group, HalfFloatType, Mesh, NearestFilter, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3, Vector4, WebGLRenderTarget } from 'three'
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js'
import type { RingSet } from './sets'
import type { Camera, Material, Object3D, Texture, WebGLRenderer } from 'three'
import { f } from './cel'
import { LOOK } from './look'
import { kinds } from './warm'

const NOISE = `float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float ns(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(h21(i),h21(i+vec2(1,0)),k.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),k.x),k.y); }`
const { line, picture, impact } = LOOK
const vec = (hex: string) => { const c = new Color(hex).convertLinearToSRGB(); return `vec3(${f(c.r)},${f(c.g)},${f(c.b)})` }

/** Turns the painted scene into a finished picture: ink lines, glow, colour, and lettering on top. */
export function createPrint(renderer: WebGLRenderer) {
  const shot = new WebGLRenderTarget(8, 8, { type: HalfFloatType, samples: 4 })
  // Who is where, and how far away: red is the object, green the distance, blue the pen.
  const who = new WebGLRenderTarget(8, 8, { type: FloatType, minFilter: NearestFilter, magFilter: NearestFilter })
  const tag = new ShaderMaterial({
    side: DoubleSide, uniforms: { id: { value: 0 }, line: { value: 1 } },
    vertexShader: `uniform float id; varying float z; varying float i; void main(){ mat4 m=modelViewMatrix; i=id;
      #ifdef USE_INSTANCING
        m=m*instanceMatrix; i=fract(id+float(gl_InstanceID)*.61803);
      #endif
      vec4 p=m*vec4(position,1.); z=-p.z; gl_Position=projectionMatrix*p; }`,
    fragmentShader: 'uniform float line; varying float z; varying float i; void main(){ gl_FragColor=vec4(i,z/40.,line,1.); }',
  })
  tag.onBeforeRender = (_, __, ___, ____, o) => {
    const d = o.userData as { group?: number; line?: number }
    tag.uniforms.id!.value = ((d.group ? d.group + 5000 : o.id) * 0.61803) % 1
    tag.uniforms.line!.value = d.line ?? 1
    tag.uniformsNeedUpdate = true
  }
  // Light that spills over the edges: only the brightest parts, blurred at a quarter of the size.
  const glow = [0, 1].map(() => new WebGLRenderTarget(8, 8, { type: HalfFloatType, depthBuffer: false }))
  const blur = new ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { s: { value: shot.texture as Texture }, step_: { value: new Vector2() }, first: { value: 1 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D s; uniform vec2 step_; uniform float first;
      void main(){ vec3 c=vec3(0.); float n=0.; for(int i=-7;i<=7;i++){ float a=float(i); float k=exp(-a*a/20.); vec3 t=texture2D(s,v+step_*a).rgb; if(first>.5){ t=max(t-.85,0.); t*=min(1.,1.3/max(.001,max(t.r,max(t.g,t.b)))); } c+=t*k; n+=k; } gl_FragColor=vec4(c/n,1.); }`,
  })
  // The same light again, much wider and much fainter. That is what makes a lamp look bright.
  const halo = [0, 1].map(() => new WebGLRenderTarget(8, 8, { type: HalfFloatType, depthBuffer: false }))
  // Shafts of light: the bright parts of the place, pulled away from where the light is. Whoever stands in front of them throws a shadow into the air.
  const shafts = [0, 1].map(() => new WebGLRenderTarget(8, 8, { type: HalfFloatType, depthBuffer: false }))
  const pull = new ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { s: { value: shot.texture as Texture }, w: { value: who.texture }, sun: { value: new Vector2(0.5, 0.5) }, first: { value: 1 }, long: { value: 0.5 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D s,w; uniform vec2 sun; uniform float first,long;
      void main(){ vec3 c=vec3(0.); float n=0.; vec2 d=(sun-v)*long/10.; for(int i=0;i<10;i++){ vec2 p=v+d*float(i); vec3 k=texture2D(s,p).rgb;
        if(first>.5){ k=min(max(k-.3,0.),vec3(1.2))*(1.-texture2D(w,p).a)*smoothstep(.9,.1,length((p-sun)*vec2(1.3,1.))); } float q=1.-float(i)*.055; c+=k*q; n+=q; } gl_FragColor=vec4(c/n,1.); }`,
  })
  const uniforms = {
    c: { value: shot.texture }, w: { value: who.texture }, s: { value: glow[0]!.texture }, px: { value: new Vector2() }, dpr: { value: 1 }, t: { value: 0 }, wide: { value: 2 }, bang: { value: 0 }, at: { value: new Vector2(0.5, 0.5) },
    far: { value: halo[0]!.texture }, beam: { value: shafts[1]!.texture }, rays: { value: 0 }, low: { value: new Vector3() }, high: { value: new Vector3(1, 1, 1) }, shock: { value: [0, 1].map(() => new Vector4(0, 0, 1, 0)) },
  }
  const post = new ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms,
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D c,w,s,far,beam; uniform vec2 px,at; uniform float dpr,t,wide,bang,rays; uniform vec3 low,high; uniform vec4 shock[2];
      ${NOISE}
      // Very bright things keep their colour. Only the brightest heart of them turns white.
      vec3 tex(vec2 p){ vec3 k=min(texture2D(c,p).rgb,vec3(12.)); float m=max(k.r,max(k.g,k.b)); if(m>1.) k=mix(k/m,vec3(1.),smoothstep(1.5,11.,m)*.9)*(1.+.55*log(m)); vec3 film=(k*(2.51*k+.03))/(k*(2.43*k+.59)+.14); return pow(clamp(mix(k,film,${f(picture.film)}),0.,1.),vec3(1./2.2)); }
      float lum(vec3 k){ return dot(k,vec3(.3,.59,.11)); }
      void main(){
        vec2 fp=gl_FragCoord.xy/dpr,u=v; float bent=0.;
        // A shock runs outwards and bends everything it passes, each colour a little differently.
        for(int i=0;i<2;i++){ vec4 k=shock[i]; if(k.z>=1.) continue; vec2 d=(v-k.xy)*vec2(wide,1.); float r=length(d)+1e-4; float e=(r-(1.-pow(1.-k.z,2.))*.95)*11.; float b=exp(-e*e)*k.w*pow(1.-k.z,1.4); u-=d/r/vec2(wide,1.)*b*.045; bent+=b; }
        vec3 o=tex(u); if(bent>.01){ vec2 q=(u-.5)*bent*.014; o.r=tex(u+q).r; o.b=tex(u-q).b; o+=bent*.05; }
        vec4 me=texture2D(w,u);
        ${picture.glow ? `vec3 g=texture2D(s,u).rgb+texture2D(far,u).rgb*1.1+texture2D(beam,u).rgb*rays; o+=(1.-o)*(1.-exp(-g*${f(picture.glow)}));` : ''}
        ${picture.touch ? `float zz=me.g*40.; if(me.a>.5&&zz<16.5){ float occ=0.; float turn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*3.1416;
          // Two spots on opposite sides. Only a dent has both of them nearer than the middle, so round things stay clean.
          for(int i=0;i<14;i++){ float a=turn+float(i)*2.4; vec2 q=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/14.)*22.*px*dpr; vec4 k=texture2D(w,v+q),l=texture2D(w,v-q);
            float d1=k.a>.5?zz-k.g*40.:-1.,d2=l.a>.5?zz-l.g*40.:-1.; d1=d1>.8?0.:max(d1,-.25); d2=d2>.8?0.:max(d2,-.25); occ+=smoothstep(.015,.16,d1+d2); }
          o*=1.-occ/14.*${f(picture.touch)}*smoothstep(16.5,15.,zz); }` : ''}
        ${line.wide ? `float cover=0.; vec2 near=v; float best=me.a>.5?me.g:9.;
        float pen=${f(line.wide)}*${line.rough ? `mix(1.,.35+1.3*ns(fp*.045+floor(t*8.)*3.7),${f(line.rough)})` : '1.'};
        for(int i=0;i<16;i++){ float a=float(i)*.3927; float ring=i%2==0?1.:.5; vec2 q=v+vec2(cos(a),sin(a))*pen*ring*px*dpr; vec4 k=texture2D(w,q);
          float s=max(me.b*me.a,k.b*k.a); if(s<=.01) continue; if(ring>s) continue;
          bool other=abs(k.r-me.r)>.003||k.a!=me.a; float gap=abs(k.g-me.g)*40.; bool outer=k.a<.5||me.a<.5||gap>.9;
          if(other||gap>.45){ cover+=(outer?1.:${f(line.inner)})*(s<.99?.8:1.); float z=k.a>.5?k.g:9.; if(z<best){ best=z; near=q; } } }
        cover=smoothstep(.0,.36,cover/16.);
        vec3 own=tex(near); vec3 ink=mix(${vec(line.color)},own*own*.5,${f(line.own)}); o=mix(o,ink,cover);` : ''}
        o=mix(vec3(lum(o)),o,${f(picture.color)}); o=(o-.5)*${f(picture.contrast)}+.5;
        float L=lum(o); o+=low*(1.-smoothstep(0.,.42,L))*.3; o*=mix(vec3(1.),high,smoothstep(.35,.95,L)*.45);
        o*=1.-${f(picture.edge)}*2.*smoothstep(.4,.95,length((v-.5)*vec2(1.1,1.)));
        ${picture.grain ? `o+=(h21(fp+floor(t*24.)*7.)-.5)*${f(picture.grain)}*2.;` : ''}
        if(bang>.5){ vec2 q=(v-at)*vec2(wide,1.); float a=atan(q.y,q.x),r=length(q); float rays=step(.55,ns(vec2(a*34.,7.)))*smoothstep(.12,.5,r);
          float k=step(.5,me.a)*step(.34,lum(o)); k=me.a>.5&&me.b>.9?k:rays; o=mix(${vec(impact.ink)},${vec(impact.paper)},bang>1.5?1.-k:k); }
        gl_FragColor=vec4(o,1.); }`,
  })
  // The scene is smoothed before it gets its colours, and a bright edge comes out in steps again. So the finished picture is smoothed once more.
  const done = new WebGLRenderTarget(8, 8, { depthBuffer: false })
  const smooth = new ShaderMaterial({ ...FXAAShader, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', depthTest: false, depthWrite: false, uniforms: { tDiffuse: { value: done.texture }, resolution: { value: uniforms.px.value } } })
  const quad = new Mesh<PlaneGeometry, ShaderMaterial>(new PlaneGeometry(2, 2), post)
  quad.frustumCulled = false
  const page = new Scene()
  page.add(quad)
  const flat = new OrthographicCamera()

  /** Draws the outlines' map of one scene. `all` takes everything solid, otherwise only what asked for a line. */
  function trace(scene: Scene, camera: Camera, all: boolean) {
    const hidden: Object3D[] = []
    scene.traverseVisible((o) => {
      const m = (o as Mesh).material as Material | undefined
      if (!m) return
      const d = o.userData as { line?: number }
      if (!(o instanceof Mesh) || d.line === 0 || (!all && !d.line) || (m.transparent && !m.depthWrite) || o.layers.mask !== 1) hidden.push(o)
    })
    // Only the material hides, so children stay where they are.
    hidden.forEach((o) => { o.layers.disableAll() })
    const mask = camera.layers.mask
    camera.layers.set(0)
    const fog = scene.fog
    scene.fog = null
    scene.overrideMaterial = tag
    renderer.render(scene, camera)
    scene.overrideMaterial = null
    scene.fog = fog
    camera.layers.mask = mask
    return hidden
  }
  const masks = new Map<Object3D, number>()

  /** One of each, for warm.ts. `tags` are lit by the place, the others hang on the `page`. The `last` one is drawn on the canvas. */
  const g = quad.geometry
  const samples = { tags: new Group().add(...kinds(tag)), inks: new Group().add(new Mesh(g, blur), new Mesh(g, pull), new Mesh(g, post)), last: new Mesh(g, smooth), page }

  return {
    samples,
    /** The place decides where the shafts come from, and the last touch of colour. */
    dress({ pool, rays, grade }: RingSet['light']) {
      uniforms.rays.value = rays
      pull.uniforms.sun!.value.set(...pool.at)
      const c = new Color(grade.low).convertLinearToSRGB()
      uniforms.low.value.set(c.r, c.g, c.b)
      c.set(grade.high).convertLinearToSRGB()
      uniforms.high.value.set(c.r, c.g, c.b).divideScalar(c.r * 0.3 + c.g * 0.59 + c.b * 0.11)
    },
    /** Bends the picture around x and y, from 0 to 1. */
    ripple(x: number, y: number, power: number) {
      const old = uniforms.shock.value.reduce((a, b) => (b.z > a.z ? b : a))
      old.set(x, y, 0, power)
    },
    size(w: number, h: number, dpr: number) {
      shot.setSize(w * dpr, h * dpr)
      who.setSize(w * dpr, h * dpr)
      done.setSize(w * dpr, h * dpr)
      glow.forEach((g) => g.setSize(Math.ceil(w / 4), Math.ceil(h / 4)))
      halo.forEach((g) => g.setSize(Math.ceil(w / 12), Math.ceil(h / 12)))
      shafts.forEach((g) => g.setSize(Math.ceil(w / 4), Math.ceil(h / 4)))
      uniforms.px.value.set(1 / (w * dpr), 1 / (h * dpr))
      uniforms.dpr.value = dpr
      uniforms.wide.value = w / h
    },
    /** `over` is lettering: it goes on last, and nothing ever covers it. */
    draw(scene: Scene, distance: Scene, camera: Camera, over: Object3D, time: number, bang: number, at: Vector2, dt: number, rich: boolean) {
      for (const k of uniforms.shock.value) k.z = Math.min(1, k.z + dt * 1.7)
      uniforms.t.value = time
      uniforms.bang.value = bang
      uniforms.at.value.copy(at)
      over.visible = false
      renderer.setRenderTarget(shot)
      renderer.render(scene, camera)
      const shadows = renderer.shadowMap.autoUpdate
      renderer.shadowMap.autoUpdate = false
      renderer.setRenderTarget(who)
      renderer.setClearColor(0, 0)
      renderer.clear()
      renderer.autoClear = false
      for (const [s, all] of [[distance, false], [scene, true]] as const) {
        s.traverse((o) => masks.set(o, o.layers.mask))
        const hidden = trace(s, camera, all)
        hidden.forEach((o) => { o.layers.mask = masks.get(o)! })
        masks.clear()
        renderer.clearDepth()
      }
      quad.material = blur
      const u = blur.uniforms
      for (const [to, from, x, y] of [[1, shot, 1, 0], [0, glow[1]!, 0, 1], [1, glow[0]!, 2.2, 0], [0, glow[1]!, 0, 2.2]] as const) {
        u.first!.value = from === shot ? 1 : 0
        u.s!.value = from.texture
        u.step_!.value.set(x / glow[0]!.width, y / glow[0]!.height)
        renderer.setRenderTarget(glow[to]!)
        renderer.render(page, flat)
      }
      for (const [to, from, x, y] of [[1, glow[0]!, 1, 0], [0, halo[1]!, 0, 1]] as const) {
        u.first!.value = 0
        u.s!.value = from.texture
        u.step_!.value.set(x * 1.5 / halo[0]!.width, y * 1.5 / halo[0]!.height)
        renderer.setRenderTarget(halo[to]!)
        renderer.render(page, flat)
      }
      // A slow machine does without the shafts.
      if (rich && uniforms.rays.value) {
        quad.material = pull
        const p = pull.uniforms
        for (const [to, from, long] of [[0, shot, 0.7], [1, shafts[0]!, 0.09]] as const) {
          p.first!.value = to ? 0 : 1
          p.s!.value = from.texture
          p.long!.value = long
          renderer.setRenderTarget(shafts[to]!)
          renderer.render(page, flat)
        }
      } else {
        renderer.setRenderTarget(shafts[1]!)
        renderer.clear()
      }
      quad.material = post
      renderer.setRenderTarget(done)
      renderer.render(page, flat)
      quad.material = smooth
      renderer.setRenderTarget(null)
      renderer.render(page, flat)
      over.visible = true
      // On its own, and not with everything else hidden: without its lamps the scene would look up every shader again, twice a frame.
      if (over.children.some((o) => o.visible)) {
        renderer.clearDepth()
        renderer.render(over, camera)
      }
      renderer.autoClear = true
      renderer.shadowMap.autoUpdate = shadows
    },
    drop() {
      shot.dispose()
      who.dispose()
      for (const g of [...glow, ...halo, ...shafts]) g.dispose()
      pull.dispose()
      blur.dispose()
      post.dispose()
      done.dispose()
      smooth.dispose()
      tag.dispose()
      quad.geometry.dispose()
    },
  }
}
