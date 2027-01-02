import { nextTick, onScopeDispose, shallowRef } from 'vue'
import { follow, here, same, tidy } from '../lib/address'
import type { Route } from '../lib/address'
import { find } from '../lib/arena'
import { calm } from '../lib/storage'
import type { ArenaData } from '../lib/types'

/**
 * How one page becomes the next. The move always says where you are going:
 * enter    into a fighter: its logo grows into the hero while a blade in its colour cuts the page
 * leave    back out: the hero shrinks into its row
 * next/prev  along the ladder: the pages pass each other sideways
 * climb    up to the podium
 * ring     the doors of the arena open from the middle
 * flip     over to the small print
 */
export type Move = 'enter' | 'leave' | 'next' | 'prev' | 'climb' | 'ring' | 'flip' | 'sort'

export function moveBetween(data: ArenaData, from: Route, to: Route): Move {
  if (to.page === 'fighter') {
    if (from.page !== 'fighter') return 'enter'
    const at = (id: string) => data.fighters.findIndex((f) => f.lang === find(data, id)?.lang)
    if (at(to.id) === at(from.id)) return 'sort' // the same fighter in another skin
    return at(to.id) > at(from.id) ? 'next' : 'prev'
  }
  // From one category to the next only the ladder changes. The list of all of them is another page.
  if (from.page === 'category' && to.page === 'category' && !from.id !== !to.id) return to.id ? 'climb' : 'flip'
  if (from.page === to.page) return 'sort'
  if (from.page === 'fighter' && (to.page === 'rankings' || to.page === 'category')) return 'leave'
  return ({ rankings: 'climb', category: 'climb', arena: 'ring', rules: 'flip' } as const)[to.page]
}

const NAME = 'champ'
const seen = (el: Element) => {
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight
}

/** The address bar is the state, so back, forward and shared links all work. */
export function createRoute(data: ArenaData) {
  const route = shallowRef<Route>(here())
  let clicked: HTMLElement | null = null
  const gone = new AbortController()
  const { signal } = gone
  onScopeDispose(() => gone.abort())
  tidy()

  /** The picture of this fighter that people are looking at: the one they clicked, or the first on screen. */
  function portrait(id: string): HTMLElement | null {
    const all = [...document.querySelectorAll<HTMLElement>(`[data-face="${id}"]`)]
    return all.find((el) => clicked?.contains(el) || el.closest('a,button') === clicked) ?? all.find(seen) ?? null
  }
  document.addEventListener('click', (e) => { clicked = e.target instanceof Element ? e.target.closest<HTMLElement>('a,button') : null }, { capture: true, signal })
  document.addEventListener('click', follow, { signal })

  async function go(to: Route) {
    const from = route.value
    const move = moveBetween(data, from, to)
    const swap = async () => {
      route.value = to
      await nextTick()
      if (move !== 'sort') window.scrollTo(0, 0)
    }
    if (move === 'sort' || calm() || !('startViewTransition' in document)) {
      await swap()
      if (move !== 'sort') document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
      return
    }
    // The fighter both pages share. It travels, everything else makes way.
    const star = find(data, to.page === 'fighter' ? to.id : from.page === 'fighter' ? from.id : '')?.lang ?? null
    const root = document.documentElement
    root.dataset.move = move
    root.style.setProperty('--wipe', data.fighters.find((f) => f.lang === star)?.color ?? 'var(--glow)')
    const old = star && move !== 'next' && move !== 'prev' ? portrait(star) : null
    if (old) old.style.viewTransitionName = NAME
    let fresh: HTMLElement | null = null
    const change = document.startViewTransition(async () => {
      if (old) old.style.viewTransitionName = ''
      clicked = null
      await swap()
      fresh = old && star ? portrait(star) : null
      if (fresh) fresh.style.viewTransitionName = NAME
    })
    // Turning the phone halfway skips the show. The page has changed all the same.
    change.ready.catch(() => {})
    try {
      await change.finished
    } finally {
      if (fresh) (fresh as HTMLElement).style.viewTransitionName = ''
      if (root.dataset.move === move) delete root.dataset.move
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
    }
  }

  // Back, forward and visit() are a popstate. A # is for pages from disk, and for somebody who pastes an old link over this one.
  const arrive = () => {
    tidy()
    const to = here()
    if (!same(to, route.value)) void go(to)
  }
  window.addEventListener('popstate', arrive, { signal })
  window.addEventListener('hashchange', arrive, { signal })
  return { route }
}
