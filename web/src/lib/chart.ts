import { lift, rgb } from './color'
import { GLOW, GLYPHS, RADIUS, SPREAD, along, broken, outline, point, slice } from './radar'
import type { RadarPicture } from './radar'

/** The six stats as one picture around the middle, as big as the one on the page. The 3D stage and the posters use it. */
export const [WIDE, TALL] = [620, 480]
export const SHOUT = 'Saira, "Avenir Next", "Segoe UI", system-ui, sans-serif'
const ring = (list: string) => new Path2D(`M${list.replaceAll(' ', 'L')}Z`)
const BADGE = 'M0-17 14.700-8.500V8.500L0 17-14.700 8.500V-8.500Z'

/** `lamp` is the colour of the light on one stat. A poster has no light, and shows grades. `words` makes the names and grades bigger, for a picture that will be shown small. */
export function paintRadar(c: CanvasRenderingContext2D, { shapes, colors, leads, now, turn, glow, axes }: RadarPicture, { lamp = '#b7a9e6', grades = [], words = 1 }: { lamp?: string; grades?: string[]; words?: number }) {
  const HEX = ring(outline(Array<number>(6).fill(1)))
  const badge = new Path2D(BADGE)
  c.lineJoin = c.lineCap = 'round'
  const tint = (who: string) => (who === 'p1' ? colors[0] : who === 'p2' ? colors[1] : null)

  c.strokeStyle = '#b9a8f5'
  c.globalAlpha = 0.75
  c.lineWidth = 7
  c.setLineDash([3, 15])
  c.beginPath()
  c.arc(0, 0, 172, 0, Math.PI * 2)
  c.stroke()
  c.setLineDash([])

  const core = c.createRadialGradient(0, 0, 0, 0, 0, RADIUS)
  core.addColorStop(0, '#4b3d80')
  core.addColorStop(0.6, '#241c42')
  core.addColorStop(1, '#120d1f')
  c.fillStyle = core
  c.globalAlpha = 0.8
  c.fill(HEX)
  c.strokeStyle = '#b5a7e6'
  c.globalAlpha = 0.24
  c.lineWidth = 1.2
  for (const r of [0.25, 0.5, 0.75]) c.stroke(ring(outline(axes.map(() => r))))
  c.stroke(new Path2D(axes.map((_, i) => `M0 0L${point(i, 1).join(' ')}`).join('')))

  if (glow > 0) {
    const light = c.createRadialGradient(0, 0, 0, 0, 0, RADIUS)
    const [r, g, b] = rgb(lamp)
    light.addColorStop(0, `rgb(${r} ${g} ${b}/0)`)
    light.addColorStop(1, `rgb(${r} ${g} ${b}/.2)`)
    c.save()
    c.clip(HEX)
    c.rotate(turn * Math.PI / 180)
    c.fillStyle = light
    c.globalAlpha = glow
    for (const s of SPREAD) c.fill(new Path2D(slice(-s, s)))
    c.restore()
  }

  const sheen = c.createLinearGradient(-50, -RADIUS, 50, RADIUS)
  sheen.addColorStop(0, 'rgb(255 255 255/.85)')
  sheen.addColorStop(0.45, 'rgb(143 127 206/.5)')
  sheen.addColorStop(1, 'rgb(207 196 245/.75)')
  c.strokeStyle = sheen
  c.globalAlpha = 1
  c.lineWidth = 2.2
  c.stroke(HEX)

  for (const n of shapes.map((_, i) => shapes.length - 1 - i)) {
    const own = colors[n]!
    const shape = ring(outline(shapes[n]!))
    const [r, g, b] = rgb(own)
    const body = c.createRadialGradient(0, 0, 0, 0, 0, RADIUS)
    body.addColorStop(0, `rgb(${r} ${g} ${b}/.06)`)
    body.addColorStop(0.55, `rgb(${r} ${g} ${b}/.2)`)
    body.addColorStop(1, `rgb(${r} ${g} ${b}/.5)`)
    c.fillStyle = body
    c.fill(shape)
    c.strokeStyle = own
    for (const [w, o] of GLOW) {
      c.lineWidth = w
      c.globalAlpha = o
      c.stroke(shape)
    }
    const edge = c.createLinearGradient(-90, -RADIUS, 90, RADIUS)
    edge.addColorStop(0, lift(own, 0.55))
    edge.addColorStop(0.5, own)
    edge.addColorStop(1, lift(own, 0.55))
    c.strokeStyle = edge
    c.lineWidth = 3.2
    c.globalAlpha = 1
    c.stroke(shape)
    if (!glow || !shapes[n]!.some(Boolean)) continue
    const [x, y] = point(turn / 60, along(shapes[n]!, turn))
    const orb = c.createRadialGradient(x, y, 0, x, y, 26)
    orb.addColorStop(0, '#fff')
    orb.addColorStop(0.3, `rgb(${r} ${g} ${b}/.75)`)
    orb.addColorStop(1, `rgb(${r} ${g} ${b}/0)`)
    c.globalAlpha = glow
    c.fillStyle = orb
    c.beginPath()
    c.arc(x, y, 26, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#fff'
    c.beginPath()
    c.arc(x, y, 7, 0, Math.PI * 2)
    c.fill()
    c.globalAlpha = 1
  }

  axes.forEach(({ id, label }, i) => {
    const [x, y] = point(i, 1.17)
    const side = i % 3 === 0 ? 0 : i < 3 ? 1 : -1
    const lit = now === i
    c.save()
    c.translate(x, y)
    c.save()
    if (lit) c.scale(1.3, 1.3)
    const own = tint(leads[i]!) ?? '#8d86a3'
    c.fillStyle = lit ? own : '#1c1630'
    c.fill(badge)
    c.strokeStyle = own
    c.lineWidth = 2.5
    c.stroke(badge)
    c.translate(-9, -9)
    c.scale(0.75, 0.75)
    c.strokeStyle = lit ? '#120e1d' : '#f3effc'
    c.lineWidth = 2.2
    c.stroke(new Path2D(GLYPHS[id] ?? 'M12 9A3 3 0 1 0 12 15 3 3 0 0 0 12 9'))
    c.restore()
    c.scale(words, words)
    c.font = `800 19px ${SHOUT}`
    c.textAlign = side ? (side > 0 ? 'left' : 'right') : 'center'
    c.fillStyle = '#fff'
    c.strokeStyle = '#120d1f'
    c.lineWidth = 6
    broken(label, side !== 0).forEach((line, l) => {
      const at = [side * 25, (side ? 6 : i ? 36 : -25) + l * 20] as const
      c.strokeText(line, ...at)
      c.fillText(line, ...at)
    })
    if (grades[i]) {
      // Under its name, or next to the badge at the top and the bottom.
      c.font = `italic 900 34px ${SHOUT}`
      c.textAlign = side < 0 ? 'right' : 'left'
      c.fillStyle = leads[i] ? '#ffd977' : '#fff'
      const at = [side * 25 || 24, (side ? 38 : 12) + (broken(label, side !== 0).length - 1) * 20] as const
      c.strokeText(grades[i]!, ...at)
      c.fillText(grades[i]!, ...at)
    }
    c.restore()
  })
}
