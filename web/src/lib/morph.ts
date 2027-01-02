import { calm } from './storage'

/** For every new word, the old word it is, or -1. The longest row of words that both have in the same order. */
export function pairs(old: readonly string[], now: readonly string[]): number[] {
  const wide = now.length + 1
  const best = new Uint16Array((old.length + 1) * wide)
  for (let i = old.length - 1; i >= 0; i--) {
    for (let j = now.length - 1; j >= 0; j--) {
      best[i * wide + j] = old[i] === now[j] ? best[(i + 1) * wide + j + 1]! + 1 : Math.max(best[(i + 1) * wide + j]!, best[i * wide + j + 1]!)
    }
  }
  const out = now.map(() => -1)
  for (let i = 0, j = 0; i < old.length && j < now.length;) {
    if (old[i] === now[j]) out[j++] = i++
    else if (best[(i + 1) * wide + j]! >= best[i * wide + j + 1]!) i++
    else j++
  }
  return out
}

interface Word { el: HTMLElement; text: string; x: number; y: number }
/** The words in sight, and where they are in the window. */
function seen(pre: HTMLElement): Word[] {
  const box = pre.getBoundingClientRect()
  return [...pre.querySelectorAll<HTMLElement>('span')].flatMap((el) => {
    const at = el.getBoundingClientRect()
    const inside = at.bottom > box.top && at.top < box.bottom && at.left < box.right && at.right > box.left
    return inside ? [{ el, text: el.textContent ?? '', x: at.left - box.left, y: at.top - box.top }] : []
  })
}

const MOVE = { duration: 520, easing: 'cubic-bezier(.3, .8, .2, 1)' }
/** Turns one program into another: words in both move over, old ones fade out in `ghosts`, and new ones fade in. `change` puts the new code there. */
export async function morph(pre: HTMLElement, ghosts: HTMLElement, change: () => Promise<unknown>) {
  const able = !calm() && typeof pre.animate === 'function'
  // Measured before the last move is stopped, so a quick second change goes on from where things are.
  const old = able ? seen(pre).map((w) => ({ ...w, el: w.el.cloneNode(true) as HTMLElement })) : []
  for (const a of able ? pre.getAnimations({ subtree: true }) : []) a.cancel()
  ghosts.replaceChildren()
  await change()
  pre.scrollTo?.(0, 0)
  if (!able) return
  const now = seen(pre)
  const from = pairs(old.map((w) => w.text), now.map((w) => w.text))
  const kept = new Set(from)
  const moves = now.flatMap((w, j) => {
    const was = old[from[j]!]
    if (!was) return [w.el.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], MOVE)]
    if (Math.abs(was.x - w.x) + Math.abs(was.y - w.y) < 1) return []
    return [w.el.animate([{ transform: `translate(${was.x - w.x}px, ${was.y - w.y}px)` }, { transform: 'none' }], MOVE)]
  })
  for (const [i, w] of old.entries()) {
    if (kept.has(i)) continue
    w.el.style.translate = `${w.x}px ${w.y}px`
    ghosts.append(w.el)
  }
  // Only a box can move, and a word in running text isn't one. It is for as long as this takes.
  pre.classList.add('moving')
  const fade = ghosts.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' })
  const all = await Promise.allSettled([...moves, fade].map((a) => a.finished))
  // Stopped by the next change, which cleans up for itself.
  if (all.some((r) => r.status === 'rejected')) return
  pre.classList.remove('moving')
  ghosts.replaceChildren()
}
