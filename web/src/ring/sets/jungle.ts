import { BoxGeometry, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, DoubleSide, Euler, Fog, Group, HemisphereLight, InstancedMesh, Matrix4, Quaternion, Shape, ShapeGeometry, SphereGeometry, TubeGeometry, Vector3 } from 'three'
import type { BufferGeometry, MeshBasicMaterial } from 'three'
import { cel } from '../cel'
import { dice, gradient, paint } from '../paint'
import { rounds } from '../shows'
import { boulder, box, bulbs, FALLS, foliage, frond, frondPicture, fused, leafy, leaves, living, MIST, noise, placed, tinted, wood } from './craft'
import type { Clump } from './craft'
import { backdrop, basic, circle, copies, put, put4, sheet } from './kit'
import type { RingSet } from './kit'

/** A blade of grass, from the ground up to its tip. */
function leaf(wide: number) {
  const s = new Shape()
  s.moveTo(0, 0)
  const edge = (side: number, from: number, to: number) => {
    const steps = 12
    for (let k = 1; k <= steps; k++) {
      const t = from + (to - from) * (k / steps)
      s.lineTo(side * wide * Math.sin(Math.PI * t ** 0.72), t)
    }
  }
  edge(1, 0, 1)
  edge(-1, 1, 0)
  const g = new ShapeGeometry(s)
  const p = g.attributes.position!
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getY(i) ** 2 * 0.42 - Math.abs(p.getX(i)) * 0.35)
  g.computeVertexNormals()
  return g
}

