import type { ArenaData, Fighter } from './types'
import { BELT_VIEW, FIGHTER_VIEW } from '../ring/types'
import { aboutOf, beltsOf, find, grade, kitOf, place, reach } from './arena'
import { SHOUT, paintRadar } from './chart'
import { mix } from './color'
import { markPaint, markParts, monogram } from './mark'
import { broken } from './radar'
import type { RadarPicture } from './radar'
import { loadBooth } from './ring'
import { place as scenery } from './stills'
import { decimal, t, tongue } from './words'
import { TONGUES } from './tongues'

/**
 * A language's card as one picture, for posting somewhere. It is drawn here and not copied off the page,
 * so it looks the same on a phone, and a page opened from disk can make one too.
 */
const [W, H] = [1200, 630]
/** Twice as fine, because every site makes pictures smaller. */
const FINE = 2
export const BODY = '"Chakra Petch", "Avenir Next", "Segoe UI", system-ui, sans-serif'
export const FACES = [`italic 900 40px ${SHOUT}`, `800 20px ${SHOUT}`, `500 16px ${BODY}`, `700 16px ${BODY}`]
const [INK, SOFT, GOLD] = ['#fff', '#cfcad8', '#ffd977']
/** Where the moves begin, and the margin on the left and right. */
const [SHELF, EDGE] = [442, 32]

/** Text in lines that fit. It breaks where the reader's language does, and what is left over ends in dots. */
export function wrap(c: Pick<CanvasRenderingContext2D, 'measureText'>, text: string, width: number, most: number): string[] {
  const words: string[] = []
  const web = TONGUES.find((l) => l.code === tongue.value)?.web
  for (const { segment, isWordLike } of new Intl.Segmenter(web, { granularity: 'word' }).segment(text)) {
    const last = words.at(-1)
    // Spaces and full stops stay with the word in front of them, an opening bracket with the one after it.
    const opens = !isWordLike && !!segment.trim() && /\s$/.test(last ?? '')
    if (last === undefined || !/[\p{Ps}\p{Pi}]$/u.test(last) && (isWordLike || opens)) words.push(segment)
    else words[words.length - 1] += segment
  }
  const fits = (s: string) => c.measureText(s.trimEnd()).width <= width
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    if (line && !fits(line + word)) {
      lines.push(line.trimEnd())
      line = ''
    }
    line += word
  }
  lines.push(line.trimEnd())
  if (lines.length > most) {
    let last = lines[most - 1]!
    while (last && !fits(`${last}…`)) last = last.slice(0, -1)
    lines.splice(most - 1, Infinity, `${last.trimEnd()}…`)
  }
  return lines
}

/** Sets the font as big as asked, or smaller when the text is too long. */
export function fit(c: CanvasRenderingContext2D, text: string, width: number, size: number, font: (size: number) => string) {
  c.font = font(size)
  const wide = c.measureText(text).width
  if (wide > width) c.font = font(Math.floor(size * width / wide))
}

/** One line about a model of the photo studio: how big, and what to take. */
export async function shoot(make: (booth: NonNullable<Awaited<ReturnType<typeof loadBooth>>>) => { draw(to: HTMLCanvasElement): void; drop(): void }, w: number, h: number, fine = FINE) {
  const booth = await loadBooth()
  if (!booth) return null
  const shot = Object.assign(document.createElement('canvas'), { width: Math.round(w * fine), height: Math.round(h * fine) })
  const model = make(booth)
  model.draw(shot)
  model.drop()
  return shot
}

export function logo(c: CanvasRenderingContext2D, f: Fighter, x: number, y: number, size: number) {
  const { tile, ink } = markPaint(f)
  c.save()
  c.translate(x, y)
  c.scale(size / 48, size / 48)
  c.fillStyle = tile
  c.beginPath()
  c.roundRect(0, 0, 48, 48, 11)
  c.fill()
  if (f.logo) {
    c.translate(9, 9)
    c.scale(1.25, 1.25)
    for (const [color, path] of markParts(f)) {
      c.fillStyle = color
      c.fill(new Path2D(path), 'evenodd')
    }
  } else {
    c.fillStyle = ink
    c.font = `800 20px ${SHOUT}`
    c.textAlign = 'center'
    c.fillText(monogram(f.name), 24, 32)
  }
  c.restore()
}

