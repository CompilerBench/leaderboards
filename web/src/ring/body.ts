import { CanvasTexture, Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, SphereGeometry, Vector3 } from 'three'
import type { BufferGeometry, Material, MeshPhysicalMaterial, Object3D, Texture } from 'three'
import { markPaint, markParts, monogram } from '../lib/mark'
import { mix, oklab } from '../lib/color'
import type { Corner, Fighter } from '../lib/types'
import type { Channel, Pose } from '../motion/clip'
import { createFlag } from './flag'
import { DEEP, createGear } from './gear'
import { join, once, scrap } from './keep'
import { paint } from './paint'
import { nextGroup, pen } from './cel'
import { createBoot, createGlove } from './kit'
import { LOOK } from './look'
import { at, limb, pillow, printed } from './shapes'
import { SOLE, createStance } from './stance'
import type { Arm, Leg } from './stance'
import { STUFF, onTop } from './stuff'

const UP = new Vector3(0, 1, 0)
const { build } = LOOK
const RAD = Math.PI / 180
/** How far a fighter turns towards the other one, so you see that it is a box. */
const TURN = 0.42
/** Dark colours get a lift, the way the stylesheet does it. */
const lift = (c: string) => (oklab(c)[0] < 0.62 ? mix(c, '#ffffff', 0.3) : c)

const box = () => once('box', () => pillow(1.24, 1.22, DEEP, 7, 4.6))
/** What takes the longest and is the same for everybody. Whoever cannot wait for all of it at once does these first, one at a time. */
export async function readyMade(pause: () => Promise<void> | void) {
  const leather = STUFF.leather('#fff')
  const look = { leather, dark: leather, pale: leather }
  for (const make of [() => createGlove(look, 1), () => createGlove(look, -1), () => createBoot(look), box]) {
    await pause()
    make()
  }
  await pause()
}