/** Wild rainforest: trees as thick as towers, leaves as big as the fighters, a waterfall, and it never stops raining. */
export function jungle(): RingSet {
  const [far, near] = [new Group(), new Group()]
  const roll = dice(68)
  backdrop(far, (c) => {
    gradient(c, ['#031219', '#0a3a44', '#2a8a86', '#a8dca0', '#12403a'])
    // Trees behind trees, each row darker than the one behind it.
    for (const [ink, n, y, r] of [['#4a9f90', 46, 250, 40], ['#267068', 42, 285, 46], ['#12484a', 38, 325, 52]] as const) {
      c.fillStyle = ink
      for (let i = 0; i < n; i++) {
        const x = roll(0, 1024)
        c.beginPath()
        c.ellipse(x, y + roll(-30, 24), r * roll(0.7, 1.4), r * roll(0.5, 1), 0, 0, 7)
        c.fill()
        if (i % 4 === 0) c.fillRect(x, 0, roll(5, 15), 330)
      }
    }
  })
  const clock = { value: 0 }
  // The waterfall comes down between two cliffs, right behind the fighters. It gets wider on its way.
  const water = living(1, 26, '#dff6f4', '#2a7f92', FALLS, clock, { bright: 0.66, add: false })
  const lip = water.geometry.attributes.position!
  for (let i = 0; i < lip.count; i++) lip.setX(i, lip.getX(i) * (lip.getY(i) > 0 ? 5 : 9))
  water.position.set(0.2, 8.5, -40)
  far.add(water)
  const veil = living(4.2, 22, '#c2e6ea', '#1f6478', FALLS, clock, { bright: 0.5, add: false })
  veil.position.set(-12.4, 9, -44)
  far.add(veil)
  const mossy = (stone: string, moss: string) => (p: Vector3, n: Vector3, c: Color) => c.set(stone).multiplyScalar(0.7 + 0.6 * noise(p.x * 3, p.y * 3 + p.z)).lerp(new Color(moss), Math.min(1, Math.max(0, (n.y - 0.15) * 2.2)))
  const rocky = cel({ vertexColors: true, flatShading: true, shine: 0, rim: 0 })
  const rocks: Matrix4[][] = [[], []]
  for (const side of [-1, 1]) for (let i = 0; i < 26; i++) rocks[i % 2]!.push(placed(side * (4.9 - (i % 13) * 0.13 + roll(0, 6.5) * (i % 2)), -2 + (i % 13) * 1.75, -37 + roll(-2, 1.5), roll(0, 6), roll(1.5, 3.1), roll(1.4, 2.6)))
  for (let i = 0; i < 16; i++) rocks[i % 2]!.push(placed(roll(-5.6, 5.6), -2.7, -33 + roll(-1, 1), roll(0, 6), roll(0.5, 1.2)))
  for (const places of rocks) copies(far, tinted(boulder(roll), mossy('#4a5f58', '#3f8a3c')), rocky, places)
  const mist = [-2.4, 0.4, 3].map((x, i) => {
    const s = living(13, 7, '#e8fff6', '#4fb89a', MIST, clock, { bright: 0.26 })
    s.position.set(x, 0.8 + i * 0.3, -32.5 + i * 2)
    far.add(s)
    return s
  })

  // The trees: bark with ribs, twisted by age, and roots that stand out like walls.
  const grown = cel({ vertexColors: true, shine: 0, rim: 0 })
  const TREES = [[-5.9, -13, 1.05], [6.2, -12.6, 1.15], [-9.6, -16, 1.5], [10, -17, 1.4], [-4.3, -23, 0.9], [4.9, -24, 0.95], [-13, -24, 1.6], [13.5, -25, 1.6]] as const
  const trunks: BufferGeometry[] = []
  const stem = (points: [number, number, number][], r: number, end: number, ribs: number) => wood(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), (t, a) => r * (1 - t * (1 - end)) * (1 + 0.13 * Math.sin(a * ribs + t * 5) + 0.07 * Math.sin(a * ribs * 2.3 - t * 13)), 26, 20)
  for (const [x, z, r] of TREES) {
    const lean = roll(-0.5, 0.5)
    trunks.push(stem([[x, -2, z], [x + lean * 0.3, 2, z], [x + lean, 7, z + 0.2], [x + lean * 0.4, 16, z]], r * 0.86, 0.7, 7))
    for (let k = 0; k < 7; k++) {
      const a = k * 0.9 + x
      const [dx, dz] = [Math.cos(a), Math.sin(a)]
      const tall = roll(1.6, 3.2) * r
      trunks.push(wood(new CatmullRomCurve3([new Vector3(x + dx * r * 0.55, tall, z + dz * r * 0.55), new Vector3(x + dx * r * 1.05, tall * 0.42, z + dz * r * 1.05), new Vector3(x + dx * r * 1.9, -0.5, z + dz * r * 1.9), new Vector3(x + dx * r * 2.7, -1.3, z + dz * r * 2.7)]), (t) => r * (0.24 - t * 0.14), 12, 7))
    }
    for (const way of [-1, 1]) trunks.push(stem([[x + lean * 0.8, 5.2 + way * 0.5, z], [x + way * r * 1.7, 6.8, z + 0.3], [x + way * r * 3.4, 7.6, z + 0.4]], r * 0.3, 0.3, 4))
  }
  // Moss on the side the rain comes from.
  put(far, tinted(fused(trunks), (p, n, c) => c.set('#5a4028').multiplyScalar(0.55 + 0.8 * noise(p.x * 5, p.y * 0.9)).lerp(new Color('#4f8a34'), Math.min(0.85, Math.max(0, n.y * 0.9 + 0.35 * noise(p.x * 2, p.y * 1.3) + 0.25 - p.y * 0.05)))), grown)
  // Shelves of fungus up the trunks, and they glow.
  const caps = [0, 1, 2, 3, 4, 5].map((i) => {
    const [x, z, r] = TREES[i % 2]!
    const cap = put(far, new SphereGeometry(0.34, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), basic(i % 2 ? '#ffb35c' : '#6dffd0', 1.5), x + (x < 0 ? 1 : -1) * r * 0.72, 1.1 + i * 0.62, z + 0.72)
    cap.scale.set(1.25, 0.5, 1)
    return cap
  })
  far.add(bulbs(caps.map((c) => [c.position.x, c.position.y, c.position.z + 0.4, 1.5]), '#8dffb8', 0.3))

  // A head of stone that somebody left here, a long time ago. The forest has nearly got it back.
  const idol = [box(2.5, 2.7, 1.5, 0, 1.3), box(2.9, 0.5, 1.8, 0, 2.9), box(2.2, 0.4, 1.5, 0, 3.3), box(0.52, 1.3, 0.5, 0, 1.25, 0.85), box(2.2, 0.34, 0.4, 0, 2.1, 0.75), box(1.3, 0.22, 0.3, 0, 0.42, 0.8), box(1.3, 0.16, 0.3, 0, 0.12, 0.8), box(0.5, 1.3, 1.1, -1.45, 1.1), box(0.5, 1.3, 1.1, 1.45, 1.1), box(3.4, 0.5, 2.2, 0, -0.3)]
  const head = new Group()
  for (const [x, z, s, turn, tip] of [[-2.9, -15.5, 0.95, 0.35, 0.09], [3.5, -19, 1.05, -0.4, -0.06]] as const) {
    const g = put(head, tinted(fused(idol.map((p) => p.clone())), mossy('#8b9a86', '#4c9a3e')), rocky, x, -0.7, z)
    g.scale.setScalar(s)
    g.rotation.set(0, turn, tip)
  }
  idol.forEach((g) => g.dispose())
  const eyes = bulbs([[-3.15, 1.15, -14.4, 0.5], [-2.25, 1.1, -14.7, 0.5], [3.1, 1.35, -17.7, 0.5], [4, 1.35, -18.1, 0.5]], '#7dffc0', 1.6)
  head.add(eyes)
  far.add(head)

  // A roof of leaves far above, and undergrowth in front of every trunk. All of it is leaves, and all of it moves.
  const clumps = (top: string, deep: string, n: number, size: number, each: number, where: () => Clump) => put(far, foliage(Array.from({ length: n }, where), { n: each, size, top, deep }, roll), leafy(broadLeaves, clock, 0.07))
  const broadLeaves = leaves('broad', roll)
  // The middle stays open, for the water and the light.
  const side = (z: number, from: number, to: number) => (roll() < 0.5 ? -1 : 1) * roll(from, to) * (-z / 20 + 0.3)
  const roof = (): Clump => { const z = roll(-31, -11.5); const x = side(z, 2.9, 9); return { x, y: 4.9 - z * 0.15 + roll(-0.7, 1.1) - Math.abs(x) * 0.06, z, r: roll(1.2, 2.1), flat: 0.6 } }
  const bush = (): Clump => { const z = roll(-30, -12); return { x: side(z, 3.4, 11), y: roll(0.3, 1.9), z, r: roll(0.9, 1.8), flat: 0.75 } }
  clumps('#2c8a52', '#04222a', 26, 0.5, 44, roof)
  clumps('#c2dc4a', '#1c6a3a', 12, 0.46, 40, roof)
  clumps('#2f9a62', '#062c34', 22, 0.5, 40, bush)
  clumps('#c8e052', '#23703a', 10, 0.44, 34, bush)
  // The cliffs are overgrown from top to bottom, darker the further they are from the water.
  const ivy = (): Clump => { const x = 3.7 + 9 * roll() ** 1.5; return { x: (roll() < 0.5 ? -1 : 1) * x, y: roll(-1, 13), z: -31.5 - roll(0, 1.6), r: roll(1.3, 2.7), flat: 0.8 } }
  clumps('#5fd07a', '#07343a', 44, 0.42, 34, ivy)
  clumps('#e0f07a', '#2c8a4c', 18, 0.38, 30, ivy)
  // Trees in between, so there is no hole between here and there.
  clumps('#37a060', '#083838', 20, 0.44, 40, () => { const z = roll(-28, -17); return { x: side(z, 4, 11), y: roll(2, 7) - z * 0.05, z, r: roll(1.4, 2.5), flat: 0.7 } })
  // Something is always in flower here.
  clumps('#ff6aa0', '#8a1f5a', 7, 0.3, 26, () => ({ ...bush(), r: roll(0.45, 0.8) }))
  clumps('#ffb03a', '#a8431c', 5, 0.3, 26, () => ({ ...roof(), r: roll(0.45, 0.8) }))

  // Plants made of leaves. Every plant is a ring of them, leaning out.
  const [broad, split, blade] = [frond(0.3), frond(0.46), leaf(0.1)]
  const [banana, salad] = [frondPicture(false, roll), frondPicture(true, roll)]
  const turn = new Quaternion()
  const plants = (to: Group, g: BufferGeometry, color: string, spots: [x: number, y: number, z: number, size: number, n: number, lean: number][]) => {
    const places = spots.flatMap(([x, y, z, size, n, lean]) => Array.from({ length: n }, (_, k) => {
      turn.setFromEuler(new Euler(lean + (k % 3) * 0.2 + roll(-0.1, 0.1), (k / n) * Math.PI * 2 + roll(-0.2, 0.2), 0, 'YXZ'))
      const s = size * roll(0.8, 1.2)
      return new Matrix4().compose(new Vector3(x, y, z), turn, new Vector3(s, s, s))
    }))
    return copies(to, g, cel({ color, side: DoubleSide, shine: 0, rim: 0, ...(g === blade ? {} : { alphaTest: 0.5, map: g === split ? salad : banana }) }), places)
  }
    plants(far, split, '#2fa060', [[-4.1, -0.3, -11.6, 2.7, 9, 0.5], [4.4, -0.3, -11.4, 2.8, 9, 0.5], [-8.4, 0, -12.4, 3.6, 9, 0.5], [8.8, 0, -12.2, 3.6, 9, 0.5], [-2.2, -0.6, -17, 2.4, 8, 0.6], [2.5, -0.6, -18, 2.4, 8, 0.6]])
  plants(far, broad, '#8fd04a', [[-6.6, -0.4, -10.6, 2.8, 10, 0.55], [6.9, -0.4, -10.4, 2.8, 10, 0.55], [-3, -0.5, -14, 2.2, 8, 0.5], [3.3, -0.5, -14, 2.2, 8, 0.5]])
  // Hanging from the branches, upside down.
  plants(far, broad, '#3f9a5a', [-7.4, -5, -2.9, 2.7, 5.1, 7.6].map((x, i) => [x, 5.4 + (i % 2) * 0.5, -11.5, 1.9, 8, 2.1]))
  plants(near, split, '#4fc060', [[-4.5, -0.05, -4.3, 1.75, 9, 0.5], [4.6, -0.05, -4.3, 1.75, 9, 0.5], [-6.4, -0.05, -3.6, 1.8, 9, 0.55], [6.5, -0.05, -3.6, 1.8, 9, 0.55]])
  const grass = [-3.7, 3.8].map((x) => {
    const tuft = new Group()
    tuft.position.set(x, 0, -3.8)
    plants(tuft, blade, '#86d84f', [[0, 0, 0, 1, 13, 0.3], [x < 0 ? -0.7 : 0.7, 0, 0.5, 0.8, 11, 0.35]])
    near.add(tuft)
    return tuft
  })
  // The far edge of the floor is overgrown, so it never looks like a stage.
  plants(near, blade, '#4fae45', Array.from({ length: 24 }, (_, i) => [(i - 11.5) * 0.62 + roll(-0.2, 0.2), -0.04, -4.5 + roll(-0.2, 0.2), roll(0.3, 0.62), 7, 0.35]))

  // Lianas: some hang straight down and swing, some go from tree to tree.
  const vine = cel({ color: '#5b8f3a', shine: 0, rim: 0 })
  for (const [x1, y1, x2, y2, sag, z] of [[-5.9, 5.6, 6.2, 5.9, 2.1, -12], [-9.5, 6.2, -5.5, 4.4, 1.6, -11.6], [5.7, 4.7, 9.8, 6.2, 1.5, -11.6], [-6, 4.2, 1.5, 7.2, 1.1, -13.4]] as const) {
    const points = [0, 0.25, 0.5, 0.75, 1].map((t) => new Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - sag * 4 * t * (1 - t), z))
    put(far, new TubeGeometry(new CatmullRomCurve3(points), 28, 0.07, 6), vine)
  }
  const small = blade.clone().scale(1.5, 0.42, 1).rotateX(Math.PI * 0.8)
  const vines = [-7.8, -6.7, -4.8, -2.1, -1.3, 1.5, 2.3, 4.7, 6.9, 8].map((x, i) => {
    const long = roll(2.6, 4.8)
    const hook = new Group()
    hook.position.set(x, 7.6, -10.9 + (i % 3) * 0.5)
    put(hook, new CylinderGeometry(0.035, 0.05, long, 5), vine, 0, -long / 2)
    copies(hook, small, vine, Array.from({ length: Math.round(long * 3.4) }, (_, k) => new Matrix4().makeRotationY(k * 2.4).setPosition(0, -0.2 - k * 0.29, 0)))
    far.add(hook)
    return hook
  })

  // Parrots on their way across the clearing.
  const wing = (side: number) => tinted(new ShapeGeometry(new Shape([[0, 0.1], [0.5, 0.22], [0.95, 0.06], [0.55, -0.12], [0, -0.12]].map(([x, y]) => ({ x, y }) as never))).scale(side, 1, 1).rotateX(-Math.PI / 2), (p, _, c) => c.set('#ff3b30').lerp(new Color('#2f7dff'), Math.min(1, Math.abs(p.x) * 1.2)))
  const feathers = basic('#ffffff', 1.15, { vertexColors: true, side: DoubleSide })
  const flock = [-1, 1, 0].map((side) => {
    const g = side ? wing(side) : fused([tinted(new SphereGeometry(0.12, 12, 8).scale(1, 1, 2.6), '#ff3b30'), tinted(box(0.1, 0.03, 0.7, 0, 0, -0.55), '#ffb12e')])
    const mesh = new InstancedMesh(g, feathers, 5)
    mesh.frustumCulled = false
    far.add(mesh)
    return { mesh, side }
  })
  const [bird, flap] = [new Matrix4(), new Matrix4()]

  // Rain, close enough to see every drop as a line.
  const drops = Array.from({ length: 130 }, () => ({ x: roll(-8, 8), y: roll(0, 7), z: roll(-5.5, 2.2), v: roll(9, 13) }))
  const rain = copies(near, new BoxGeometry(0.011, 0.34, 0.011), basic('#d4fff4', 1, { transparent: true, opacity: 0.34, depthWrite: false }), drops.map((d) => put4(d.x, d.y, d.z)))
  const shafts = [-4.6, 0.8, 4.4].map((x, i) => {
    const s = sheet(1.5 + (i % 2) * 0.8, 9, '#a6ffc0', 0.07)
    s.position.set(x, 2.8, -4.1 - i * 0.2)
    s.rotation.z = -0.3
    near.add(s)
    return s
  })

  const at = new Matrix4()
  let shake = 0
  const sun = new DirectionalLight('#fff0b0', 1.7)
  sun.position.set(0.5, 6, -4)
  const front = new DirectionalLight('#c8e8ff', 0.5)
  front.position.set(-3, 5, 6)
  far.add(new HemisphereLight('#b8e8c8', '#1a3a34', 0.72), sun, front)
  return {
    far, near, fog: new Fog('#2f8a86', 17, 78), edge: '#b8e86a',
    // Green shade everywhere. The only bright thing is the water behind them.
    light: {
      key: { color: '#f0ffe6', power: 112, at: [2.8, 7.4, 6.2], wide: 0.86, soft: 0.62 }, sky: '#6fc0c0', ground: '#2a4a2c', ambient: 0.36,
      pool: { color: '#9dffd8', power: 0.07, at: [0.5, 0.58], wide: 0.24, tall: 0.5, dark: 0.66, lamp: 130 }, edges: ['#ffe06a', '#3de0ff'], mist: 0.6,
      lamps: [{ color: '#6dffb0', power: 6, at: [-4.8, 2.4, -3] }, { color: '#ffb35c', power: 6, at: [4.8, 1.6, -3] }],
      beams: 0, rays: 0.55, grade: { low: '#032a3a', high: '#fff2c0' },
    },
    show: rounds(), fans: 'frogs',
    floor: {
      mirror: 0.34,
      map: paint(1024, 512, (c) => {
        gradient(c, ['#3a4a38', '#4a4a30', '#3a3a2c'])
        const spots = (n: number, ink: string, w: [number, number], h: [number, number]) => {
          c.fillStyle = ink
          for (let i = 0; i < n; i++) {
            c.beginPath()
            c.ellipse(roll(0, 1024), roll(0, 512), roll(...w), roll(...h), roll(-0.4, 0.4), 0, 7)
            c.fill()
          }
        }
        spots(60, 'rgb(74 52 32/.5)', [20, 90], [8, 26])
        spots(130, 'rgb(96 168 62/.36)', [10, 60], [5, 18])
        // Puddles.
        spots(12, 'rgb(150 230 215/.3)', [26, 70], [8, 18])
        // Roots cross the ring, and dead leaves lie everywhere.
        c.strokeStyle = 'rgb(66 44 28/.75)'
        for (let i = 0; i < 9; i++) {
          c.lineWidth = roll(4, 11)
          c.beginPath()
          let [x, y] = [i % 2 ? 0 : 1024, roll(20, 500)]
          c.moveTo(x, y)
          for (let k = 0; k < 4; k++) c.lineTo(x += (i % 2 ? 1 : -1) * roll(30, 90), y += roll(-34, 34))
          c.stroke()
        }
        spots(90, 'rgb(214 168 70/.5)', [4, 9], [2, 4])
        circle(c, 'rgb(190 255 150/.42)')
      }),
    },
    weather: { kind: 'firefly', color: '#c8ff7a', n: 70, size: 0.06, fall: -0.08, drift: 0.6, lit: true },
    tick(time, dt, { lamps }) {
      shake = Math.max(0, shake - dt * 0.7)
      clock.value = time + shake * 1.5
      mist.forEach((s, i) => { s.scale.setScalar(1 + Math.sin(time * 0.9 + i * 2) * 0.12) })
      eyes.material.uniforms.tint!.value.set('#7dffc0').multiplyScalar(0.7 + 0.5 * Math.sin(time * 0.8) ** 2 + shake * 2)
      for (const { mesh, side } of flock) {
        for (let i = 0; i < 5; i++) {
          const x = ((time * 1.7 + i * 1.3) % 46) - 23
          bird.makeRotationY(Math.PI / 2).scale(new Vector3(0.8, 0.8, 0.8)).setPosition(x, 6.1 + Math.sin(time * 0.7 + i) * 0.5 + (i % 2) * 0.6, -19 - i * 0.7)
          if (side) bird.multiply(flap.makeRotationZ(side * Math.sin(time * 9 + i * 1.4) * 0.8))
          mesh.setMatrixAt(i, bird)
        }
        mesh.instanceMatrix.needsUpdate = true
      }
      vines.forEach((v, i) => { v.rotation.z = Math.sin(time * 0.9 + i * 1.3) * 0.06 + Math.sin(time * 8 + i) * 0.3 * shake ** 2 })
      grass.forEach((g, i) => { g.rotation.z = Math.sin(time * 1.5 + i * 2) * 0.05 + Math.sin(time * 11 + i) * 0.2 * shake })
      shafts.forEach((s, i) => { (s.material as MeshBasicMaterial).opacity = 0.7 + Math.sin(time * 0.6 + i * 1.9) * 0.3 })
      caps.forEach((cap, i) => { cap.scale.y = 0.5 + Math.sin(time * 2 + i) * 0.04 + shake * 0.25 })
      lamps.forEach((l, i) => { l.intensity = 6 + Math.sin(time * 1.4 + i * 3) * 1.4 })
      drops.forEach((d, i) => {
        d.y -= d.v * dt
        if (d.y < 0) d.y += 7
        rain.setMatrixAt(i, at.makeTranslation(d.x, d.y, d.z))
      })
      rain.instanceMatrix.needsUpdate = true
    },
    // A good punch shakes the water out of everything that hangs.
    react(power) { shake = Math.max(shake, power) },
  }
}