/** The address of this site, if it has one that somebody else can open. */
export function address({ protocol, hostname, host, pathname }: Pick<Location, 'protocol' | 'hostname' | 'host' | 'pathname'>): string {
  if (!protocol.startsWith('http') || /^(localhost|127\.|\[)/.test(hostname)) return ''
  return (host + pathname).replace(/(index\.html)?$/, '').replace(/\/$/, '')
}

/** Its six stats the way a picture shows them: the shape, whose belt it is, and the grades. */
export function shape(data: ArenaData, me: Fighter): [RadarPicture, { grades: string[] }] {
  const reaches = data.axes.map((_, i) => reach(data, me.loads?.[i], i))
  return [{
    shapes: [reaches], colors: [me.color], leads: data.axes.map((_, i) => (find(data, data.holders[i] ?? '')?.id === me.id ? 'p1' : '')),
    now: null, turn: 0, glow: 0, axes: data.axes.map(({ id }) => ({ id, label: t(`axis.${id}`) })),
  }, { grades: data.axes.map((_, i) => (typeof me.loads?.[i] === 'number' ? grade(reaches[i]!) : '')) }]
}

export async function poster(data: ArenaData, me: Fighter, stage: number): Promise<HTMLCanvasElement> {
  const canvas = Object.assign(document.createElement('canvas'), { width: W * FINE, height: H * FINE })
  const c = canvas.getContext('2d')
  if (!c) throw new Error('No canvas.')
  const belts = beltsOf(data, me)
  const view = (v: typeof FIGHTER_VIEW) => (v.top - v.bottom) / (v.right - v.left)
  const [tall, wide] = [490 * view(FIGHTER_VIEW), 490]
  const [room, body, gold] = await Promise.all([
    scenery(stage, 1180, 440),
    shoot((b) => b.fighter(me, me.color), wide, tall),
    belts.length ? shoot((b) => b.belt({ holder: me, rivals: [] }), 90, 90 * view(BELT_VIEW)) : null,
    ...FACES.map((face) => document.fonts?.load(face).catch(() => null)),
  ])
  c.scale(FINE, FINE)
  c.textBaseline = 'alphabetic'

  // The floor of the page, the place, and the corner's own colour cutting through it.
  const dark = mix('#100d1a', me.color, 0.26)
  c.fillStyle = dark
  c.fillRect(0, 0, W, H)
  const slope = (x: number) => { c.lineTo(x + 40, 0); c.lineTo(x - 40, SHELF) }
  c.save()
  c.beginPath()
  c.moveTo(0, SHELF)
  c.lineTo(0, 0)
  slope(384)
  c.clip()
  const [shot] = (room ?? []) as HTMLCanvasElement[]
  if (shot) {
    const zoom = SHELF / shot.height
    c.drawImage(shot, 0, 0, shot.width * zoom, SHELF)
  } else {
    const sky = c.createLinearGradient(0, 0, 0, SHELF)
    sky.addColorStop(0, '#2a2145')
    sky.addColorStop(1, mix('#100d1a', me.color, 0.5))
    c.fillStyle = sky
    c.fillRect(0, 0, 460, SHELF)
  }
  c.restore()
  c.fillStyle = mix('#0f0c18', me.color, 0.58)
  c.beginPath()
  c.moveTo(344, SHELF)
  c.lineTo(424, 0)
  c.lineTo(436, 0)
  c.lineTo(356, SHELF)
  c.fill()
  if (body) {
    c.fillStyle = 'rgb(6 5 12/.5)'
    c.filter = 'blur(6px)'
    c.beginPath()
    c.ellipse(190, 404, 96, 10, 0, 0, Math.PI * 2)
    c.fill()
    c.filter = 'none'
    c.drawImage(body as HTMLCanvasElement, 190 - wide / 2, 404 + tall * FIGHTER_VIEW.bottom / (FIGHTER_VIEW.top - FIGHTER_VIEW.bottom) * -1 - tall, wide, tall)
  } else logo(c, me, 90, 130, 200)

  // Where it came from.
  c.save()
  c.shadowColor = 'rgb(8 6 14/.9)'
  c.shadowBlur = 12 * FINE
  c.font = `italic 900 27px ${SHOUT}`
  c.fillStyle = INK
  c.fillText('COMPILER', EDGE, 50)
  const brand = c.measureText('COMPILER').width
  c.fillStyle = '#b794ff'
  c.fillText('BENCH', EDGE + brand, 50)
  const site = address(window.location)
  fit(c, site, 340, 15, (size) => `700 ${size}px ${BODY}`)
  c.fillStyle = INK
  c.fillText(site, EDGE, 73)
  c.restore()

  // Who it is, all of it halfway up.
  const [x, room4] = [438, 288]
  const rank = data.ladder.find((r) => r.id === me.lang)
  const spot = place(data, me)
  c.font = `500 16px ${BODY}`
  const about = wrap(c, aboutOf(me), room4, belts.length > 3 ? 2 : 4)
  const name = me.name.toUpperCase()
  fit(c, name, room4, 84, (size) => `italic 900 ${size}px ${SHOUT}`)
  const [titled, title] = [c.font, parseInt(c.font.replace(/^\D*900 /, ''), 10) * 0.78]
  const shelves = Math.ceil(belts.length / 3)
  let y = 31 + (SHELF - (45 + title + 14 + about.length * 21 + 94 + shelves * 74)) / 2
  c.fillStyle = GOLD
  c.font = `italic 900 34px ${SHOUT}`
  const standing = spot ? `#${spot}` : t('page.unranked')
  c.fillText(standing, x, y)
  logo(c, me, x + c.measureText(standing).width + 16, y - 31, 38)
  c.font = titled
  y += 14 + title
  c.fillStyle = mix('#000000', me.color, 0.55)
  c.fillText(name, x, y + 5)
  c.fillStyle = mix('#ffffff', me.color, 0.55)
  c.fillText(name, x, y)
  c.fillStyle = SOFT
  c.font = `500 16px ${BODY}`
  y += 14
  for (const line of about) c.fillText(line, x, (y += 21))

  if (rank && me.loads) {
    y += 72
    c.fillStyle = INK
    c.font = `900 60px ${SHOUT}`
    const score = decimal(me.skin.score ?? 0, 1)
    c.fillText(score, x - 2, y)
    const far = c.measureText(score).width
    c.fillStyle = SOFT
    c.font = `700 14px ${BODY}`
    c.fillText(t('rank.score'), x, y + 22)
    if (rank.skin === me.id) {
      const [from, long] = [x + far + 20, room4 - far - 20]
      const bouts = record(rank)
      const each = (long + 3) / bouts.length
      bouts.forEach((how, i) => {
        c.fillStyle = { won: mix('#ffffff', me.color, 0.7), drawn: '#8d86a3', lost: 'rgb(255 255 255/.16)' }[how]
        c.beginPath()
        c.roundRect(from + each * i, y - 24, each - 3, 24, 2)
        c.fill()
      })
      c.fillStyle = SOFT
      const told = tally(rank).map(([key, n]) => `${n} ${t(key)}`).join('  ')
      fit(c, told, long, 14, (size) => `700 ${size}px ${BODY}`)
      c.fillText(told, from, y + 22)
    }
    y += 22
  } else {
    y += 16
    c.font = `700 16px ${BODY}`
    c.fillStyle = INK
    for (const line of wrap(c, t('page.nobouts'), room4, 3)) c.fillText(line, x, (y += 21))
  }

  c.textAlign = 'center'
  belts.forEach(({ axis }, n) => {
    const each = room4 / 3
    const [at, from] = [x + each * (n % 3 + 0.5), y + 14 + Math.floor(n / 3) * 74]
    if (gold) c.drawImage(gold as HTMLCanvasElement, at - 38, from, 76, 76 * view(BELT_VIEW))
    c.fillStyle = INK
    c.font = `800 11px ${SHOUT}`
    wrap(c, t(`axis.${axis.id}.belt`).toUpperCase(), each - 6, 2).forEach((line, l) => c.fillText(line, at, from + 50 + l * 12))
  })
  c.textAlign = 'left'

  // Its shape, as big as the names around it allow, halfway up as well.
  const stats = shape(data, me)
  const labels = stats[0].axes.map(({ label }) => label)
  c.font = `800 19px ${SHOUT}`
  const [left, right] = [[4, 5], [1, 2]].map((side) => 190 + Math.max(...side.flatMap((i) => broken(labels[i]!, true).map((line) => c.measureText(line).width)))) as [number, number]
  const [from, to] = [x + room4 + 12, W - 20]
  const zoom = Math.min(0.9, (to - from) / (left + right))
  c.save()
  c.translate((from + to + (left - right) * zoom) / 2, SHELF / 2)
  c.scale(zoom, zoom)
  paintRadar(c, ...stats)
  c.restore()

  // What it throws.
  c.fillStyle = 'rgb(8 6 14/.5)'
  c.fillRect(0, SHELF, W, H - SHELF)
  c.fillStyle = mix('#0f0c18', me.color, 0.58)
  c.fillRect(0, SHELF, W, 2)
  const kit = kitOf(me)
  const across = kit.length <= 3 ? kit.length : Math.ceil(kit.length / 2)
  const [high, gap] = [70, 12]
  const long = (W - EDGE * 2 - gap * (across - 1)) / across
  const rows = Math.ceil(kit.length / across)
  const top = SHELF + (H - SHELF - rows * (high + gap) + gap) / 2 + 1
  kit.forEach((m, n) => {
    c.save()
    c.translate(EDGE + (n % across) * (long + gap), top + Math.floor(n / across) * (high + gap))
    c.fillStyle = mix('#1b1726', me.color, 0.12)
    c.strokeStyle = 'rgb(255 255 255/.14)'
    c.lineWidth = 1
    c.beginPath()
    c.roundRect(0, 0, long, high, 10)
    c.fill()
    c.stroke()
    c.fillStyle = INK
    fit(c, m.name, long - 78, 20, (size) => `800 ${size}px ${SHOUT}`)
    c.fillText(m.name, 62, 32)
    c.fillStyle = SOFT
    fit(c, m.feature, long - 78, 14.5, (size) => `500 ${size}px ${BODY}`)
    c.fillText(m.feature, 62, 53)
    c.translate(16, 19)
    c.scale(32 / 24, 32 / 24)
    c.strokeStyle = mix('#ffffff', me.color, 0.7)
    c.lineWidth = 2
    c.lineCap = c.lineJoin = 'round'
    c.stroke(new Path2D(m.icon))
    c.restore()
  })
  return canvas
}

/** Its bouts, best first, one word each. */
export const record = ({ wins, draws, losses }: { wins: number; draws: number; losses: number }) =>
  [...Array<'won'>(wins).fill('won'), ...Array<'drawn'>(draws).fill('drawn'), ...Array<'lost'>(losses).fill('lost')]
/** The same in numbers. Most languages never draw, so then nobody has to read it. */
export const tally = ({ wins, draws, losses }: { wins: number; draws: number; losses: number }) =>
  ([['page.won', wins], ['page.lost', losses], ['page.drawn', draws]] as const).filter(([key, n]) => n || key !== 'page.drawn')

/** Hands the picture over: a phone asks which app gets it, everything else saves the file. False means it could not be made. */
export async function deliver(canvas: HTMLCanvasElement, name: string): Promise<'saved' | 'shared' | null> {
  const blob = await new Promise<Blob | null>((done) => { canvas.toBlob(done, 'image/png') })
  if (!blob) return null
  const files = [new File([blob], name, { type: 'image/png' })]
  if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files })
      return 'shared'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'shared' // They looked and changed their mind.
    }
  }
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name })
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
  return 'saved'
}
