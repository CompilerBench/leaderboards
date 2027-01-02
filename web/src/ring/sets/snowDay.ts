import { CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, Fog, Group, HemisphereLight, Matrix4, SphereGeometry, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import { cel } from '../cel'
import { dice, gradient, paint } from '../paint'
import { iceStatues } from '../shows'
import { AURORA, boulder, box, bulbs, FIRE, fir, fused, living, MIST, placed, range, rod, rough, tinted, wood } from './craft'
import { backdrop, circle, copies, put } from './kit'
import type { RingSet } from './kit'

export function snowDay(): RingSet {
  const [far, near] = [new Group(), new Group()]
  const roll = dice(54)
  const clock = { value: 0 }
  backdrop(far, (c) => {
    gradient(c, ['#02060f', '#06142e', '#0b2c4c', '#17566a', '#3f9c98'])
    c.fillStyle = '#fff'
    for (let i = 0; i < 300; i++) { c.globalAlpha = roll(0.25, 1); const s = roll(0.4, 1.8); c.fillRect(roll(0, 1024), roll(0, 200), s, s) }
    c.globalAlpha = 1
  })
  for (const [w, h, x, y, z, a, b] of [[104, 20, 0, 12, -64, '#4dffb0', '#7a5cff'], [86, 18, 9, 15, -65, '#3df0d8', '#c05cff']] as const) {
    const curtain = living(w, h, a, b, AURORA, clock, { bright: 0.95 })
    curtain.position.set(x, y, z)
    far.add(curtain)
  }
  // Real mountains: rock where it is steep, snow where it can lie.
  const rock = cel({ vertexColors: true, shine: 0, rim: 0 })
  const alps = put(far, range({ wide: 120, deep: 22, tall: 16, seed: 3.7, low: 0.02 }, '#22456c', '#e6f4ff', 260), rock, 0, -6, -56)
  alps.updateMatrix()
  put(far, range({ wide: 96, deep: 14, tall: 7, seed: 9.2, low: 0.1 }, '#1d4260', '#c9e6f6', 200), rock, 0, -4.6, -43)
  for (const [z, y, s] of [[-50, 2, 1], [-38, 0.2, 0.8]] as const) {
    const mist = living(110 * s, 9, '#a8ffe8', '#2f8fb0', MIST, clock, { bright: 0.2 })
    mist.position.set(z === -50 ? -8 : 10, y, z)
    far.add(mist)
  }
  // A forest of firs that bend under the snow. Three kinds, so nobody counts twins.
  const needles = cel({ vertexColors: true, shine: 0, rim: 0, side: 2 })
  const woods: Matrix4[][] = [[], [], []]
  for (let i = 0; i < 84; i++) {
    const z = roll(-36, -12.6)
    const x = roll(-1, 1) * -z * 0.72
    // Leave the middle open for the view.
    if (Math.abs(x) < 3.4 && z > -26) continue
    const s = roll(0.72, 1.42) * (Math.abs(x) < 5 ? 0.66 : 1)
    woods[i % 3]!.push(placed(x, -1.5, z, roll(0, 6), s, s * roll(0.95, 1.3)))
  }
  woods.forEach((places, i) => copies(far, fir(roll, ['#1f5c5c', '#1a4f58', '#286a5c'][i]!, '#eefaff'), needles, places))

  // A cabin with somebody at home.
  const timber = cel({ vertexColors: true, shine: 0, rim: 0 })
  const cabin: BufferGeometry[] = [
    ...Array.from({ length: 9 }, (_, i) => tinted(new CylinderGeometry(0.17, 0.17, 4.3, 10).rotateZ(Math.PI / 2).translate(0, 0.1 + i * 0.3, 1.3), i % 2 ? '#7a4a34' : '#8a5638')),
    ...[-2, 2].flatMap((x) => Array.from({ length: 9 }, (_, i) => tinted(new CylinderGeometry(0.17, 0.17, 3, 10).rotateX(Math.PI / 2).translate(x, 0.25 + i * 0.3, 0), '#6d4230'))),
    tinted(box(4, 2.8, 2.5, 0, 1.3, 0), '#5a3628'),
    ...[-1, 1].map((s) => tinted(box(2.9, 0.16, 3.6).rotateZ(s * -0.62).translate(s * 1.13, 3.55, 0), '#4a2c26')),
    ...[-1, 1].map((s) => tinted(box(2.96, 0.3, 3.7).rotateZ(s * -0.62).translate(s * 1.15, 3.77, 0), '#f2fbff')),
    tinted(box(0.55, 1.5, 0.55, 1.2, 4.4, -0.3), '#7d6a70'), tinted(box(0.66, 0.16, 0.66, 1.2, 5.2, -0.3), '#f2fbff'),
    ...[-1.15, 1.15].flatMap((x) => [tinted(box(0.9, 0.9, 0.08, x, 1.6, 1.46), '#ffd88a'), tinted(box(0.06, 0.9, 0.12, x, 1.6, 1.48), '#4a2c26'), tinted(box(0.9, 0.06, 0.12, x, 1.6, 1.48), '#4a2c26'), tinted(box(1.1, 0.12, 0.3, x, 1.1, 1.52), '#f2fbff')]),
    tinted(box(0.74, 1.5, 0.1, 0, 0.9, 1.47), '#3a2420'),
  ]
  const hut = put(far, fused(cabin), timber, -6.1, -0.9, -15.2)
  hut.rotation.y = 0.42
  far.add(bulbs([[-6.6, 0.8, -13.4, 2.6], [-4.7, 0.8, -14.3, 2.6]], '#ffb04c', 0.75))
  const smoke = living(2.6, 6, '#cfeee8', '#5fa0a8', 'vec2 p=vec2((v.x-.5)*2.,v.y); p.x+=sin(p.y*4.-t*.5)*.22*p.y; float f=fb(vec2(p.x*2.,p.y*2.6-t*.45)); a=smoothstep(.3,.75,f)*(1.-v.y)*smoothstep(0.,.08,v.y)*smoothstep(.14+p.y*.6,0.,abs(p.x)); c=mix(deep,tint,f);', clock, { bright: 0.55 })
  smoke.position.set(-5.1, 7.2, -15.2)
  far.add(smoke)
  // Lamps on a string between posts, down to the lake.
  const posts = [[5.1, -12.6], [7.6, -15], [4, -18.5], [6, -24]] as const
  copies(far, fused([tinted(rod(0.07, 2.6, 0, 1.3, 0, 8), '#4a3030'), tinted(box(0.34, 0.1, 0.34, 0, 2.62), '#f2fbff'), tinted(box(0.24, 0.3, 0.24, 0, 2.38), '#ffe0a0')]), timber, posts.map(([x, z]) => placed(x, -1, z)))
  const glows = bulbs(posts.map(([x, z]) => [x, 1.4, z + 0.3, 1.6]), '#ffc46a', 0.9)
  far.add(glows)
  const drift = cel({ color: '#e8f7ff', shine: 0, rim: 0 })
  copies(far, new SphereGeometry(1, 24, 12), drift, Array.from({ length: 26 }, () => { const z = roll(-26, -12); return placed(roll(-1, 1) * -z * 0.7, -1.7, z, 0, roll(1.6, 4), roll(0.25, 0.6)) }))
  const sun = new DirectionalLight('#9fd4ff', 0.75)
  sun.position.set(-4, 7, 6)
  const aura = new DirectionalLight('#6affc8', 0.8)
  aura.position.set(2, 6, -5)
  far.add(new HemisphereLight('#6f9fe0', '#16305c', 0.62), sun, aura)

  // Snow lies along the back edge of the ice, in heaps and with stones in it.
  const heaps = new SphereGeometry(1, 28, 14)
  copies(near, heaps, cel({ color: '#dceefa', shine: 0.15, rim: 0.5 }), Array.from({ length: 13 }, (_, i) => placed((i - 6) * 1.05 + roll(-0.3, 0.3), -0.06, -4.5 + roll(-0.15, 0.1), roll(0, 3), roll(0.5, 0.95), roll(0.1, 0.3))))
  copies(near, boulder(roll), cel({ color: '#6f93ac', flatShading: true, shine: 0.3 }), [placed(-6.2, 0.05, -3.9, 1, 0.42, 0.34), placed(6.3, 0.05, -4, 2, 0.5, 0.38), placed(-3.9, 0.02, -4.4, 4, 0.2, 0.18), placed(3.8, 0.02, -4.4, 0, 0.24, 0.2)])
  // Camp fires at both ends of the ice, on a ring of stones.
  const fires = [-5.1, 5.1].map((x, n) => {
    const log = cel({ vertexColors: true, shine: 0, rim: 0.4 })
    const pile: BufferGeometry[] = Array.from({ length: 6 }, (_, i) => tinted(wood(new CatmullRomCurve3([new Vector3(-0.34, 0, 0), new Vector3(0, 0.03, 0), new Vector3(0.34, 0.2, 0)]), (_t, a) => 0.055 * (1 + 0.14 * Math.sin(a * 4)), 8, 8).rotateY(i * 1.05), (p, _, c) => c.set('#5b3a2a').lerp(new Color('#ff6a1f'), Math.max(0, 0.75 - Math.hypot(p.x, p.z) * 3))))
    put(near, fused(pile), log, x, 0.05, -3.4)
    copies(near, boulder(roll, 6), cel({ color: '#6a7f92', flatShading: true, shine: 0 }), Array.from({ length: 9 }, (_, i) => new Matrix4().copy(placed(x + Math.cos(i * 0.7) * 0.46, 0.04, -3.4 + Math.sin(i * 0.7) * 0.34, i, 0.11, 0.09))))
    const flame = living(1.15, 1.5, '#ffb03c', '#ff3c10', FIRE, clock, { bright: 1.15 })
    flame.position.set(x, 0.72, -3.34)
    near.add(flame)
    const halo = bulbs([[x, 0.5, -3.3, 3]], '#ff7a2a', 0.32)
    near.add(halo)
    return { flame, halo, n }
  })
  const [GREEN, VIOLET] = [new Color('#5dffb4'), new Color('#9a7bff')]
  let gust = 0
  return {
    far, near, fog: new Fog('#1b5a7c', 20, 120), edge: '#7dffcf',
    // Polar night. The northern lights do the back, a camp fire warms one side.
    light: {
      key: { color: '#f3f0ff', power: 110, at: [-2.4, 7.4, 6.4], wide: 0.88, soft: 0.7 }, sky: '#5a9ad8', ground: '#1f4a78', ambient: 0.4,
      pool: { color: '#59f0c0', power: 0.06, at: [0.5, 0.62], wide: 0.32, tall: 0.46, dark: 0.56, lamp: 120 }, edges: ['#ff7a2c', '#4dffcf'], mist: 0.4,
      lamps: [{ color: '#6dffc0', power: 9, at: [0, 4.6, -3.6] }, { color: '#ff7a2a', power: 9, at: [-5.1, 0.8, -2.2] }],
      beams: 0, rays: 0.3, grade: { low: '#04204a', high: '#e0fff4' },
    },
    show: iceStatues(), fans: 'penguins',
    floor: {
      mirror: 0.36,
      map: paint(1024, 512, (c) => {
        gradient(c, ['#5f93b4', '#3c6c94', '#5286a8'])
        // Deep spots and frozen bubbles under the surface, then the marks of many skates.
        for (let i = 0; i < 60; i++) { c.fillStyle = `rgb(20 60 100/${roll(0.05, 0.18)})`; c.beginPath(); c.ellipse(roll(0, 1024), roll(0, 512), roll(30, 120), roll(10, 50), roll(-0.5, 0.5), 0, 7); c.fill() }
        for (let i = 0; i < 260; i++) { c.fillStyle = `rgb(235 250 255/${roll(0.1, 0.5)})`; c.beginPath(); c.arc(roll(0, 1024), roll(0, 512), roll(0.6, 3), 0, 7); c.fill() }
        const crack = (x: number, y: number, a: number, long: number, w: number) => {
          c.strokeStyle = `rgb(255 255 255/${0.24 + w * 0.12})`
          c.lineWidth = w
          c.beginPath()
          c.moveTo(x, y)
          for (let k = 0; k < long; k++) {
            a += (rough(x * 0.05, y * 0.05) - 0.47) * 1.4
            c.lineTo(x += Math.cos(a) * 14, y += Math.sin(a) * 9)
            if (w > 0.8 && roll() < 0.16) { c.stroke(); crack(x, y, a + roll(-1.2, 1.2), long * 0.5, w * 0.55); c.beginPath(); c.moveTo(x, y); c.lineWidth = w; c.strokeStyle = `rgb(255 255 255/${0.24 + w * 0.12})` }
          }
          c.stroke()
        }
        for (let i = 0; i < 15; i++) crack(roll(0, 1024), roll(0, 512), roll(0, 6), roll(12, 30), roll(1, 2.6))
        circle(c, 'rgb(18 92 112/.55)')
      }),
    },
    weather: { kind: 'snow', color: '#ffffff', n: 460, size: 0.045, fall: 0.75, drift: 0.35, lit: false },
    tick(time, dt, { lamps }) {
      clock.value = time
      gust = Math.max(0, gust - dt)
      lamps[0]!.color.copy(GREEN).lerp(VIOLET, 0.5 + 0.5 * Math.sin(time * 0.45))
      lamps[1]!.intensity = (9 + Math.sin(time * 13) * 1.2 + Math.sin(time * 7.3) * 1.2) * (1 - gust * 0.5)
      for (const { flame, halo, n } of fires) {
        flame.scale.set(1 + gust * 0.3, 1 - gust * 0.5 + Math.sin(time * 9 + n * 2) * 0.05, 1)
        flame.rotation.z = gust * 0.7
        halo.material.uniforms.tint!.value.set('#ff7a2a').multiplyScalar(0.3 + Math.sin(time * 11 + n) * 0.04 - gust * 0.15)
      }
    },
    // The wind of a good punch nearly puts the fires out.
    react(power) { gust = Math.max(gust, power * 0.8) },
  }
}
