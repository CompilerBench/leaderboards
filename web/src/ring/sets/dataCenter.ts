import { AdditiveBlending, BoxGeometry, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, Fog, Group, HemisphereLight, Matrix4, MeshBasicMaterial, PlaneGeometry, RepeatWrapping, TorusGeometry, TubeGeometry, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import { cel } from '../cel'
import { dice, gradient, paint } from '../paint'
import { holograms } from '../shows'
import { box, bulbs, fused, living, MIST, rod, tinted } from './craft'
import { backdrop, basic, circle, copies, put, put4 } from './kit'
import type { RingSet } from './kit'

export function dataCenter(): RingSet {
  const [far, near] = [new Group(), new Group()]
  const roll = dice(33)
  const clock = { value: 0 }
  backdrop(far, (c) => gradient(c, ['#030a16', '#072040', '#0a3460', '#135a90', '#08243f']))

  // Racks, unit by unit: drives, vents, handles and a glass door that is left open.
  const front = paint(256, 512, (c) => {
    c.fillStyle = '#0c1a2c'
    c.fillRect(0, 0, 256, 512)
    for (let y = 6; y < 506;) {
      const h = [14, 14, 22, 30][Math.floor(roll(0, 4))]!
      const g = c.createLinearGradient(0, y, 0, y + h)
      g.addColorStop(0, '#35567a')
      g.addColorStop(0.2, '#1e3652')
      g.addColorStop(1, '#101f34')
      c.fillStyle = g
      c.fillRect(16, y, 224, h - 2)
      const kind = roll()
      c.fillStyle = '#081222'
      if (kind < 0.45) for (let x = 60; x < 200; x += 14) c.fillRect(x, y + 3, 11, h - 8)
      else if (kind < 0.8) for (let x = 60; x < 220; x += 5) for (let k = 3; k < h - 4; k += 5) c.fillRect(x, y + k, 3, 3)
      else { c.fillStyle = '#0b3a5a'; c.fillRect(70, y + 3, 90, h - 8); c.fillStyle = '#5ae0ff'; for (let k = 0; k < 7; k++) c.fillRect(74 + k * 12, y + h - 7 - roll(1, h - 12), 8, 2) }
      c.fillStyle = '#6f8fb0'
      c.fillRect(22, y + 3, 4, h - 8)
      c.fillRect(230, y + 3, 4, h - 8)
      y += h
    }
    c.fillStyle = '#48688c'
    c.fillRect(0, 0, 10, 512)
    c.fillRect(246, 0, 10, 512)
  })
  const racks: BufferGeometry[] = []
  const lights: Matrix4[] = []
  const doors: BufferGeometry[] = []
  const COUNT = 11
  for (const side of [-1, 1]) for (let i = 0; i < COUNT; i++) {
    const [x, z] = [side * (6.3 + i * 0.1), -9.4 - i * 3.7]
    racks.push(new PlaneGeometry(3.2, 9).rotateY(-side * Math.PI / 2).translate(x, 3.1, z))
    doors.push(box(0.2, 9.3, 0.16, x - side * 0.06, 3.1, z + 1.72), box(0.34, 0.2, 3.5, x - side * 0.1, 7.7, z))
    for (let y = -1.2; y < 7.3; y += 0.27) for (const k of [-1.28, -1.16, -1.04, 1.12, 1.26]) if (roll() < 0.42) lights.push(put4(x - side * 0.03, y, z + k, 0.03, 0.055, 0.075))
  }
  put(far, fused(racks), basic('#ffffff', 1.35, { map: front }))
  put(far, fused(doors), cel({ color: '#5a80a8', shine: 0, rim: 0 }))
  const leds = copies(far, new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), lights)
  const LED = ['#53ffb0', '#53ffb0', '#4fc3ff', '#4fc3ff', '#ffb84d', '#0c2238'].map((c) => new Color(c).multiplyScalar(2.2))
  lights.forEach((_, i) => leds.setColorAt(i, LED[Math.floor(roll(0, LED.length))]!))

  // Arches of light down the aisle, one behind the other. They give away how deep it goes.
  const arch = fused([box(0.09, 10, 0.1, -5.9, 3), box(0.09, 10, 0.1, 5.9, 3), box(11.9, 0.09, 0.1, 0, 8)])
  const arches = Array.from({ length: 6 }, (_, i) => put(far, arch.clone(), basic('#63d6ff', 1.6), 0, 0, -11 - i * 7))
  arch.dispose()
  const steel = cel({ vertexColors: true, shine: 0, rim: 0 })
  const trays = [-3.4, 3.4].flatMap((x) => [tinted(box(1.5, 0.06, 46, x, 6.9, -30), '#33587e'), tinted(box(0.06, 0.3, 46, x - 0.75, 7, -30), '#4a78a8'), tinted(box(0.06, 0.3, 46, x + 0.75, 7, -30), '#4a78a8')])
  put(far, fused([...trays, ...Array.from({ length: 14 }, (_, i) => tinted(box(12, 0.14, 0.14, 0, 8.3, -9 - i * 3.4), '#22405f'))]), steel)
  // Cables: whole bundles overhead, and the ones somebody will tidy up later.
  const cables = ['#ff9b3d', '#38d6ff', '#7dffb4', '#b48cff'].flatMap((color, k) => [0, 1, 2].map((i) => {
    const side = i % 2 ? 1 : -1
    const [x, z] = [side * (2.9 + k * 0.28), -9.6 - i * 4.4 - k * 0.5]
    const drop = roll(0.5, 1.7)
    return tinted(new TubeGeometry(new CatmullRomCurve3([new Vector3(x, 7, z + 2), new Vector3(x + side * 0.4, 7 - drop, z + 0.6), new Vector3(x + side * 1.3, 6.3 - drop, z), new Vector3(x + side * 2.9, 5.4, z - 0.4)]), 26, 0.045, 6), color)
  }))
  put(far, fused(cables), steel)

  // The core at the end of the aisle: light in a glass tube, held by rings that turn.
  const glass = living(5.6, 24, '#c8f6ff', '#1a8ce0', `vec2 p=vec2((v.x-.5)*2.,v.y); float w=sqrt(max(0.,1.-p.x*p.x)); float a1=asin(clamp(p.x,-1.,1.))*1.6;
    float f=fb(vec2(a1*1.5,p.y*7.-t*.9))*.7+fb(vec2(a1*3.-t*.3,p.y*16.-t*2.6))*.5; float helix=smoothstep(.09,0.,abs(p.x-sin(p.y*26.-t*2.2)*.62))+smoothstep(.09,0.,abs(p.x+sin(p.y*26.-t*2.2)*.62));
    c=mix(deep,tint,smoothstep(.35,.95,f))+vec3(.7,1.,1.)*helix*.9; a=(.3+f*.9)*w+smoothstep(.9,1.,abs(p.x))*step(abs(p.x),1.)*.7;`, clock, { bright: 0.62 })
  glass.position.set(0, 6, -50)
  far.add(glass)
  put(far, new PlaneGeometry(26, 30), basic('#3aa8ff', 0.13, { transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false, map: paint(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, 64, 64) }) }), 0, 6, -49)
  const rings = [0, 1, 2, 3].map((i) => {
    const r = 3.7 + (i % 2) * 0.7
    const parts = [new TorusGeometry(r, 0.13, 10, 64).rotateX(Math.PI / 2), ...Array.from({ length: 8 }, (_, k) => box(0.5, 0.5, 0.9, Math.cos(k * 0.785) * r, 0, Math.sin(k * 0.785) * r))]
    return put(far, fused(parts), basic(i % 2 ? '#7dffcf' : '#9fe0ff', 1.5), 0, 1 + i * 3.4, -48)
  })
  put(far, fused([tinted(rod(3.6, 0.9, 0, -3.4, -50, 32, 3), '#2a4c70'), tinted(rod(3, 1.2, 0, 15, -50, 32, 3.8), '#2a4c70'), ...[-1, 1].flatMap((s) => [tinted(rod(0.4, 18, s * 6.6, 6, -47, 14), '#35608c'), tinted(rod(0.22, 18, s * 7.6, 6, -46, 12), '#26486c')])]), steel)

  // Screens over the racks, with more lines than anybody will ever read.
  const code = paint(256, 512, (c) => {
    c.fillStyle = '#02101f'
    c.fillRect(0, 0, 256, 512)
    for (let y = 8; y < 512; y += 16) {
      let x = 12 + Math.floor(roll(0, 4)) * 14
      c.fillStyle = '#24618a'
      c.fillRect(2, y, 6, 7)
      while (x < 230) { const w = roll(10, 52); if (roll() < 0.24) break; c.fillStyle = ['#63e0ff', '#7dffb4', '#ffc06a', '#9fb8ff', '#5f86a8'][Math.floor(roll(0, 5))]!; c.fillRect(x, y, w, 7); x += w + 7 }
    }
  })
  code.wrapT = RepeatWrapping
  const screens = ([[-4.3, 4.6, -18, 0.5], [4.5, 5.2, -21, -0.5], [-4.4, 3.5, -30, 0.5], [4.4, 3.2, -33, -0.5]] as const).map(([x, y, z, turn]) => {
    const s = put(far, new PlaneGeometry(2.1, 2.9), basic('#ffffff', 1.1, { map: code, transparent: true, opacity: 0.86 }), x, y, z)
    s.rotation.y = turn
    return s
  })
  // Cold air comes up through the floor.
  const air = [[-3, -12], [3.2, -16], [0, -24]].map(([x, z], i) => { const s = living(9, 3.4, '#9fe6ff', '#1f6ab0', MIST, clock, { bright: 0.34 }); s.position.set(x!, 0.4 + i * 0.1, z!); far.add(s); return s })
  // Packets in a hurry, above the trays.
  const packets = copies(far, new BoxGeometry(0.08, 0.08, 0.7), basic('#8ff0ff', 3), Array.from({ length: 30 }, () => new Matrix4()))
  const runs = Array.from({ length: 30 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (3.4 + roll(-0.6, 0.6)), y: 7.1 + roll(0, 0.3), at: roll(), v: roll(8, 20) * (i % 3 ? 1 : -1) }))
  const lamps_ = bulbs(Array.from({ length: 12 }, (_, i) => [(i % 2 ? 1 : -1) * 5.75, 7.9, -11 - Math.floor(i / 2) * 7, 1.5]), '#6fdcff', 0.9)
  far.add(lamps_)

  // The scanner: a sheet of light that walks through the fighters.
  const scan = put(near, new PlaneGeometry(0.03, 4.6), basic('#5af0ff', 1.6, { transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false }), 0, 2.3, -1.2)
  const wash = put(near, new PlaneGeometry(0.05, 7.4), basic('#5af0ff', 1.8, { transparent: true, blending: AdditiveBlending, depthWrite: false }), 0, 0.008, -1)
  wash.rotation.x = -Math.PI / 2
  // Posts with warning lamps at the back corners of the floor.
  const post = cel({ color: '#3a6088', shine: 0.6 })
  for (const x of [-6.1, 6.1]) put(near, fused([new CylinderGeometry(0.1, 0.14, 1.1, 14).translate(0, 0.55, 0), new CylinderGeometry(0.16, 0.16, 0.06, 14).translate(0, 1.12, 0)]), post, x, 0, -4.2)
  const sirens = [-6.1, 6.1].map((x) => put(near, new CylinderGeometry(0.1, 0.12, 0.2, 14), basic('#53ffb0', 2), x, 1.26, -4.2))
  let alarm = 0
  const RED = new Color('#ff2a2a').multiplyScalar(2)
  const CALM = new Color('#53ffb0').multiplyScalar(2)
  const back = new DirectionalLight('#7fd0ff', 1.5)
  back.position.set(0, 3, -4)
  far.add(new HemisphereLight('#f2f4ff', '#3a5a88', 1.9), back)
  const m = new Matrix4()
  return {
    far, near, fog: new Fog('#0c3a66', 22, 90), edge: '#4fc3ff',
    // Dark aisles, one bright core at the end, and a scanner that never stops.
    light: {
      key: { color: '#eef6ff', power: 128, at: [2.2, 7.6, 5.6], wide: 0.8, soft: 0.55 }, sky: '#3d86d8', ground: '#0a2f58', ambient: 0.3,
      pool: { color: '#3fb4ff', power: 0.1, at: [0.5, 0.55], wide: 0.26, tall: 0.55, dark: 0.55, lamp: 150 }, edges: ['#18e0ff', '#5a5cff'], mist: 0.45,
      lamps: [{ color: '#37e0ff', power: 1.4, at: [0, 1, 1.2] }, { color: '#ff2a2a', power: 0, at: [0, 3.4, 3] }],
      beams: 0, rays: 0.35, grade: { low: '#02143a', high: '#d8f6ff' },
    },
    show: holograms(), fans: 'ducks',
    floor: {
      mirror: 0.5,
      map: paint(1024, 512, (c) => {
        c.fillStyle = '#0d1c30'
        c.fillRect(0, 0, 1024, 512)
        for (let x = 0; x < 1024; x += 64) for (let y = 0; y < 512; y += 64) {
          const v = roll(0, 12)
          c.fillStyle = `rgb(${12 + v} ${26 + v * 1.3} ${44 + v * 1.8})`
          c.fillRect(x + 3, y + 3, 58, 58)
          // Every third tile lets the cold air through.
          if (roll() < 0.3) { c.fillStyle = '#050c18'; for (let k = 10; k < 56; k += 8) for (let q = 10; q < 56; q += 8) { c.beginPath(); c.arc(x + k, y + q, 2.2, 0, 7); c.fill() } }
          c.fillStyle = '#5a88b0'
          for (const [q, r] of [[8, 8], [56, 8], [8, 56], [56, 56]] as const) c.fillRect(x + q - 1, y + r - 1, 2, 2)
        }
        c.strokeStyle = '#2f7fb8'
        c.lineWidth = 2
        c.beginPath()
        for (let x = 0; x <= 1024; x += 64) { c.moveTo(x, 0); c.lineTo(x, 512) }
        for (let y = 0; y <= 512; y += 64) { c.moveTo(0, y); c.lineTo(1024, y) }
        c.stroke()
        circle(c, 'rgb(125 220 255/.75)')
      }),
    },
    weather: { kind: 'bit', color: '#7dd8ff', n: 120, size: 0.05, fall: -0.45, drift: 0.05, lit: true },
    tick(time, dt, { lamps }) {
      clock.value = time
      alarm = Math.max(0, alarm - dt * 1.3)
      const x = Math.sin(time * 0.55) * 5.6
      scan.position.x = wash.position.x = lamps[0]!.position.x = x
      const beat = 0.5 + 0.5 * Math.sin(time * 15)
      lamps[1]!.intensity = alarm > 0 ? 46 * alarm * beat : 0
      sirens.forEach((s) => s.material && (s.material as MeshBasicMaterial).color.copy(CALM).lerp(RED, Math.min(1, alarm * 2)))
      rings.forEach((r, i) => { r.position.y = 1 + ((i * 3.4 + time * 1.6) % 13.6); r.rotation.y = time * (i % 2 ? 0.5 : -0.4) })
      // A pulse runs down the aisle. During an incident it is red.
      arches.forEach((a, i) => (a.material as MeshBasicMaterial).color.set('#63d6ff').multiplyScalar(0.55 + 1.9 * Math.max(0, Math.sin(time * 2.4 - i * 0.9)) ** 6).lerp(RED, Math.min(0.9, alarm)))
      screens.forEach((s, i) => { s.position.y += Math.sin(time * 0.8 + i * 2) * 0.0015 })
      code.offset.y = -(time * 0.04) % 1
      air.forEach((s, i) => { s.position.y = 0.4 + Math.sin(time * 0.5 + i) * 0.15 })
      runs.forEach((r, i) => packets.setMatrixAt(i, m.makeTranslation(r.x, r.y, -52 + ((((r.at * 44 + time * r.v) % 44) + 44) % 44))))
      packets.instanceMatrix.needsUpdate = true
      // Every blow is somebody's incident. The lights go red, and then recover one by one.
      for (let k = 0; k < (alarm > 0.5 ? 90 : 26); k++) leds.setColorAt(Math.floor(Math.random() * lights.length), alarm > 0.5 ? RED : LED[Math.floor(Math.random() * LED.length)]!)
      leds.instanceColor!.needsUpdate = true
    },
    react(power) { alarm = Math.max(alarm, power * 1.3) },
  }
}
