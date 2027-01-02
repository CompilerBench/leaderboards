import { AdditiveBlending, BoxGeometry, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, Matrix4, PlaneGeometry, RepeatWrapping, SphereGeometry, TubeGeometry, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import { cel } from '../cel'
import { dice, gradient, paint } from '../paint'
import { billboard } from '../shows'
import { box, bulbs, CLOUDS, fused, living, MIST, rod, tinted } from './craft'
import { backdrop, basic, circle, put, sheet } from './kit'
import type { RingSet } from './kit'

/** A tower whose windows are all the same size, however big it is. */
function tower(w: number, h: number, d: number, x: number, z: number, roll: ReturnType<typeof dice>) {
  const block = (bw: number, bh: number, y: number) => {
    const g = new BoxGeometry(bw, bh, d * (bw / w))
    const uv = g.attributes.uv!
    const [ox, oy] = [Math.floor(roll(0, 8)) / 8, Math.floor(roll(0, 16)) / 16]
    for (let i = 0; i < uv.count; i++) {
      const roof = i >= 8 && i < 16
      uv.setXY(i, roof ? 0.001 : ox + (uv.getX(i) * Math.max(1, Math.round(bw * 2.2))) / 8, roof ? 0.001 : oy + (uv.getY(i) * Math.max(1, Math.round(bh * 2))) / 16)
    }
    return g.translate(x, y + bh / 2, z)
  }
  const parts: BufferGeometry[] = [block(w, h, -6)]
  // Few houses in a city are just a box: most step back, and have something on top.
  const kind = roll()
  if (kind < 0.45) parts.push(block(w * 0.68, h * 0.18, h - 6))
  if (kind < 0.2) parts.push(block(w * 0.4, h * 0.14, h * 1.18 - 6))
  const top = h * (kind < 0.2 ? 1.32 : kind < 0.45 ? 1.18 : 1) - 6
  const plain = (g: BufferGeometry) => { const uv = g.attributes.uv!; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.001, 0.001); return g }
  if (kind > 0.3 && kind < 0.75) parts.push(plain(rod(w * 0.018, h * 0.22, x + w * roll(-0.2, 0.2), top + h * 0.11, z, 5)))
  if (kind > 0.6) parts.push(plain(box(w * 0.3, 0.5, d * 0.4, x + w * 0.2, top + 0.25, z)), plain(box(w * 0.16, 0.8, d * 0.3, x - w * 0.24, top + 0.4, z)))
  return { g: fused(parts), top }
}

