import { Color, Mesh, MeshLambertMaterial, Vector3 } from 'three'
import type { MeshLambertMaterialParameters, Object3D } from 'three'
import { LOOK } from './look'

export const f = (n: number) => n.toFixed(4)
const { shade, rim, shine: gloss } = LOOK
/** What every material knows about the room. Each place sets it once. */
export const ROOM = {
  uKey: { value: new Vector3(0, 1, 1) },
  /** Makes full light from the main lamp count as 1, however strong or far it is. */
  uGain: { value: 1 },
  /** The light from behind, left and right. */
  uLeft: { value: new Color('#f0a') }, uRight: { value: new Color('#0cf') },
  uHaze: { value: new Color('#889') },
}
type Grain = 'leather' | 'cloth' | 'felt'
/** The height of the surface, in the units of the model. */
const GRAIN: Record<Grain, string> = {
  leather: 'float high(vec3 p){ return vn(p*34.)*.65+vn(p*78.)*.35; }',
  cloth: 'float high(vec3 p){ vec3 a=abs(gN); vec2 q=a.z>a.x&&a.z>a.y?p.xy:a.x>a.y?p.zy:p.xz; q*=150.; return .5+.25*sin(q.x+q.y)+.25*sin(q.x-q.y)*sin(q.y*.5); }',
  felt: 'float high(vec3 p){ return vn(p*vec3(120.,120.,60.))*.6+vn(p*30.)*.4; }',
}
const DEPTH: Record<Grain, number> = { leather: 0.0045, cloth: 0.0016, felt: 0.0016 }

interface Paint extends MeshLambertMaterialParameters {
  /** 0 for cloth and other things that never catch a highlight. */
  shine?: number
  grain?: Grain
  /** How far away it looks. */
  haze?: number
  /** A floor: it takes the light as it comes. */
  floor?: boolean
  rim?: number
  /** Its own change to the shader, run first. Two different ones need two different names. */
  before?: MeshLambertMaterial['onBeforeCompile']
}

/** Matte paint, cloth and leather. Nothing in the room reflects in them, they only take the light of the lamps. */
export function cel({ shine = 1, grain, haze = 0, floor = false, rim: edge = 1, before, ...rest }: Paint) {
  const m = new MeshLambertMaterial(rest)
  const texture = grain && shade.grain ? grain : undefined
  m.onBeforeCompile = (s, r) => {
    before?.call(m, s, r)
    Object.assign(s.uniforms, ROOM)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj,vObjN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj=position; vObjN=normal;')
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        #define DPR ${f(Math.min(typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1, 2))}
        varying vec3 vObj,vObjN; uniform vec3 uKey,uLeft,uRight,uHaze; uniform float uGain;
        ${texture ? `vec3 gN; float vh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float vn(vec3 p){ vec3 i=floor(p),k=fract(p); k=k*k*(3.-2.*k);
          return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),k.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),k.x),k.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),k.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),k.x),k.y),k.z); }
        ${GRAIN[texture]}` : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float bump=.5; vec3 smooth_=normal;
        ${texture ? `gN=normalize(vObjN); bump=high(vObj); vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float det=dot(sx,r1);
        vec2 slope=vec2(dFdx(bump),dFdy(bump))*${f(DEPTH[texture] * shade.grain)}; vec3 push=sign(det)*(slope.x*r1+slope.y*r2); normal=normalize(abs(det)*normal-push);` : ''}`)
      .replace('#include <lights_lambert_fragment>', '#include <lights_lambert_fragment>\nmaterial.diffuseColor=vec3(1.);')
      .replace('#include <opaque_fragment>', `
        vec3 beam=reflectedLight.directDiffuse*${haze ? '3.14' : 'uGain'}; float e=max(beam.r,max(beam.g,beam.b)); vec3 hue=beam/max(e,.0001);
        vec3 room=reflectedLight.indirectDiffuse*${f(floor || haze ? 1 : shade.room)};
        vec3 base=diffuseColor.rgb*(1.+(bump-.5)*${f(0.22 * shade.grain)}); vec3 eye=normalize(vViewPosition); vec3 key=normalize((viewMatrix*vec4(uKey,0.)).xyz);
        ${floor ? 'float lit=min(e,1.6); float band=0.;' : `float cut=smoothstep(${f(shade.step - shade.soft)},${f(shade.step + shade.soft)},e); float lit=mix(cut,min(e,1.)*(.35+.65*cut),${f(shade.real)})+max(e-1.,0.)*.35;
        float band=cut*(1.-cut)*4.;`}
        ${shade.hatch && !floor && !haze ? `vec2 hp=vec2(gl_FragCoord.x+gl_FragCoord.y,0.)*.7071/DPR; float hl=abs(fract(hp.x/5.2)-.5)*2.; float hd=smoothstep(0.,.6,1.-e/${f((shade.step + shade.soft) * 1.6)}); base*=1.-smoothstep(1.-hd*.7+.1,1.-hd*.7-.1,1.-hl)*${f(shade.hatch * 0.6)};` : ''}
        vec3 out_=base*(room+mix(vec3(1.),hue,.8)*lit*1.5)+base*base*band*hue*${f(shade.bleed)};
        ${edge && !floor ? `float turn_=1.-max(dot(smooth_,eye),0.); float ed=smoothstep(${f(1 - rim.wide)},1.,turn_); ${shade.real < 0.3 ? 'ed=smoothstep(.12,.16,ed);' : 'ed*=ed*(3.-2.*ed)*.6+.4;'}
        float sL=smoothstep(.1,.75,dot(smooth_,vec3(-.86,.42,-.2))), sR=smoothstep(.1,.75,dot(smooth_,vec3(.86,.42,-.2)));
        out_+=mix(base,vec3(1.),${f(rim.white)})*(uLeft*sL+uRight*sR)*ed*${f(rim.much * edge)};` : ''}
        ${shine && gloss.much ? `float sp=max(dot(normal,normalize(key+eye)),0.); out_+=hue*min(e,1.)*${gloss.hard ? `smoothstep(.952,.962,sp)*${f(shine * gloss.much)}` : `(pow(sp,9.)*.12+pow(sp,42.)*.3)*${f(shine * gloss.much)}`};` : ''}
        ${haze ? `out_=mix(out_,uHaze,${f(haze)});` : ''}
        outgoingLight=out_+totalEmissiveRadiance;
        #include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => `cel:${shine}:${grain}:${haze}:${floor}:${edge}:${before ? 1 : 0}:${rest.name ?? ''}`
  return m
}

/** Tells the pen what to do with an object. 0 leaves it without a line, less than 1 makes a thinner one. Things that share a `group` get no line between them. */
export function pen<T extends Object3D>(o: T, line: number, group?: number): T {
  o.traverse((c) => { if (c instanceof Mesh) Object.assign(c.userData, group === undefined ? { line } : { line, group }) })
  return o
}
let groups = 0
export const nextGroup = () => ++groups
