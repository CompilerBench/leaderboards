import { ROOT } from './files'
import { tongue } from './words'

/** `pair` is who fights: rust-vs-go, or only one of them. A category or a program without an id is the list of all of them. `compare` sets the tags of one category against each other. */
export type Route = { page: 'arena'; pair?: string } | { page: 'rankings'; belt: string } | { page: 'fighter'; id: string } | { page: 'category'; id: string } | { page: 'program'; id: string } | { page: 'compare'; id: string } | { page: 'rules' }

const BASE = new URL(ROOT).pathname
/** A page opened from disk may not change its path, so there the address stays behind a #. */
const onDisk = () => window.location.protocol === 'file:'

/** What a path below the start of the site means. Null: it is none of these pages. */
export function parse(path: string): Route | null {
  const [page, id = '', ...more] = path.replace(/(^|\/)index\.html$/, '').split('/').filter(Boolean)
  if (more.length || !/^[\w-]*$/.test(id)) return null
  if (!page) return { page: 'arena' }
  if (page === 'fight' && id) return { page: 'arena', pair: id }
  if (page === 'rankings') return { page, belt: id }
  if (page === 'category' || page === 'program') return { page, id }
  if (page === 'compare' && id) return { page, id }
  if (page === 'fighter' && id) return { page, id }
  return page === 'rules' && !id ? { page } : null
}
const read = (url: URL | Location) => (url.pathname.startsWith(BASE) ? parse(url.pathname.slice(BASE.length)) : null)
/** Every address was behind a # once, and those links are still out there. */
const old = () => (window.location.hash.startsWith('#/') ? parse(window.location.hash.slice(2)) ?? { page: 'arena' as const } : null)
export const here = (): Route => old() ?? read(window.location) ?? { page: 'arena' }

/** The address of a page. engine/page.py writes a real file for each. */
export function link(page: Route['page'], id = ''): string {
  const path = page === 'arena' ? id && `fight/${id}` : [page, id].filter(Boolean).join('/')
  if (onDisk()) return `#/${path}`
  // Somebody who was sent the page in one language keeps it on the next page.
  const asked = new URLSearchParams(window.location.search).has('l') ? `?l=${tongue.value}` : ''
  return BASE + (path && `${path}/`) + asked
}
/** The same numbers on a page without the game. engine/report.py writes it, and the browser loads it like any other site. */
export const plain = () => `${BASE}results/${onDisk() ? 'index.html' : ''}`
export const linkTo = (to: Route) => link(to.page, 'id' in to ? to.id : 'belt' in to ? to.belt : 'pair' in to ? to.pair : '')
/** Whoever fights, it is the same arena. */
export const same = (a: Route, b: Route) => a.page === b.page && (a.page === 'arena' || linkTo(a) === linkTo(b))

/** Goes to one of our pages without loading it. useRoute.ts hears about it the same way as about back and forward. */
export function visit(href: string) {
  if (onDisk()) {
    window.location.hash = href
    return
  }
  const to = read(new URL(href, window.location.href))
  if (to && same(to, here())) return
  window.history.pushState(null, '', href)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

/** Puts the real address in the bar: for an old link with a #, and for one that ends in index.html. */
export function tidy() {
  if (onDisk()) return
  const to = here()
  const url = new URL(linkTo(to), window.location.href)
  if (url.pathname === window.location.pathname && !old()) return
  if (to.page === 'arena') url.search = window.location.search // ?card, for a post on X
  window.history.replaceState(null, '', url)
}

/** A plain click on a link to one of our pages is a visit. Everything else is the browser's: new tabs, other sites, the results page. */
export function follow(e: MouseEvent) {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || onDisk()) return
  const a = e.target instanceof Element ? e.target.closest('a[href]') : null
  if (!a || a.hasAttribute('target') || a.hasAttribute('download')) return
  const url = new URL(a.getAttribute('href')!, window.location.href)
  if (url.origin !== window.location.origin || !read(url)) return
  e.preventDefault()
  visit(url.href)
}
