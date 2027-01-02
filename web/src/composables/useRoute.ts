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
 * open     into a category or a program: its row in the list grows into the page, and its name into the headline
 * shut     back to the list: the same, backwards
 * next/prev  along the ladder: the pages pass each other sideways
 * climb    up to the podium
 * ring     the doors of the arena open from the middle
 * flip     over to the small print
 */
export type Move = 'enter' | 'leave' | 'open' | 'shut' | 'next' | 'prev' | 'climb' | 'ring' | 'flip' | 'sort'

/** How far into a list a page is: all categories, the comparison of one, and then a single tag. */
const deep = (r: Route) => (r.page === 'category' ? { list: 'category', level: r.id ? 2 : 0 } : r.page === 'compare' ? { list: 'category', level: 1 } : r.page === 'program' ? { list: 'program', level: r.id ? 1 : 0 } : null)
/** What its row and its headline are marked with. A category and a tag can share a word. */
const mark = (r: Route | null) => (r?.page === 'compare' ? `q-${r.id}` : r && 'id' in r ? r.id : null)

export function moveBetween(data: ArenaData, from: Route, to: Route): Move {
  if (to.page === 'fighter') {
    if (from.page !== 'fighter') return 'enter'
    const at = (id: string) => data.fighters.findIndex((f) => f.lang === find(data, id)?.lang)
    if (at(to.id) === at(from.id)) return 'sort' // the same fighter in another skin
    return at(to.id) > at(from.id) ? 'next' : 'prev'
  }
  // From one category or program to the next only what is in it changes. The list of all of them is another page.
  const [out, into] = [deep(from), deep(to)]
  if (out && into && out.list === into.list && out.level !== into.level) return into.level > out.level ? 'open' : 'shut'
  if (from.page === to.page) return 'sort'
  if (from.page === 'fighter' && (to.page === 'rankings' || to.page === 'category' || to.page === 'compare')) return 'leave'
  return ({ rankings: 'climb', category: 'climb', program: 'climb', compare: 'climb', arena: 'ring', rules: 'flip' } as const)[to.page]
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
  /** A comparison has a row for it in every round. It goes back into the one it came out of. */
  let nth = 0
  const rowsOf = (tag: string) => [...document.querySelectorAll<HTMLElement>(`[data-row="${tag}"]`)]
  const rowOf = (tag: string) => rowsOf(tag)[nth] ?? rowsOf(tag)[0] ?? null
  /** Where the row is, for the page to grow out of it and to shrink back into it. */
  function frame(row: HTMLElement | null) {
    if (!row) return
    const r = row.getBoundingClientRect()
    document.documentElement.style.setProperty('--row', `inset(${[r.top, window.innerWidth - r.right, window.innerHeight - r.bottom, r.left].map((n) => `${Math.round(n)}px`).join(' ')} round .45rem)`)
  }
  document.addEventListener('click', (e) => { clicked = e.target instanceof Element ? e.target.closest<HTMLElement>('a,button') : null }, { capture: true, signal })
  document.addEventListener('click', follow, { signal })

  async function go(to: Route) {
    const from = route.value
    const move = moveBetween(data, from, to)
    /** The category or program that opens or shuts. */
    const tag = mark(move === 'open' ? to : move === 'shut' ? from : null)
    if (tag && move === 'open') nth = Math.max(0, rowsOf(tag).findIndex((row) => row.contains(clicked)))
    const swap = async () => {
      route.value = to
      await nextTick()
      if (move !== 'sort') window.scrollTo(0, 0)
      // Back in the list you are where you left: at its row.
      const row = tag && move === 'shut' ? rowOf(tag) : null
      if (row && row.getBoundingClientRect().bottom > window.innerHeight) row.scrollIntoView({ block: 'center' })
    }
    if (move === 'sort' || calm() || !('startViewTransition' in document)) {
      await swap()
      if (move !== 'sort') document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
      return
    }
    // The fighter both pages share, or the name of what opens. It travels, everything else makes way.
    const star = find(data, to.page === 'fighter' ? to.id : from.page === 'fighter' ? from.id : '')?.lang ?? null
    const root = document.documentElement
    root.dataset.move = move
    root.style.setProperty('--wipe', data.fighters.find((f) => f.lang === star)?.color ?? 'var(--glow)')
    const shared = () => (tag ? document.querySelector<HTMLElement>(`h1[data-name="${tag}"]`) ?? rowOf(tag)?.querySelector<HTMLElement>(`[data-name="${tag}"]`) ?? null : star && move !== 'next' && move !== 'prev' ? portrait(star) : null)
    const old = shared()
    root.style.removeProperty('--row')
    if (tag && move === 'open') frame(rowOf(tag))
    if (old) old.style.viewTransitionName = NAME
    let fresh: HTMLElement | null = null
    const change = document.startViewTransition(async () => {
      if (old) old.style.viewTransitionName = ''
      clicked = null
      await swap()
      if (tag && move === 'shut') frame(rowOf(tag))
      fresh = old && shared()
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
