import { AdditiveBlending, CatmullRomCurve3, CircleGeometry, CylinderGeometry, DirectionalLight, Fog, Group, HemisphereLight, MeshBasicMaterial, SphereGeometry, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import { cel } from '../cel'
import { dice, gradient, paint } from '../paint'
import { banners } from '../shows'
import { boulder, box, bulbs, CLOUDS, cutout, foliage, fused, leafy, leaves, living, MIST, pagodaRoof, placed, rod, rough, tiles, tinted, wood } from './craft'
import type { Clump } from './craft'
import { backdrop, basic, circle, copies, put, sheet } from './kit'
import type { RingSet } from './kit'

export function dojo(): RingSet {
  const [far, near] = [new Group(), new Group()]
  const roll = dice(21)
  const clock = { value: 0 }
  backdrop(far, (c) => gradient(c, ['#3c1450', '#8e2a62', '#e65a50', '#ff9f5c', '#ffdca0']))
  put(far, new CircleGeometry(5.4, 64), basic('#ffe2a6', 1.9, { fog: false }), 0, 9.4, -68)
  for (const [r, much] of [[8, 0.2], [14, 0.16], [24, 0.1]] as const) put(far, new CircleGeometry(r, 56), basic('#ff9d4c', much, { fog: false, transparent: true, blending: AdditiveBlending, depthWrite: false }), 0, 9.4, -67)
  const clouds = living(100, 17, '#ffcf8a', '#d0405c', CLOUDS, clock, { bright: 0.55 })
  clouds.position.set(0, 14, -66)
  far.add(clouds)
  // Hills behind hills, with the evening mist lying between them.
  for (const [z, color, tall, seed] of [[-62, '#c96a78', 13, 1.3], [-53, '#a04468', 9, 4.1], [-44, '#74305e', 6.4, 7.7], [-36, '#4c1e4c', 4.4, 11.2]] as const) {
    const line: [number, number][] = [[-62, -10]]
    for (let x = -62; x <= 62; x += 0.5) {
      const peak = Math.max(0, 1 - Math.abs(x + 13) / 19) ** 1.35 * (z === -62 ? 1.25 : 0)
      // Single trees on the ridges of the nearer hills.
      const trees = z > -50 ? Math.abs(Math.sin(x * 5.1 + seed)) * 0.34 * rough(x, seed) * 2 : 0
      line.push([x, tall * (0.16 + 0.95 * rough(x * 0.075 + seed, seed, 5) * (z === -62 ? 0.6 : 1)) + peak * 12 + trees - 2])
    }
    line.push([62, -10])
    put(far, cutout(line), basic(color), 0, 0, z)
    const mist = living(-z * 2.3, 7, '#ffc890', '#ff7a58', MIST, clock, { bright: 0.5 })
    mist.position.set(Math.sin(seed) * 6, 1.2, z + 3)
    far.add(mist)
  }
  put(far, cutout([[-3.1, 0], [-1.8, 2], [-1, 3.1], [-0.3, 3.6], [0.4, 3.45], [1, 3], [2.1, 1.7], [3.3, 0], [2, 0.7], [1.2, 0.4], [0.5, 1.1], [-0.3, 0.5], [-1.2, 1.1], [-2, 0.5]]), basic('#ffe0c4', 1.05), -13, 15.2, -61.9)

  // The gate. Its top beam is bent like a bow, and a straw rope hangs across it.
  const lacquer = cel({ vertexColors: true, shine: 0, rim: 0 })
  const [RED, DARK] = ['#d0392f', '#34102a']
  const beam = (w: number, h: number, d: number, lift: number) => fused(Array.from({ length: 24 }, (_, i) => {
    const t = (i + 0.5) / 24 * 2 - 1
    return box(w / 24 + 0.01, h * (1 + Math.abs(t) ** 3 * 0.3), d, (t * w) / 2, Math.abs(t) ** 2.4 * lift)
  }))
  const gate: BufferGeometry[] = [
    ...[-3.5, 3.5].flatMap((x) => [tinted(rod(0.4, 8, x * 1.02, 2.4, 0, 24, 0.31), RED), tinted(rod(0.47, 0.9, x * 1.05, -1.2, 0, 24), DARK), tinted(rod(0.4, 0.14, x, 5.5, 0, 24), DARK), tinted(box(0.24, 0.5, 0.9, x * 1.13, 4.55), '#a82630')]),
    tinted(beam(9, 0.46, 0.44, 0.02), RED).translate(0, 4.55, 0), tinted(beam(10.6, 0.44, 0.72, 0.34), RED).translate(0, 5.8, 0), tinted(beam(11.4, 0.26, 1.05, 0.44), DARK).translate(0, 6.14, 0),
    tinted(box(0.9, 0.95, 0.2, 0, 5.2, 0.2), DARK), tinted(box(0.7, 0.75, 0.04, 0, 5.2, 0.32), '#ffcf6a'),
  ]
  put(far, fused(gate), lacquer, 0, 0, -17)
  const rope = new CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const t = i / 8; return new Vector3(-3.3 + t * 6.6, 4.3 - 2.6 * t * (1 - t), 0.35) }))
  put(far, wood(rope, (t, a) => (0.07 + 0.1 * Math.sin(Math.PI * t)) * (1 + 0.16 * Math.sin(a * 3 + t * 90)), 90, 9), cel({ color: '#e0b466', shine: 0, rim: 0 }), 0, 0, -17)
  const paperStrip = cutout([[0, 0], [0.16, 0], [0.16, -0.2], [0.28, -0.2], [0.28, -0.42], [0.4, -0.42], [0.4, -0.66], [0.2, -0.66], [0.2, -0.48], [0.08, -0.48], [0.08, -0.26], [0, -0.26]])
  const strips = copies(far, paperStrip, basic('#fff4e0', 1.1, { side: 2 }), [0.18, 0.38, 0.62, 0.82].map((t) => { const p = rope.getPoint(t); return placed(p.x - 0.1, p.y - 0.1, -16.6, 0, 1.15) }))

  // A pagoda on the left, a smaller hall on the right. Their roofs bend up at the corners.
  const roofing = cel({ map: tiles('#4a2044', 'rgb(20 4 24/.55)'), side: 2, shine: 0, rim: 0 })
  const windows: [number, number, number, number][] = []
  const pagoda = (x: number, z: number, floors: number, w: number, step: number) => {
    const walls: BufferGeometry[] = []
    const roofs: BufferGeometry[] = []
    for (let i = 0; i < floors; i++) {
      const s = w * (1 - i * 0.13)
      const y = i * step
      walls.push(tinted(box(s * 0.56, step * 0.72, s * 0.56, 0, y + step * 0.32), '#8f2230'), tinted(box(s * 0.62, 0.1, s * 0.62, 0, y + 0.1), '#e8a04a'))
      for (let k = -2; k <= 2; k++) walls.push(tinted(box(0.09, step * 0.72, 0.09, (k / 2) * s * 0.27, y + step * 0.32, s * 0.29), '#4a1226'))
      for (let k = -1; k <= 1; k += 2) { walls.push(tinted(box(s * 0.1, step * 0.3, 0.03, k * s * 0.135, y + step * 0.36, s * 0.285), '#ffd98a')); windows.push([x + k * s * 0.135, y + step * 0.36 - 1.4, z + s * 0.33, 1]) }
      roofs.push(pagodaRoof(s * 1.16, step * 0.34, s * 1.16, 0.1).translate(0, y + step * 0.72, 0))
    }
    const top = floors * step
    for (let k = 0; k < 6; k++) walls.push(tinted(rod(0.2 - k * 0.022, 0.07, 0, top + 0.35 + k * 0.2, 0, 14), '#ffc760'))
    walls.push(tinted(rod(0.035, 1.9, 0, top + 0.9, 0, 8), '#ffc760'))
    for (const [parts, m] of [[walls, lacquer], [roofs, roofing]] as const) put(far, fused(parts), m, x, -1.4, z).rotation.y = x < 0 ? 0.32 : -0.34
  }
  pagoda(-12.4, -25, 5, 6.4, 2)
  pagoda(12.6, -26, 2, 8.6, 2.6)
  far.add(bulbs(windows, '#ffb45c', 0.7))

  // Cherry trees in full bloom, older than the school.
  const bark = cel({ color: '#4a2636', shine: 0, rim: 0 })
  const clumps: Clump[] = []
  const limbs: BufferGeometry[] = []
  const branch = (points: [number, number, number][], r: number) => limbs.push(wood(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), (t, a) => r * (1 - t * 0.72) * (1 + 0.14 * Math.sin(a * 3 + t * 7) + 0.1 * Math.sin(a * 7 - t * 19)), 20, 10))
  for (const [x, z, s, way] of [[-7.4, -13.6, 1.05, 1], [7.7, -14, 1.1, -1], [-5.6, -20, 0.8, 1], [5.9, -20.5, 0.85, -1]] as const) {
    const at = (a: number, b: number, c: number): [number, number, number] => [x + a * s * way, b * s - 1.5, z + c * s]
    branch([at(-0.4, 0, 0), at(0.1, 1.5, 0), at(-0.3, 2.8, 0.2), at(0.5, 4.2, 0)], 0.42 * s)
    branch([at(-0.2, 2.4, 0.1), at(-1.3, 3.5, 0.3), at(-2.4, 4.2, 0.2)], 0.22 * s)
    branch([at(0.1, 3, 0.1), at(1.5, 3.9, 0.4), at(2.9, 4.1, 0.5)], 0.2 * s)
    branch([at(0.4, 3.9, 0), at(1.1, 5.1, -0.2), at(1.5, 6, 0)], 0.16 * s)
    for (const [a, b, c, r] of [[-2.4, 4.6, 0.2, 1.15], [-1.2, 5.2, 0.3, 1.3], [0.2, 5.7, 0, 1.45], [1.6, 6.1, 0, 1.2], [1.5, 4.9, 0.5, 1.2], [2.9, 4.5, 0.5, 1.15], [3.7, 3.9, 0.7, 0.8], [-3.2, 3.9, 0.3, 0.75], [0.6, 4.6, 0.9, 0.9]] as const) {
      const [cx, cy, cz] = at(a, b, c)
      clumps.push({ x: cx, y: cy, z: cz, r: r * s, flat: 0.62 })
    }
  }
  put(far, fused(limbs), bark)
  put(far, foliage(clumps, { n: 46, size: 0.44, top: '#ffd2de', deep: '#c23f78' }, roll), leafy(leaves('petal', roll), clock, 0.045))

  // Lanterns of stone along the way, lit for the evening.
  const stone = [
    tinted(box(0.7, 0.16, 0.7, 0, 0.08), '#8a6a7c'), tinted(rod(0.15, 1, 0, 0.66, 0, 12, 0.12), '#9a7a8a'), tinted(box(0.56, 0.12, 0.56, 0, 1.2), '#8a6a7c'),
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => tinted(box(0.08, 0.4, 0.08, x! * 0.18, 1.45, z! * 0.18), '#8a6a7c')), tinted(pagodaRoof(0.92, 0.34, 0.92, 0.12).translate(0, 1.64, 0), '#6a4a60'), tinted(box(0.3, 0.34, 0.3, 0, 1.45), '#ffe2a0'), tinted(new SphereGeometry(0.1, 12, 8).translate(0, 2.06, 0), '#8a6a7c'),
  ]
  const posts = [[-3.9, -12.6], [3.9, -12.6], [-2.6, -22], [2.6, -22], [-10.5, -17], [10.5, -17]] as const
  copies(far, fused(stone), lacquer, posts.map(([x, z]) => placed(x, -0.5, z, 0, 1.25)))
  const flames = bulbs(posts.map(([x, z]) => [x, 1.3, z + 0.3, 1.9]), '#ffae52', 1.1)
  far.add(flames)
  copies(far, boulder(roll), cel({ color: '#6a3f58', flatShading: true, shine: 0, rim: 0 }), Array.from({ length: 16 }, () => { const x = roll(4.6, 13) * (roll() < 0.5 ? -1 : 1); return placed(x, -0.7, roll(-20, -14), roll(0, 6), roll(0.3, 0.9), roll(0.25, 0.6)) }))
  const sun = new DirectionalLight('#ffb060', 1.5)
  sun.position.set(0, 4, -3)
  const front = new DirectionalLight('#ff9ac0', 0.9)
  front.position.set(-3, 5, 6)
  far.add(new HemisphereLight('#ffc08a', '#7a2a58', 1.15), sun, front)

  // Sunlight through the gate.
  const shafts = [-5.6, -2.6, 0.6, 3.6].map((x, i) => {
    const s = sheet(1.5 + (i % 2), 8, '#ffb768', 0.07)
    s.position.set(x, 2.4, -3.6 - i * 0.2)
    s.rotation.z = -0.62
    near.add(s)
    return s
  })
  let shake = 0
  // Lit from inside, so no lamp in the room changes it.
  const paper = new MeshBasicMaterial({ map: paint(256, 128, (c) => {
    gradient(c, ['#d8502a', '#ffb45e', '#fff0c0', '#ffc873', '#e06a34'])
    c.fillStyle = 'rgb(170 50 20/.42)'
    for (let y = 6; y < 128; y += 10) c.fillRect(0, y, 256, 1.6)
    // A brush stroke on every side.
    c.strokeStyle = 'rgb(120 20 20/.8)'
    c.lineCap = 'round'
    for (const x of [64, 192]) { c.lineWidth = 7; c.beginPath(); c.arc(x, 64, 22, 0.4, 5.6); c.stroke() }
  }) })
  const cap = cel({ color: '#3a1026', shine: 0.4 })
  const tassel = cel({ color: '#d0392f', shine: 0 })
  const lanterns = [-6.4, -4.9, 4.9, 6.4].map((x, i) => {
    const string = new Group()
    string.position.set(x, 5.4, -5.2)
    const y = -2.5 - (i % 2) * 0.35
    put(string, new CylinderGeometry(0.012, 0.012, 2.2, 6), cap, 0, -1.1)
    const shade = put(string, new SphereGeometry(0.36, 32, 24), paper, 0, y)
    shade.scale.y = 1.16
    shade.rotation.y = -Math.PI / 2
    put(string, fused([rod(0.17, 0.08, 0, y + 0.41, 0, 18), rod(0.17, 0.08, 0, y - 0.41, 0, 18)]), cap)
    put(string, fused([rod(0.022, 0.2, 0, y - 0.54, 0, 8), rod(0.03, 0.26, 0, y - 0.76, 0, 8, 0.05)]), tassel)
    near.add(string)
    return string
  })
  return {
    far, near, fog: new Fog('#e8705a', 32, 130), edge: '#ff8a4c',
    // The sun goes down right behind the gate. The hall is already dark.
    light: {
      key: { color: '#ffdcb4', power: 110, at: [-4.6, 5.4, 6.2], wide: 0.84, soft: 0.6 }, sky: '#c06a9a', ground: '#6a2048', ambient: 0.32,
      pool: { color: '#ffb04a', power: 0.34, at: [0.5, 0.56], wide: 0.26, tall: 0.5, dark: 0.5, lamp: 210 }, edges: ['#ff9a3c', '#a24dff'], mist: 0.8,
      lamps: [{ color: '#ff8a3c', power: 9, at: [-5, 2.9, -3.4] }, { color: '#ff8a3c', power: 9, at: [5, 2.9, -3.4] }],
      beams: 0, rays: 0.95, grade: { low: '#3a0a3c', high: '#ffe0a8' },
    },
    show: banners(), fans: 'cats',
    floor: {
      mirror: 0.24,
      map: paint(1024, 512, (c) => {
        for (let y = 0; y < 512; y += 32) {
          let x = -roll(0, 200)
          while (x < 1024) {
            const w = roll(180, 340)
            const v = roll(0, 26)
            c.fillStyle = `rgb(${104 + v} ${50 + v * 0.6} ${42 + v * 0.5})`
            c.fillRect(x, y, w - 2, 30)
            // Grain that runs around a knot here and there.
            c.strokeStyle = 'rgb(40 12 20/.2)'
            c.lineWidth = 1
            const knot = roll() < 0.35 ? x + roll(30, w - 30) : -999
            for (let k = 0; k < 6; k++) {
              c.beginPath()
              for (let q = x; q < x + w - 2; q += 8) { const bend = Math.exp(-(((q - knot) / 18) ** 2)) * (k - 2.5) * 3; c.lineTo(q, y + 3 + k * 4.8 + bend + Math.sin(q * 0.03 + k) * 0.8) }
              c.stroke()
            }
            c.fillStyle = 'rgb(255 200 150/.07)'
            c.fillRect(x, y, w - 2, 2)
            x += w
          }
        }
        circle(c, 'rgb(255 190 120/.42)')
      }),
    },
    weather: { kind: 'petal', color: '#ffc0d4', n: 150, size: 0.11, fall: 0.42, drift: 0.7, lit: false },
    tick(time, dt, { lamps }) {
      clock.value = time + shake * 2
      shake = Math.max(0, shake - dt * 0.6)
      lanterns.forEach((l, i) => { l.rotation.z = Math.sin(time * 1.1 + i * 1.9) * 0.07 + Math.sin(time * 7 + i) * 0.42 * shake ** 2 })
      lamps.forEach((l, i) => { l.intensity = 9 + Math.sin(time * 5 + i * 3) * 1.5 })
      shafts.forEach((s, i) => { (s.material as MeshBasicMaterial).opacity = 0.75 + Math.sin(time * 0.5 + i * 1.7) * 0.25 })
      strips.position.z = Math.sin(time * 1.6) * 0.05
      flames.material.uniforms.tint!.value.set('#ffae52').multiplyScalar(1 + Math.sin(time * 6) * 0.12)
    },
    react(power) { shake = Math.max(shake, power) },
  }
}
