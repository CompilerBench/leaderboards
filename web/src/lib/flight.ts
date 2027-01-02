/** First the window and everything in it go to their places. */
const WAY = 440
/** They slow down so gently that they look settled by now. Waiting for the rest would feel like a pause. */
const SETTLED = 270
/** Then the dots turn into logos, one after the other, from the frontier at the top right to the origin, */
const WAVE = 340
/** and each one takes this long. */
const POP = 300
const LENGTH = SETTLED + WAVE + POP
/** Going back is no news, so it is quicker. */
const HURRY = 1.7
/** Quick to leave, gentle to arrive. Backwards it has to be the mirror image, or it would crash into the page. */
const THERE = 'cubic-bezier(.3, .1, .1, 1)'
const BACK = 'cubic-bezier(.9, 0, .7, .9)'
const BOUNCE = 'cubic-bezier(.2, 1.5, .4, 1)'

export interface Flight {
  /** Resolves when it has arrived, at whichever end. */
  landed: Promise<unknown>
  /** Goes back from wherever it is. */
  turn: () => void
  /** Puts everything down where it belongs. */
  end: () => void
}

const shared = (root: Element, not?: Element) => [...root.querySelectorAll<HTMLElement | SVGGraphicsElement>('[data-share]')].filter((el) => !not?.contains(el))
/** Can this card fly? It has to have something in common with the window. */
export const flies = (card: HTMLElement, sheet: HTMLElement) => 'animate' in sheet && shared(card, sheet).length > 0

/** When it is whose turn, from 0 to 1. Whoever is closest to the frontier comes first, and whoever is closest to the origin comes last. */
function wave(dots: Element[]): (el: Element) => number {
  const boxes = new Map(dots.map((el) => [el, el.getBoundingClientRect()]))
  const range = (of: (r: DOMRect) => number) => {
    const all = [...boxes.values()].map(of)
    const [low, high] = [Math.min(...all), Math.max(...all)]
    return (r: DOMRect) => (of(r) - low) / (high - low || 1)
  }
  const [left, down] = [range((r) => -r.left), range((r) => r.top)]
  const last = range((r) => left(r) + down(r))
  return (el) => last(boxes.get(el)!)
}

/**
 * A card turns into a window, one part at a time. Parts with the same data-share travel from their place on the card to their place in the window.
 * What only the window has comes in at the end. The window has to be open already. `back` starts at the window instead.
 */
export function fly(card: HTMLElement, sheet: HTMLElement, back = false): Flight {
  const inner = sheet.firstElementChild as HTMLElement
  const scrolled = sheet.scrollTop
  // A window that flies can't cut anything off, so it can't scroll either. It looks as if nobody had touched it.
  sheet.classList.add('flying')
  if (scrolled) inner.style.transform = `translateY(${-scrolled}px)`
  const all: Animation[] = []
  const easing = back ? BACK : THERE
  /** They all end together, so that turning round halfway keeps them in step. */
  const move = (el: Element, from: Keyframe, to: Keyframe, delay = 0, duration = WAY, more: KeyframeAnimationOptions = {}) => {
    all.push(el.animate([from, to], { delay, duration, endDelay: LENGTH - delay - duration, fill: 'both', easing, ...more }))
  }

  const [a, b] = [card.getBoundingClientRect(), sheet.getBoundingClientRect()]
  const plate = document.createElement('div')
  plate.className = 'flight-plate'
  sheet.prepend(plate)
  const box = (r: DOMRect): Keyframe => ({ left: `${r.left - b.left}px`, top: `${r.top - b.top}px`, width: `${r.width}px`, height: `${r.height}px` })
  move(plate, box(a), box(b))
  move(sheet, { opacity: 0 }, { opacity: 1 }, 0, 360, { pseudoElement: '::backdrop' })

  // The last one with a name wins: on a card that is the logo, not the dot below it.
  const before = new Map(shared(card, sheet).map((el) => [el.dataset.share!, el]))
  const late: Element[] = [...sheet.querySelectorAll('[data-late]')]
  // Who is a logo already doesn't have to become one, so the first dot turns at once.
  const queue = wave(shared(sheet).filter((el) => before.get(el.dataset.share!)?.tagName === 'circle'))
  for (const el of shared(sheet)) {
    const old = before.get(el.dataset.share!)
    if (!old) {
      late.push(el)
      continue
    }
    const chip = el.querySelector(':scope > rect')
    const [from, to] = [(old.querySelector(':scope > rect') ?? old).getBoundingClientRect(), (chip ?? el).getBoundingClientRect()]
    const svg = (el as SVGElement).ownerSVGElement
    const unit = svg?.getScreenCTM()?.a ?? 1
    // A chip is drawn around its middle, everything else from its corner.
    const half = chip ? 0.5 : 0
    const x = (from.left + from.width * half - to.left - to.width * half) / unit
    const size = svg ? from.height / (to.height || 1) : Number.parseFloat(getComputedStyle(old).fontSize) / Number.parseFloat(getComputedStyle(el).fontSize)
    // Letters have air above and below, and not the same amount everywhere. Their middles match.
    const y = (svg ? from.top + from.height * half - to.top - to.height * half : from.top + from.height / 2 - to.top - to.height * size / 2) / unit
    const scale = el.tagName === 'path' ? `${from.width / (to.width || 1)}, ${size}` : String(size)
    const look = (node: Element): Keyframe => (svg ? {} : { color: getComputedStyle(node).color })
    const start = { transform: `translate(${x}px, ${y}px) scale(${scale})`, ...look(old) }
    const seed = el.querySelector('.seed')
    if (!svg || !seed || old.tagName !== 'circle') {
      move(el, start, { transform: 'none', ...look(el) })
      continue
    }
    // A dot travels as a dot, to the exact point it stands for. When the wave gets there, it becomes a logo and finds itself some room.
    // The two are apart, `translate` and `transform`, because the first dots turn while the last of the way is still to go.
    const turnAt = SETTLED + WAVE * queue(el)
    const [dx, dy] = el.dataset.point!.split(' ').map(Number) as [number, number]
    move(el, { translate: `${x - dx}px ${y - dy}px` }, { translate: '0px 0px' })
    move(el, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: 'none' }, turnAt, POP, { easing: back ? 'ease-in' : BOUNCE })
    move(seed, { opacity: 1 }, { opacity: 0 }, turnAt, POP * .6, { easing: 'linear' })
  }
  for (const el of late) move(el, { opacity: 0 }, { opacity: 1 }, el.getAttribute('data-late') === 'last' ? SETTLED + WAVE : SETTLED, 260)
  let way = 1
  const turn = () => {
    way = way > 0 ? -HURRY : 1
    for (const each of all) {
      each.playbackRate = way
      each.play() // from the end, if it hasn't left yet
    }
  }
  if (back) turn()
  return {
    landed: Promise.allSettled(all.map((each) => each.finished)),
    turn,
    end() {
      for (const each of all) each.cancel()
      plate.remove()
      inner.style.transform = ''
      sheet.classList.remove('flying')
      sheet.scrollTop = scrolled
    },
  }
}