/** A box with the logo printed on it, and arms and legs. Built from the same drawing as FighterSprite. */
export function createBody(scene: Object3D, corner: Corner, fighter: Fighter, side: string, shade: Texture) {
  const way = corner ? -1 : 1
  const mark = markPaint(fighter)
  const own = lift(side)
  const mat = {
    tile: STUFF.print(mark.tile),
    limb: STUFF.cloth(own),
    glove: STUFF.leather(mix(own, '#ffffff', 0.72)),
    cuff: STUFF.rubber(mix(own, '#000000', 0.45)),
    sole: STUFF.rubber('#fbf6ee'),
  }

  // place > tilt (around the feet) > squash > spin (around the middle) > turn > the drawing
  const [root, tilt, spin, turn, rig, core] = Array.from({ length: 6 }, () => new Group()) as [Group, Group, Group, Group, Group, Group]
  root.add(tilt)
  tilt.add(spin)
  spin.position.y = 0.91
  spin.add(turn)
  turn.position.y = -0.91
  turn.add(rig, core)
  rig.scale.x = core.scale.x = way
  scene.add(root)

  const put = (to: Group, g: BufferGeometry, m: Material, p?: Vector3) => {
    const mesh = new Mesh(g, m)
    if (p) mesh.position.copy(p)
    to.add(mesh)
    return mesh
  }

  // The box. Its front is flat, and the logo is printed on it, never mirrored, or it would read backwards.
  const face = new Group()
  face.scale.x = way
  core.add(face)
  core.position.y = -build.squat
  const front = at(100, 80, DEEP / 2 + 0.004)
  put(face, box(), mat.tile, at(100, 80))
  const prints: Mesh[] = []
  const inks = markParts(fighter).map(([color], n) => STUFF.print(color, onTop(n)))
  if (fighter.logo) {
    markParts(fighter).forEach(([, path], n) => prints.push(put(face, printed(path, 0.78), inks[n]!, front)))
  } else {
    const map: CanvasTexture = paint(256, 256, (c) => {
      c.fillStyle = mark.ink
      c.font = '800 112px "Saira Variable", Saira, sans-serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(monogram(fighter.name), 128, 134)
    })
    prints.push(put(face, new PlaneGeometry(1.1, 1.1), new MeshBasicMaterial({ map, transparent: true }), front))
  }
  const wear = createGear(fighter.skin.wears, fighter.skin.color ?? side, core)
  core.add(wear.root)
  for (const c of wear.cloths) scene.add(c.mesh)

  // The limbs: joints inside joints, bending where the drawing bends.
  const stretched = new Map<Object3D, number>()
  const joints = {} as Record<'uf' | 'lf' | 'ub' | 'lb' | 'tf' | 'sf' | 'tb' | 'sb', Group>
  const bone = (a: Vector3, b: Vector3, thick: number, thin: number) => {
    const line = b.clone().sub(a)
    return limb(line.length(), thick, thin).applyQuaternion(new Quaternion().setFromUnitVectors(UP, line.normalize()))
  }
  const limbs = (upper: keyof typeof joints, lower: keyof typeof joints, a: Vector3, b: Vector3, c: Vector3, r: number) => {
    const [u, l] = [new Group(), new Group()]
    r *= build.limb
    u.position.copy(a)
    l.position.copy(b).sub(a)
    u.add(l)
    rig.add(u)
    const thigh = put(u, once(upper, () => bone(a, b, r * 1.12, r * 0.86)), mat.limb)
    const shin = put(l, once(lower, () => join([bone(b, c, r * 0.92, r * 0.8), new SphereGeometry(r * 1.02, 22, 16)])), mat.limb)
    // One line around the whole limb, and none at the joints.
    pen(u, 1, nextGroup())
    joints[upper] = u
    joints[lower] = l
    const end = c.clone().sub(b)
    const bones = [[thigh, l.position.clone().normalize(), l.position.length(), r * 0.86], [shin, end.clone().normalize(), end.length(), r * 0.8]] as const
    const knee = l.position.clone()
    return {
      l, end,
      /** Makes the bones longer and no thicker. What hangs on the end moves along and keeps its size. */
      stretch(long: number, tip: Object3D, rest: Vector3) {
        if (stretched.get(tip) === long || (long === 1 && !stretched.has(tip))) return
        stretched.set(tip, long)
        l.position.copy(knee).multiplyScalar(long)
        tip.position.copy(rest).addScaledVector(end, long - 1)
        for (const [mesh, { x, y, z }, size, cap] of bones) {
          // The round end keeps its place at the joint.
          const k = (long - 1) * size / (size + cap)
          mesh.matrixAutoUpdate = false
          mesh.matrix.set(1 + k * x * x, k * x * y, k * x * z, 0, k * x * y, 1 + k * y * y, k * y * z, 0, k * x * z, k * y * z, 1 + k * z * z, 0, 0, 0, 0, 1)
          mesh.matrixWorldNeedsUpdate = true
        }
      },
    }
  }
  const sink = build.squat * 100
  const reachers: { by: Channel; to: (long: number) => void }[] = []
  const look = { leather: mat.glove, dark: mat.cuff, pale: mat.sole }
  const fists = [
    limbs('ub', 'lb', at(47, 90 + sink, -0.06), at(24, 110 + sink, -0.02), at(12, 86 + sink, 0.06), 0.068),
    limbs('uf', 'lf', at(153, 90 + sink, 0.06), at(176, 110 + sink, 0.14), at(188, 86 + sink, 0.16), 0.068),
  ].map(({ l, end, stretch }, n) => {
    const fist = createGlove(look, n ? -1 : 1)
    fist.position.copy(end).multiplyScalar(0.92)
    fist.scale.setScalar(build.glove)
    fist.quaternion.setFromUnitVectors(UP, end.clone().normalize())
    l.add(fist)
    const rest = fist.position.clone()
    reachers.push({ by: n ? 'af' : 'ab', to: (long) => stretch(long, fist, rest) })
    return fist
  })
  const arms: Arm[] = fists.map((fist, n) => ({ upper: joints[n ? 'uf' : 'ub'], lower: joints[n ? 'lf' : 'lb'], fist }))
  const flag = createFlag()
  // On the forearm, next to the glove: a pole is no body part, and may reach the floor.
  flag.root.position.copy(fists[1]!.position)
  flag.root.quaternion.copy(fists[1]!.quaternion)
  arms[1]!.lower.add(flag.root)
  const legs = [
    limbs('tb', 'sb', at(82, 134 + sink, -0.1), at(75, 159 + sink * 0.5, -0.12), at(70, 179, -0.12), 0.076),
    limbs('tf', 'sf', at(118, 134 + sink, 0.08), at(127, 158 + sink * 0.5, 0.12), at(124, 179, 0.12), 0.076),
  ].map(({ l, end, stretch }, n): Leg => {
    const boot = createBoot(look)
    boot.position.copy(end)
    boot.scale.setScalar(build.boot)
    // Whatever its size, it stands on the floor.
    boot.position.y -= at(0, 179).y + SOLE * build.boot
    l.add(boot)
    const rest = boot.position.clone()
    reachers.push({ by: 'leg', to: (long) => stretch(long, boot, rest) })
    return { upper: joints[n ? 'tf' : 'tb'], lower: l, boot }
  })
  const stand = createStance(tilt, spin, turn, rig, core, legs, arms, { at: at(100, 80 + sink), half: new Vector3(0.62, 0.61, DEEP / 2) })
  // The dark patch right under it, which a lamp alone never gets dark enough.
  const patch = new Mesh(new PlaneGeometry(1.9, 0.95), new MeshBasicMaterial({ map: shade, color: '#05030c', transparent: true, depthWrite: false }))
  patch.rotation.x = -Math.PI / 2
  patch.renderOrder = 2
  scene.add(patch)
  root.traverse((o) => { if (o instanceof Mesh) o.castShadow = o.receiveShadow = true })
  for (const p of prints) p.castShadow = false
  const skins = [...new Set<Material>([...Object.values(mat), ...inks])] as MeshPhysicalMaterial[]
  const resting = skins.map((m) => m.color.clone())
  const lit = skins.map((m) => m.emissive.clone())
  let home = 0
  let reach = 1
  let flash = 0
  let heat = 0
  const gloves = fists.map((g) => g.scale.x)

  return {
    /** Stands at `x`. `stride` is how far one unit of the x channel goes. */
    /** Also moves a body that nobody poses again, as when the visitor asked for no motion. */
    place(x: number) {
      root.position.x += x - home
      home = x
    },
    pose(p: Pose, distance: number) {
      reach = distance
      const v = (c: Channel) => p[c] ?? 0
      root.position.set(home + v('x') * reach * way, v('y') * 0.135, v('x') > 0.2 ? 0.05 : 0)
      tilt.rotation.z = -v('lean') * way * RAD
      tilt.scale.set(Math.max(0.02, 1 + v('sx')), Math.max(0.02, 1 + v('sy')), Math.max(0.02, 1 + v('sx') * 0.7))
      spin.rotation.z = -v('rot') * way * RAD
      // Punches come from the shoulders.
      const twist = Math.max(-0.5, Math.min(0.5, (v('ub') - v('uf')) / 260))
      turn.rotation.y = (TURN + twist + v('turn') * RAD) * way
      for (const j of Object.keys(joints) as (keyof typeof joints)[]) joints[j].rotation.set(0, 0, -v(j) * RAD)
      for (const { by, to } of reachers) to(1 + v(by))
      stand({ lean: v('lean'), rot: v('rot'), high: root.position.y, way, facing: (TURN + v('turn') * RAD) * way })
      fists[1]!.scale.setScalar(gloves[1]! * (1 + v('glove')))
      const left = 1 - v('fade')
      root.visible = left > 0.02
      for (const m of skins) {
        m.transparent = left < 1
        m.opacity = left
      }
      for (const c of wear.cloths) c.mesh.visible = left > 0.5
      if (v('hue') !== heat) {
        heat = v('hue')
        skins.forEach((m, i) => m.color.copy(resting[i]!).offsetHSL(heat / 360, 0, 0))
      }
    },
    /** Gives up, or takes it back. */
    surrender: flag.raise,
    flash(power: number) { flash = Math.max(flash, power) },
    tick(time: number, dt: number) {
      flash = Math.max(0, flash - dt * 7)
      skins.forEach((m, i) => m.emissive.setScalar(flash * 0.55 / m.emissiveIntensity).add(lit[i]!))
      wear.tick(time)
      flag.tick(time, dt)
      const high = Math.max(0, root.position.y)
      patch.position.set(root.position.x, 0.012, root.position.z)
      patch.scale.setScalar(1 + high * 0.22)
      patch.material.opacity = root.visible ? 0.72 / (1 + high * 1.6) : 0
      root.updateMatrixWorld()
      for (const c of wear.cloths) c.step(dt)
    },
    settle() {
      root.updateMatrixWorld()
      for (const c of wear.cloths) c.drape()
    },
    /** Its middle, for lights and bursts. */
    chest: (to: Vector3) => to.set(root.position.x, root.position.y + tilt.position.y + 1.05 - build.squat, 0.3),
    color: new Color(own),
    boots: legs.map((l) => l.boot),
    /** What a blow is thrown with: hands first. */
    limbs: [...fists, ...legs.map((l) => l.boot)],
    /** Everything that can touch a floor. */
    parts: [core, ...legs.map((l) => l.boot), ...fists],
    drop() {
      const all: Mesh[] = [patch, ...wear.cloths.map((c) => c.mesh)]
      root.traverse((o) => { if (o instanceof Mesh) all.push(o) })
      for (const m of all) {
        m.removeFromParent()
        scrap(m.geometry)
        ;(m.material as MeshBasicMaterial).map?.dispose()
        ;(m.material as Material).dispose()
      }
      root.removeFromParent()
    },
  }
}
export type Body = ReturnType<typeof createBody>
