import type { Throw } from '../motion/ultimate'

/** The pieces a page falls into, from the biggest idea down. Where one is listed, nothing inside it is. */
const PIECES = '[data-piece],.bar,.marquee,.show>:not(.stage,.controls),.controls>button,.stages>button,.ranks h2,.ranks .go,.shelf-title,.belts>*,.shelf>*,.fine,.ranks li,.ranks>*'
const MOST = 70

/** Every piece that can be seen right now. */
export function pieces(root: ParentNode = document): { el: HTMLElement; box: DOMRect }[] {
  const all = [...root.querySelectorAll<HTMLElement>(PIECES)].filter((el) => !el.querySelector('li') || !el.closest('.ranks'))
  return all.map((el) => ({ el, box: el.getBoundingClientRect() }))
    .filter(({ box }) => box.width > 0 && box.bottom > -40 && box.top < window.innerHeight + 40 && box.right > 0 && box.left < window.innerWidth)
    .slice(0, MOST)
}

/**
 * Moves real pieces of the page with animations of their own. No style, class or attribute of an element changes, so there is nothing to put back:
 * once an animation has ended or has been cancelled, the page is exactly what it was.
 */
export function createThrower() {
  const running = new Set<Animation>()
  function play(el: HTMLElement, { frames, delay, ms }: Throw) {
    if (typeof el.animate !== 'function') return
    // Added to whatever the element does by itself, such as growing under the pointer.
    const a = el.animate(frames, { duration: ms, delay, easing: 'ease-out', composite: 'add' })
    running.add(a)
    const gone = () => { running.delete(a) }
    a.addEventListener('finish', gone)
    a.addEventListener('cancel', gone)
  }
  function stop() {
    for (const a of running) a.cancel()
    running.clear()
  }
  return { play, stop, busy: () => running.size }
}
