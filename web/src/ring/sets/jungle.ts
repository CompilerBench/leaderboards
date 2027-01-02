import { BoxGeometry, CatmullRomCurve3, ConeGeometry, CylinderGeometry, DoubleSide, Euler, Fog, Group, HemisphereLight, IcosahedronGeometry, Matrix4, PlaneGeometry, Quaternion, RepeatWrapping, Shape, ShapeGeometry, SphereGeometry, TubeGeometry, Vector3 } from 'three'
import type { MeshBasicMaterial } from 'three'
import { cel } from '../cel'
import { dice, gradient, paint } from '../paint'
import { rounds } from '../shows'
import { backdrop, basic, circle, copies, put, put4, sheet } from './kit'
import type { RingSet } from './kit'

/** One big leaf, from its stalk at the origin up to its tip. It hangs over under its own weight. */
function leaf(wide: number, cuts: number) {
  const s = new Shape()
  s.moveTo(0, 0)
  const edge = (side: number, from: number, to: number) => {
    const steps = 12
    for (let k = 1; k <= steps; k++) {
      const t = from + (to - from) * (k / steps)
      const notch = cuts && k % 3 === 1 ? 1 - cuts : 1
      s.lineTo(side * wide * Math.sin(Math.PI * t ** 0.72) * notch, t)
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
    gradient(c, ['#04150f', '#0c3a26', '#1f7a4c', '#4fb56c', '#123f2a'])
    // Trees behind trees, each row darker than the one behind it.
    for (const [ink, n, y, r] of [['#2f8f56', 46, 250, 40], ['#1c6b41', 42, 285, 46], ['#0f4a2f', 38, 325, 52]] as const) {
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
  const flat = (color: string) => cel({ color, flatShading: true, shine: 0, rim: 0 })

  // The waterfall comes down between two cliffs, right behind the fighters.
  const water = paint(128, 256, (c) => {
    c.fillStyle = '#7fd8d0'
    c.fillRect(0, 0, 128, 256)
    for (let i = 0; i < 150; i++) {
      c.fillStyle = ['#e9fffb', '#b8f4ea', '#4fb8b4'][i % 3]!
      const [x, y, h] = [roll(0, 128), roll(0, 256), roll(30, 130)]
      for (const from of [y, y - 256]) c.fillRect(x, from, roll(1, 4), h)
    }
  })
  water.wrapS = water.wrapT = RepeatWrapping
  const fall = put(far, new PlaneGeometry(6.4, 24), basic('#ffffff', 1.05, { map: water }), 0, 8, -36)
  const rocks: Matrix4[] = []
  for (const side of [-1, 1]) for (let i = 0; i < 14; i++) rocks.push(put4(side * (4.8 + roll(0, 5) + (i % 3)), -1 + i * 1.35, -35 + roll(-2, 1), roll(1.8, 3.2), roll(1.3, 2.2), 2))
  copies(far, new IcosahedronGeometry(1, 0), flat('#2c4a40'), rocks)
  const mist = [-1.8, 0.4, 2].map((x, i) => {
    const s = sheet(7, 5, '#c8fff0', 0.34)
    s.rotation.z = Math.PI
    s.position.set(x, 0.6, -33 + i)
    far.add(s)
    return s
  })

  // The trees. Their roots stand out like walls.
  const bark = cel({ color: '#4b3826', shine: 0, rim: 0 })
  const TREES = [[-5.9, -13, 1.05], [6.2, -12.6, 1.15], [-9.6, -16, 1.5], [10, -17, 1.4], [-4.3, -23, 0.9], [4.9, -24, 0.95], [-13, -24, 1.6], [13.5, -25, 1.6]] as const
  copies(far, new CylinderGeometry(0.72, 1, 1, 10), bark, TREES.map(([x, z, r]) => put4(x, 7, z, r, 19, r)))
  const roots: Matrix4[] = []
  const up = new Vector3(0, 1, 0)
  for (const [x, z, r] of TREES) for (let k = 0; k < 6; k++) {
    const a = k * 1.05 + x
    roots.push(new Matrix4().compose(new Vector3(x + Math.cos(a) * r * 0.95, 0, z + Math.sin(a) * r * 0.95), new Quaternion().setFromAxisAngle(up, -a), new Vector3(r * 1.3, 4.6 * r, r * 0.32)))
  }
  copies(far, new ConeGeometry(1, 1, 4), bark, roots)
  // Shelves of fungus up the trunks, and they glow.
  const caps = [0, 1, 2, 3, 4, 5].map((i) => {
    const [x, z, r] = TREES[i % 2]!
    const cap = put(far, new SphereGeometry(0.34, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), basic(i % 2 ? '#ffb35c' : '#6dffd0', 1.5), x + (x < 0 ? 1 : -1) * r * 0.72, 1.1 + i * 0.62, z + 0.72)
    cap.scale.set(1.25, 0.5, 1)
    return cap
  })

  // A roof of leaves far above, and undergrowth in front of every trunk.
  const blob = new IcosahedronGeometry(1, 1)
  const clumps = (color: string, n: number, where: () => [number, number, number, number]) => copies(far, blob, flat(color), Array.from({ length: n }, () => {
    const [x, y, z, s] = where()
    return put4(x, y, z, s * roll(1.1, 1.7), s * roll(0.55, 0.8), s)
  }))
  const roof = () => { const z = roll(-34, -13); return [roll(-1, 1) * -z * 0.85, 7.6 - z * 0.1 + roll(-0.7, 1), z, roll(1.5, 2.8)] as [number, number, number, number] }
  const bush = () => { const z = roll(-31, -14); return [(roll() < 0.5 ? -1 : 1) * roll(3.4, 15) * (-z / 22 + 0.25), roll(-1, 0.5), z, roll(0.9, 2)] as [number, number, number, number] }
  clumps('#0f4a2c', 30, roof)
  clumps('#1d6e3a', 24, roof)
  clumps('#14583a', 26, bush)
  clumps('#2c8a44', 18, bush)

  // Plants made of leaves. Every plant is a ring of them, leaning out.
  const turn = new Quaternion()
  const plants = (to: Group, g: ShapeGeometry, color: string, spots: [x: number, y: number, z: number, size: number, n: number, lean: number][]) => {
    const places = spots.flatMap(([x, y, z, size, n, lean]) => Array.from({ length: n }, (_, k) => {
      turn.setFromEuler(new Euler(lean + (k % 3) * 0.2 + roll(-0.1, 0.1), (k / n) * Math.PI * 2 + roll(-0.2, 0.2), 0, 'YXZ'))
      const s = size * roll(0.8, 1.2)
      return new Matrix4().compose(new Vector3(x, y, z), turn, new Vector3(s, s, s))
    }))
    return copies(to, g, cel({ color, side: DoubleSide, shine: 0, rim: 0 }), places)
  }
  const [broad, split, blade] = [leaf(0.3, 0), leaf(0.46, 0.45), leaf(0.1, 0)]
  plants(far, split, '#2f9a48', [[-4.1, -0.3, -11.6, 2.7, 9, 0.5], [4.4, -0.3, -11.4, 2.8, 9, 0.5], [-8.4, 0, -12.4, 3.6, 9, 0.5], [8.8, 0, -12.2, 3.6, 9, 0.5], [-2.2, -0.6, -17, 2.4, 8, 0.6], [2.5, -0.6, -18, 2.4, 8, 0.6]])
  plants(far, broad, '#57bd4a', [[-6.6, -0.4, -10.6, 2.8, 10, 0.55], [6.9, -0.4, -10.4, 2.8, 10, 0.55], [-3, -0.5, -14, 2.2, 8, 0.5], [3.3, -0.5, -14, 2.2, 8, 0.5]])
  // Hanging from the branches, upside down.
  plants(far, broad, '#3fa843', [-7.4, -5, -2.9, 2.7, 5.1, 7.6].map((x, i) => [x, 5.4 + (i % 2) * 0.5, -11.5, 1.9, 8, 2.1]))
  plants(near, split, '#37a54a', [[-4.5, -0.05, -4.3, 1.75, 9, 0.5], [4.6, -0.05, -4.3, 1.75, 9, 0.5], [-6.4, -0.05, -3.6, 1.8, 9, 0.55], [6.5, -0.05, -3.6, 1.8, 9, 0.55]])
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
  far.add(new HemisphereLight('#c9ffd0', '#124a30', 1.75))
  return {
    far, near, fog: new Fog('#2a8a58', 15, 74), edge: '#6fe07a',
    // Green shade everywhere. The only bright thing is the water behind them.
    light: {
      key: { color: '#f0ffe6', power: 112, at: [2.8, 7.4, 6.2], wide: 0.86, soft: 0.62 }, sky: '#5fd08a', ground: '#14503a', ambient: 0.36,
      pool: { color: '#9dffd8', power: 0.34, at: [0.5, 0.54], wide: 0.2, tall: 0.46, dark: 0.55, lamp: 130 }, edges: ['#8dff5a', '#3dffd0'], mist: 0.6,
      lamps: [{ color: '#6dffb0', power: 6, at: [-4.8, 2.4, -3] }, { color: '#ffb35c', power: 6, at: [4.8, 1.6, -3] }],
      beams: 0,
    },
    show: rounds(), fans: 'frogs',
    floor: {
      mirror: 0.22,
      map: paint(1024, 512, (c) => {
        gradient(c, ['#2c5230', '#3b5a2c', '#33452a'])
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
    weather: { color: '#c8ff7a', n: 46, size: 0.06, fall: -0.08, drift: 0.6, lit: true },
    tick(time, dt, { lamps }) {
      shake = Math.max(0, shake - dt * 0.7)
      ;(fall.material as MeshBasicMaterial).map!.offset.y = (time * 0.55) % 1
      mist.forEach((s, i) => { s.scale.setScalar(1 + Math.sin(time * 0.9 + i * 2) * 0.12) })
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
