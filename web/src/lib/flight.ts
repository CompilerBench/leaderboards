/** How long the whole way takes. */
const LENGTH = 620
/** And how long what travels is on its way. All of it is, or the dots would leave their chart. */
const WAY = 540
/** Quick to leave, gentle to arrive. Backwards it has to be the mirror image, or it would crash into the page. */
const THERE = 'cubic-bezier(.3, .1, .1, 1)'
const BACK = 'cubic-bezier(.9, 0, .7, .9)'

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
    move(el, { transform: `translate(${x}px, ${y}px) scale(${scale})`, ...look(old) }, { transform: 'none', ...look(el) })
    // A dot is one colour. On its way it turns into the logo.
    const seed = el.querySelector('.seed')
    if (seed && old.tagName === 'circle') move(seed, { opacity: 1 }, { opacity: 0 }, 140, 260)
  }
  for (const el of late) move(el, { opacity: 0 }, { opacity: 1 }, 360, 260)
  const turn = () => { for (const each of all) each.reverse() }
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
