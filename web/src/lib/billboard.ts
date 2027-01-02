import { FIGHTER_VIEW } from '../ring/types'
import { SHOUT, paintRadar } from './chart'
import { mix } from './color'
import { STAGES } from './places'
import { BODY, FACES, fit, logo, shape as stats, shoot } from './poster'
import { place } from './stills'
import type { ArenaData, Fighter } from './types'
import { t } from './words'

/**
 * What other sites show for a link to a language: its fighter, its name and a dare. web/pictures.mjs takes one of each
 * shape when the site is built. The wide one is for its page, so it has the radar and the grades too, once it was
 * measured. There is no rank on it, because other languages change that one.
 */
export const SHAPES = { wide: [1200, 630], square: [800, 800] } as const
export type Shape = keyof typeof SHAPES

/** Every language has a stage it is always pictured on. */
export const home = (lang: string) => [...lang].reduce((sum, c) => sum + c.charCodeAt(0), 0) % STAGES.length

/** The last one photographed. Both shapes show the same picture of it. */
let last: { id: string; body: ReturnType<typeof shoot> } | null = null
const VIEW = (FIGHTER_VIEW.top - FIGHTER_VIEW.bottom) / (FIGHTER_VIEW.right - FIGHTER_VIEW.left)
const LARGE = 860
function photo(me: Fighter) {
  if (last?.id !== me.id) last = { id: me.id, body: shoot((b) => b.fighter(me, me.color), LARGE, LARGE * VIEW, 1) }
  return last.body
}

/** Where it fights and who it is, in the corner above the fighter. */
function title(c: CanvasRenderingContext2D, me: Fighter, left: number, room: number) {
  c.save()
  c.shadowColor = 'rgb(8 6 14/.8)'
  c.shadowBlur = 14
  c.font = `italic 900 34px ${SHOUT}`
  c.fillStyle = '#fff'
  c.fillText('COMPILER', left, 62)
  c.fillStyle = '#b794ff'
  c.fillText('BENCH', left + c.measureText('COMPILER').width, 62)
  const name = me.name.toUpperCase()
  fit(c, name, room, 132, (s) => `italic 900 ${s}px ${SHOUT}`)
  const line = 82 + parseInt(c.font.replace(/^\D*900 /, ''), 10) * 0.74
  c.fillStyle = mix('#000000', me.color, 0.55)
  c.fillText(name, left, line + 6)
  c.fillStyle = mix('#ffffff', me.color, 0.35)
  c.fillText(name, left, line)
  c.restore()
}

export async function billboard(data: ArenaData, me: Fighter, shape: Shape): Promise<HTMLCanvasElement> {
  const [w, h] = SHAPES[shape]
  const wide = shape === 'wide'
  /** The fighter moves over for its radar. */
  const rated = wide && !!me.loads
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h })
  const c = canvas.getContext('2d')
  if (!c) throw new Error('No canvas.')
  // Where it stands, and how wide its picture is. Gloves and wings may leave the frame, the cube may not.
  const [x, floor, size] = rated ? [292, 604, 690] : wide ? [894, 572, LARGE] : [400, 754, 710]
  const tall = size * VIEW
  const [room, body] = await Promise.all([
    place(home(me.lang), w, h),
    photo(me),
    ...FACES.map((face) => document.fonts?.load(face).catch(() => null)),
  ])
  // A flat drawing would look like a mistake next to the others, so then there is no picture at all.
  const [shot] = room ?? []
  if (!shot || !body) throw new Error('This browser has no 3D.')
  c.drawImage(shot, 0, 0, w, h)

  // Its own colour behind it, and a dark side for the words.
  const glow = c.createRadialGradient(x, floor - size * 0.26, 0, x, floor - size * 0.26, size * 0.56)
  const light = mix('#ffffff', me.color, 0.7)
  glow.addColorStop(0, `${light}99`)
  glow.addColorStop(1, `${light}00`)
  c.fillStyle = glow
  c.fillRect(0, 0, w, h)
  const shade = rated ? c.createLinearGradient(w, 0, 300, 0) : wide ? c.createLinearGradient(0, 0, 760, 0) : c.createLinearGradient(0, 0, 0, 400)
  shade.addColorStop(0, 'rgb(9 6 16/.86)')
  shade.addColorStop(0.55, `rgb(9 6 16/${rated ? 0.72 : 0.6})`)
  shade.addColorStop(1, 'rgb(9 6 16/0)')
  c.fillStyle = shade
  c.fillRect(0, 0, w, h)
  if (rated) {
    // And one from above, for its name.
    const top = c.createLinearGradient(0, 0, 0, 250)
    top.addColorStop(0, 'rgb(9 6 16/.8)')
    top.addColorStop(1, 'rgb(9 6 16/0)')
    c.fillStyle = top
    c.fillRect(0, 0, w, h)
  }
  c.fillStyle = 'rgb(6 5 12/.55)'
  c.filter = 'blur(9px)'
  c.beginPath()
  c.ellipse(x, floor, size * 0.2, size * 0.022, 0, 0, Math.PI * 2)
  c.fill()
  c.filter = 'none'
  if (rated) title(c, me, 48, 510)
  c.drawImage(body, x - size / 2, floor - tall * FIGHTER_VIEW.top / (FIGHTER_VIEW.top - FIGHTER_VIEW.bottom), size, tall)

  if (rated) {
    // As big as the height allows, because a post shows it at less than half its size.
    c.save()
    c.translate(858, 298)
    c.scale(1.1, 1.1)
    const [picture, { grades }] = stats(data, me)
    paintRadar(c, picture, { grades, words: 1.24 })
    c.restore()
    c.textBaseline = 'alphabetic'
    c.textAlign = 'center'
    c.fillStyle = '#fff'
    fit(c, t('picture.dare'), 560, 34, (s) => `700 ${s}px ${BODY}`)
    c.fillText(t('picture.dare'), 858, 603)
    return canvas
  }

  // Who it is.
  c.textBaseline = 'alphabetic'
  c.shadowColor = 'rgb(8 6 14/.8)'
  c.shadowBlur = 14
  c.textAlign = wide ? 'left' : 'center'
  const [left, room4] = wide ? [56, 530] : [400, 700]
  const name = me.name.toUpperCase()
  fit(c, name, room4, wide ? 176 : 138, (s) => `italic 900 ${s}px ${SHOUT}`)
  const high = parseInt(c.font.replace(/^\D*900 /, ''), 10)
  const line = wide ? 340 + high * 0.28 : 198
  c.fillStyle = mix('#000000', me.color, 0.55)
  c.fillText(name, left, line + high * 0.05)
  c.fillStyle = mix('#ffffff', me.color, 0.35)
  c.fillText(name, left, line)
  c.fillStyle = '#fff'
  fit(c, t('picture.dare'), room4, wide ? 38 : 34, (s) => `700 ${s}px ${BODY}`)
  c.fillText(t('picture.dare'), left, line + (wide ? 62 : 46))

  // Where it fights.
  c.font = `italic 900 ${wide ? 42 : 46}px ${SHOUT}`
  const [one, two] = ['COMPILER', 'BENCH']
  const top = wide ? 84 : 72
  const from = wide ? left : left - c.measureText(one + two).width / 2
  c.textAlign = 'left'
  c.fillText(one, from, top)
  c.fillStyle = '#b794ff'
  c.fillText(two, from + c.measureText(one).width, top)
  c.shadowColor = 'transparent'
  if (wide) logo(c, me, left, h - 56 - 76, 76)
  return canvas
}