export function rooftop(): RingSet {
  const [far, near] = [new Group(), new Group()]
  const roll = dice(7)
  const clock = { value: 0 }
  backdrop(far, (c) => {
    gradient(c, ['#070618', '#15103e', '#3a2180', '#9a3f9e', '#ff8a82'])
    c.fillStyle = '#fff'
    for (let i = 0; i < 260; i++) { c.globalAlpha = roll(0.2, 1); const s = roll(0.4, 1.7); c.fillRect(roll(0, 1024), roll(0, 200), s, s) }
    c.globalAlpha = 1
  })
  put(far, new CircleGeometry(3.4, 56), basic('#ffffff', 1.35, { fog: false, map: paint(256, 256, (c) => {
    c.fillStyle = '#ffeccf'
    c.fillRect(0, 0, 256, 256)
    // Seas and craters.
    for (let i = 0; i < 26; i++) {
      c.fillStyle = `rgb(206 160 150/${roll(0.1, 0.34)})`
      c.beginPath()
      c.ellipse(roll(20, 236), roll(20, 236), roll(6, 44), roll(6, 34), roll(0, 3), 0, 7)
      c.fill()
    }
  }) }), 15, 19, -66)
  put(far, new CircleGeometry(8, 48), basic('#ffb9a0', 0.14, { fog: false, transparent: true, blending: AdditiveBlending }), 15, 19, -65)
  const clouds = living(96, 15, '#ff9fc0', '#6a2f8e', CLOUDS, clock, { bright: 0.5 })
  clouds.position.set(0, 13, -64)
  far.add(clouds)

  // Three rows of towers. The nearer, the darker. Every floor has its own people who still work.
  const red: [number, number, number, number][] = []
  for (const [z, wall, glass, n, low, high] of [[-54, '#5a3fa0', 1.05, 30, 9, 21], [-39, '#2c1f62', 1.35, 22, 7, 15], [-27, '#150f36', 1.5, 15, 5, 9.4]] as const) {
    const map = paint(256, 512, (c) => {
      c.fillStyle = wall
      c.fillRect(0, 0, 256, 512)
      for (let y = 0; y < 16; y++) {
        const late = roll() < 0.3
        for (let x = 0; x < 8; x++) {
          const v = roll()
          const on = v < (late ? 0.62 : 0.2)
          const g = c.createLinearGradient(0, y * 32 + 6, 0, y * 32 + 27)
          const hue = on ? (['#ffdc9a', '#ffc46a', '#ffe9c4', '#9fdcff', '#ff9ad2'] as const)[Math.floor(roll(0, 4.6))]! : '#0c0824'
          g.addColorStop(0, hue)
          g.addColorStop(1, on ? '#a05a50' : '#1c1444')
          c.fillStyle = g
          c.fillRect(x * 32 + 5, y * 32 + 6, 22, 21)
          // A frame across, and somebody's blinds.
          c.fillStyle = wall
          c.fillRect(x * 32 + 15, y * 32 + 6, 2, 21)
          if (on && roll() < 0.3) c.fillRect(x * 32 + 5, y * 32 + 6, 22, roll(3, 12))
        }
        c.fillStyle = 'rgb(255 255 255/.05)'
        c.fillRect(0, y * 32, 256, 2)
      }
      c.fillStyle = wall
      c.fillRect(0, 510, 2, 2)
    })
    map.wrapS = map.wrapT = RepeatWrapping
    const all = Array.from({ length: n }, (_, i) => {
      const x = (i / (n - 1) - 0.5) * -z * 1.62 + roll(-0.8, 0.8)
      // The middle stays low, so there is a view.
      const h = roll(low, high) * (0.62 + Math.min(1, Math.abs(x) / (-z * 0.42)) * 0.62)
      const t = tower(roll(1.7, 3.3) * (-z / 36), h, 2.4, x, z + roll(-3, 3), roll)
      if (roll() < 0.55) red.push([x, t.top + (roll() < 0.5 ? h * 0.2 : 0.3), z + 2, 0.5 * (-z / 30)])
      return t.g
    })
    // The streets light the houses from below.
    put(far, tinted(fused(all), (p, _, c) => c.setScalar(0.72).lerp(new Color('#ff8ac0'), Math.max(0, 0.42 - (p.y + 6) * 0.055))), basic('#ffffff', glass, { map, vertexColors: true }))
    const haze = living(-z * 2.4, 9, '#ff7ab8', '#7a3ad0', MIST, clock, { bright: 0.2 })
    haze.position.set(0, 0.5, z + 5)
    far.add(haze)
  }
  const beacons = bulbs(red, '#ff3b4e', 2.2)
  ;(beacons.material).uniforms.blink!.value = 1
  far.add(beacons)
  const searchlights = [-15, 7].map((x) => {
    const s = sheet(5, 46, '#b9a8ff', 0.34)
    s.geometry.rotateZ(Math.PI).translate(0, 23, 0)
    s.position.set(x, -4, -44)
    far.add(s)
    return s
  })

  // Traffic in the air: white lamps come, red ones go.
  const LANES = [[4.6, -33, 1, '#fff0d8'], [5.3, -35, -1, '#ff4a5e'], [8.4, -47, 1, '#bfe6ff'], [1.9, -24.5, -1, '#ff6a50']] as const
  const cars = LANES.map(([y, z, way, color], i) => {
    const mesh = new InstancedMesh(new BoxGeometry(0.34, 0.07, 0.1), basic(color, 2.6, { fog: false }), 18)
    mesh.frustumCulled = false
    far.add(mesh)
    return { mesh, y, z, way, wide: -z * 0.95, speed: 1.6 + i * 0.5, spots: Array.from({ length: 18 }, () => roll()) }
  })

  // The last train crosses the city on stilts, and then again.
  const rail = cel({ color: '#241a4c', shine: 0, rim: 0 })
  put(far, fused([box(60, 0.3, 0.9), ...Array.from({ length: 9 }, (_, i) => box(0.34, 9, 0.5, (i - 4) * 6.2, -4.6))]), rail, 0, 2.5, -22)
  const train = put(far, fused(Array.from({ length: 4 }, (_, i) => box(4.5, 1.05, 0.9, i * 4.7))), basic('#ffffff', 1.05, { fog: false, map: paint(256, 64, (c) => {
    c.fillStyle = '#3c2f78'
    c.fillRect(0, 0, 256, 64)
    c.fillStyle = '#ff5cb0'
    c.fillRect(0, 50, 256, 4)
    for (let x = 8; x < 248; x += 30) {
      c.fillStyle = '#ffe9b8'
      c.fillRect(x, 14, 24, 24)
      // Heads, seen from outside.
      c.fillStyle = '#6a3a6a'
      for (let k = 0; k < 3; k++) if (roll() < 0.6) { c.beginPath(); c.arc(x + 5 + k * 7, 34, 4, 0, 7); c.fill() }
    }
  }) }), 0, 3.2, -22)

  // Neon for people who read code.
  const sign = (text: string, x: number, y: number, z: number, color: string, size: number, tall = false) => {
    const chars = tall ? [...text] : [text]
    const map = paint(256, 256 * (tall ? chars.length * 0.62 : 1), (c) => {
      c.font = '700 150px "Chakra Petch", monospace'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.lineJoin = 'round'
      c.shadowColor = '#fff'
      c.shadowBlur = 22
      c.strokeStyle = '#fff'
      c.lineWidth = 7
      chars.forEach((s, k) => { for (let i = 0; i < 2; i++) c.strokeText(s, 128, tall ? 84 + k * 158 : 132) })
      if (!tall) return
      c.lineWidth = 9
      c.strokeRect(24, 10, 208, c.canvas.height - 20)
    })
    return put(far, new PlaneGeometry(size, size * (tall ? chars.length * 0.62 : 1)), basic(color, 2.4, { map, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false }), x, y, z)
  }
  const glyphs = [sign('{ }', 3.6, 4.9, -12.4, '#ff5cb0', 2.1), sign(';', 6.1, 3.1, -12.4, '#5ce1ff', 1.8), sign('=>', 8.6, 5.2, -20, '#ffd257', 2.4), sign('!=0', 11.4, 3.4, -23, '#ff5c7a', 2.2, true), sign('&&', -9.6, 5.9, -21, '#7dffd0', 2.2), sign('λ::', -2.6, 4.2, -24, '#b58cff', 1.9, true)]
  let dark = 0

  // The next roof over. People have lived up here for a while.
  const steel = cel({ vertexColors: true, shine: 0, rim: 0 })
  const plank = (p: Vector3, _: Vector3, c: Color) => c.set('#6b4a70').multiplyScalar(0.62 + 0.5 * ((Math.floor(Math.atan2(p.z, p.x) * 6.4) * 7.3) % 1 + 1) % 1 * 0.6 + (Math.abs(p.y % 0.62) < 0.05 ? -0.3 : 0))
  const tank = [
    tinted(new CylinderGeometry(1, 1.06, 2, 40, 12), plank),
    ...[0, 1, 2].map((i) => tinted(new ConeGeometry(1.3 - i * 0.36, 0.62, 28, 1, true).translate(0, 1.24 + i * 0.25, 0), i % 2 ? '#4a3468' : '#3c2a58')),
    ...[-0.72, 0.1, 0.8].map((y) => tinted(rod(1.07, 0.06, 0, y, 0, 40), '#241a3a')),
    ...[[-0.7, 0.7], [0.7, 0.7], [-0.7, -0.7], [0.7, -0.7]].map(([x, z]) => tinted(box(0.13, 3.2, 0.13, x, -2.5, z), '#2c2146')),
    ...[-1, 1].map((s) => tinted(new BoxGeometry(0.07, 2.2, 0.07).rotateZ(s * 0.72).translate(0, -2.1, 0.72), '#2c2146')),
    ...Array.from({ length: 12 }, (_, i) => tinted(box(0.34, 0.035, 0.05, 1.02, -3.4 + i * 0.4, 0.3), '#8a78b8')),
  ]
  put(far, fused(tank), steel, -7.6, 3.5, -13)
  const fans = [[5, 0.9, -11.6], [7.6, 1.35, -12.4]].map(([x, y, z]) => {
    put(far, fused([tinted(box(1.6, 1.5, 1.2), '#5a4a86'), ...Array.from({ length: 7 }, (_, i) => tinted(box(1.5, 0.04, 0.06, 0, -0.6 + i * 0.07, 0.62), '#2b2150')), tinted(rod(0.05, 2.4, 0.6, -1.3, 0.4), '#3a2d66')]), steel, x, y, z)
    put(far, new CircleGeometry(0.52, 28), basic('#0c0820', 1), x, y! + 0.16, z! + 0.606)
    const fan = put(far, fused(Array.from({ length: 5 }, (_, i) => new PlaneGeometry(0.17, 0.44).translate(0, 0.25, 0).rotateZ((i / 5) * Math.PI * 2))), basic('#a99ae0', 0.9, { side: 2 }), x, y! + 0.16, z! + 0.63)
    return fan
  })
  put(far, fused([tinted(rod(0.05, 6, 0, 0, 0, 6), '#2c2146'), ...[0.6, 1.1, 1.5, 1.8].map((y, i) => tinted(box(1.5 - i * 0.3, 0.05, 0.05, 0, y + 0.9), '#2c2146')), tinted(new SphereGeometry(0.62, 20, 8, 0, Math.PI * 2, 0, 1.1).rotateX(1.15).translate(0.5, 0.3, 0.2), '#8e7fc4')]), steel, 9.4, 2.6, -13)
  // Somebody put up lights for tonight.
  const lights: [number, number, number, number][] = []
  const wires = ([[-9, 6.7, -2.4, 5.9, 1.1], [-2.4, 5.9, 4.4, 6.1, 1.2], [4.4, 6.1, 10, 7, 1]] as const).map(([x1, y1, x2, y2, sag]) => {
    const at = (t: number) => new Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - sag * 4 * t * (1 - t), -11.4)
    for (let i = 1; i < 11; i++) { const p = at(i / 11); lights.push([p.x, p.y - 0.12, p.z, 0.62]) }
    return new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => at(i / 8))), 24, 0.018, 4)
  })
  put(far, fused(wires), basic('#150e2c'))
  const party = bulbs(lights, '#ffc98a', 1.5)
  far.add(party)
  const steam = [-5.6, 6.4].map((x) => {
    const s = living(3, 4.4, '#d8b8ff', '#7a4ab8', 'vec2 p=vec2((v.x-.5)*2.,v.y); float f=fb(vec2(p.x*1.6,p.y*2.-t*.5)); a=smoothstep(.35,.8,f)*(1.-v.y)*smoothstep(0.,.15,v.y)*smoothstep(.2+p.y*.8,0.,abs(p.x)); c=mix(deep,tint,f);', clock, { bright: 0.5 })
    s.position.set(x, 3.2, -11.8)
    far.add(s)
    return s
  })
  const glow = new DirectionalLight('#ff8ac8', 1.3)
  glow.position.set(3, 1.5, -2)
  const moon = new DirectionalLight('#8fb4ff', 1)
  moon.position.set(-4, 6, 5)
  far.add(new HemisphereLight('#8f7bff', '#ff8fb0', 1.3), glow, moon)
  const m = new Matrix4()
  return {
    far, near, fog: new Fog('#7a3f9e', 26, 112), edge: '#a970ff',
    // Night. The city glows behind them, pink neon on the left and blue on the right.
    light: {
      key: { color: '#ffeee2', power: 104, at: [-3, 6.6, 6.6], wide: 0.84, soft: 0.6 }, sky: '#7a74ff', ground: '#7a2a86', ambient: 0.34,
      pool: { color: '#ff7fb4', power: 0.1, at: [0.5, 0.5], wide: 0.3, tall: 0.46, dark: 0.46, lamp: 120 }, edges: ['#ff2f9a', '#25b8ff'], mist: 0.5,
      lamps: [{ color: '#ff2f9a', power: 3, at: [-5.6, 1.7, -0.6] }, { color: '#22b4ff', power: 3, at: [5.6, 1.7, -0.6] }],
      beams: 0.1, rays: 0.5, grade: { low: '#1c0a4a', high: '#ffd9c8' },
    },
    show: billboard(), fans: 'people',
    floor: {
      mirror: 0.42,
      map: paint(1024, 512, (c) => {
        c.fillStyle = '#1c1538'
        c.fillRect(0, 0, 1024, 512)
        for (let x = 0; x < 1024; x += 64) for (let y = 0; y < 512; y += 64) {
          const v = roll(0, 16)
          c.fillStyle = `rgb(${30 + v} ${24 + v * 0.6} ${68 + v * 1.5})`
          c.fillRect(x + 1.5, y + 1.5, 61, 61)
          // Wear: a lighter edge, stains and a few cracks.
          c.fillStyle = 'rgb(190 170 255/.07)'
          c.fillRect(x + 1.5, y + 1.5, 61, 2)
          for (let k = 0; k < 3; k++) { c.fillStyle = `rgb(8 4 24/${roll(0.06, 0.2)})`; c.beginPath(); c.ellipse(x + roll(8, 56), y + roll(8, 56), roll(3, 20), roll(2, 12), roll(0, 3), 0, 7); c.fill() }
        }
        circle(c, 'rgb(190 150 255/.5)')
      }),
    },
    weather: { kind: 'ember', color: '#ffb98a', n: 110, size: 0.05, fall: -0.18, drift: 0.2, lit: true },
    tick(time, dt, { lamps }) {
      clock.value = time
      dark = Math.max(0, dark - dt * 1.6)
      const on = (i: number) => Math.sin(time * (i + 2) * 1.3) + Math.sin(time * 11 + i * 5) > -1.75 && !(dark > 0.15 && Math.sin(time * 18 + i * 2) > 0.1)
      glyphs.forEach((s, i) => { s.visible = on(i) })
      party.material.uniforms.tint!.value.set('#ffc98a').multiplyScalar(dark > 0.3 ? 0.35 : 1.5)
      beacons.material.uniforms.t!.value = time
      lamps.forEach((l, i) => { l.intensity = 3 * (on(i + 6) ? 1 : 0.15) })
      searchlights.forEach((s, i) => { s.rotation.z = Math.sin(time * 0.31 + i * 2.4) * 0.5 })
      fans.forEach((f, i) => { f.rotation.z = -time * (7 + i * 2) })
      steam.forEach((s, i) => { s.position.x = [-5.6, 6.4][i]! + Math.sin(time * 0.3 + i) * 0.2 })
      train.position.x = ((time * 9) % 150) - 60
      for (const { mesh, y, z, way, wide, speed, spots } of cars) {
        spots.forEach((s, i) => mesh.setMatrixAt(i, m.makeTranslation((((s + (time * speed) / wide / 2) % 1) - 0.5) * 2 * wide * way, y + Math.sin(s * 40) * 0.16, z)))
        mesh.instanceMatrix.needsUpdate = true
      }
    },
    // A big hit and half the block loses power.
    react(power) { dark = Math.max(dark, power) },
  }
}
