import { existsSync, readFileSync } from 'node:fs'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { moveBetween } from '../src/composables/useRoute'
import type { Route } from '../src/lib/address'
import { here, link, parse } from '../src/lib/address'
import { load } from '../src/lib/arena'
import { published } from './page'

const data = load(published())
const [one, two] = data.fighters.map((f) => f.lang) as [string, string]
const $ = (q: string) => document.querySelector<HTMLElement>(q)!
const bar = () => window.location.pathname + window.location.search + window.location.hash
const settle = () => vi.advanceTimersByTimeAsync(20)
let app: VueApp | null = null
async function open(address: string) {
  app?.unmount()
  window.history.replaceState(null, '', address)
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(App, { raw: published() })
  app.mount('#app')
  await settle()
}
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => {
  app?.unmount()
  app = null
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test('addresses mean what they say, and nobody else gets caught', () => {
  expect(parse('')).toEqual({ page: 'arena' })
  expect(parse('index.html')).toEqual({ page: 'arena' })
  expect(parse('rankings/')).toEqual({ page: 'rankings', belt: '' })
  expect(parse('rankings/dev-loop')).toEqual({ page: 'rankings', belt: 'dev-loop' })
  expect(parse('fight/rust-vs-go/')).toEqual({ page: 'arena', pair: 'rust-vs-go' })
  expect(parse('fighter/rust/index.html')).toEqual({ page: 'fighter', id: 'rust' })
  expect(parse('category/')).toEqual({ page: 'category', id: '' })
  expect(parse('category/object-oriented/')).toEqual({ page: 'category', id: 'object-oriented' })
  for (const odd of ['results/', 'fighter', 'nope/x', 'rules/x', 'rankings/a/b', 'fighter/<b>', 'data/numbers.json']) expect(parse(odd), odd).toBeNull()
})

test('a click goes there without loading the page, and back comes back', async () => {
  await open('/')
  $('.bar nav a[href="/rankings/"]').click()
  await settle()
  expect([bar(), !!$('.podium')]).toEqual(['/rankings/', true])
  $(`.rungs a[href^="/fighter/"]`).click()
  await settle()
  expect(bar()).toMatch(/^\/fighter\/[\w-]+\/$/)
  expect($('.bill h1')).toBeTruthy()
  // What the browser does when somebody presses back.
  window.history.replaceState(null, '', '/rankings/')
  window.dispatchEvent(new PopStateEvent('popstate'))
  await settle()
  expect($('.podium')).toBeTruthy()
})

test('new tabs, other sites and the results page stay with the browser', async () => {
  await open('/')
  const links = { mine: '/rankings/', results: '/results/', file: '/data/numbers.json', away: 'https://example.com/rankings/' }
  const left = (href: string, more: MouseEventInit = {}, target = '') => {
    const a = Object.assign(document.createElement('a'), { href })
    if (target) a.target = target
    document.body.append(a)
    let taken = false
    // The last one to hear it. It also keeps the test from leaving.
    window.addEventListener('click', (e) => { taken = e.defaultPrevented; e.preventDefault() }, { once: true })
    a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...more }))
    return !taken
  }
  for (const more of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { button: 1 }]) expect(left(links.mine, more), JSON.stringify(more)).toBe(true)
  expect(left(links.mine, {}, '_blank')).toBe(true)
  for (const href of [links.results, links.file, links.away]) expect(left(href), href).toBe(true)
  expect(bar()).toBe('/')
  expect(left(links.mine)).toBe(false)
  expect(bar()).toBe('/rankings/')
})

test('an old link with a # still arrives, and the bar shows the real address', async () => {
  for (const [old, now, sign] of [['/#/rankings', '/rankings/', '.podium'], [`/?p1=${one}&p2=${two}#/fighter/${two}`, `/fighter/${two}/`, '.bill'], ['/#/rules', '/rules/', '.cards'],
    [`/?p1=${one}&p2=${two}#/`, `/fight/${one}-vs-${two}/`, '.game'], [`/?p1=${one}&p2=${two}`, `/fight/${one}-vs-${two}/`, '.game'], ['/fight/who/', '/fight/who/', '.game'], ['/nobody/was/here', '/', '.game'], ['/?l=german#/rankings', '/rankings/?l=english', '.podium'], ['/index.html', '/', '.game'], ['/rankings', '/rankings/', '.podium']] as const) {
    await open(old)
    expect([bar(), !!$(sign)], old).toEqual([now, true])
  }
  // Pasted over the page that is open.
  window.history.replaceState(null, '', '/rankings/#/rules')
  window.dispatchEvent(new Event('hashchange'))
  await settle()
  expect([bar(), !!$('.cards')]).toEqual(['/rules/', true])
})

test('the address says who fights, and nobody needs a query string for that', async () => {
  const [a, b] = [data.fighters[3]!, data.fighters[5]!]
  const names = () => [...document.querySelectorAll('.hud .name')].map((n) => n.textContent!.trim())
  const fight = `/fight/${a.lang}-vs-${b.lang}/`
  await open(fight)
  expect([bar(), ...names()]).toEqual([fight, a.name, b.name])
  expect(document.title).toBe(`${a.name} vs ${b.name} | CompilerBench`)
  $('.bar nav a[href="/"]').click()
  await settle()
  expect(bar(), 'they are in the arena already').toBe(fight)
  $('.bar nav a[href="/rules/"]').click()
  await settle()
  expect(bar()).toBe('/rules/')
  $('.bar .brand').click()
  await settle()
  expect([bar(), ...names()], 'and still are after a walk').toEqual([fight, a.name, b.name])
  const copied = vi.fn<(text: string) => Promise<void>>(async () => {})
  vi.stubGlobal('navigator', { clipboard: { writeText: copied }, languages: [] })
  $('.controls .share').click()
  await settle()
  expect(copied.mock.calls[0]![0]).toBe(`http://localhost:3000${fight}`)
})

test('an address can name one language, or skins, and a random draw names nobody', async () => {
  const names = () => [...document.querySelectorAll('.hud .name')].map((n) => n.textContent!.trim())
  const me = data.fighters[4]!
  await open(`/fight/${me.lang}/`)
  expect(names()[0]).toBe(me.name)
  expect(bar()).toMatch(new RegExp(`^/fight/${me.lang}-vs-[\\w-]+/$`))
  const skins = data.skins.filter((s) => s.lang === data.skins.find((x) => data.fighters.find((f) => f.lang === x.lang)!.id !== x.id)!.lang)
  await open(`/fight/${skins[0]!.id}-vs-${skins[1]!.id}/`)
  expect(new Set(names())).toEqual(new Set([skins[0]!.name]))
  expect(document.title, 'the title tells them apart').toBe(`${skins[0]!.skin.name} vs ${skins[1]!.skin.name} | CompilerBench`)
  await open('/')
  expect([bar(), document.title]).toEqual(['/', 'CompilerBench | The programming language arena'])
})

test('the champion dares you, and the button leads to the guide', async () => {
  await open('/rankings/')
  const dare = $('.dare')
  expect([dare.getAttribute('href'), dare.getAttribute('target')]).toEqual([published().join, '_blank'])
  expect(dare.textContent).toContain(data.fighters.find((f) => f.lang === data.ladder[0]!.id)!.name)
})

test('a page from disk keeps its address behind a #', () => {
  vi.stubGlobal('location', { protocol: 'file:', pathname: '/home/docs/index.html', search: '', hash: '#/fighter/rust' })
  expect([link('arena'), link('rankings'), link('rankings', 'peak'), link('fighter', 'rust'), link('arena', 'rust-vs-go')]).toEqual(['#/', '#/rankings', '#/rankings/peak', '#/fighter/rust', '#/fight/rust-vs-go'])
  expect(here()).toEqual({ page: 'fighter', id: 'rust' })
})

// Only CI always has a built site.
test.skipIf(!existsSync('../site/index.html'))('every address has a file of its own, with the title the page gives itself', async () => {
  const all = [link('arena'), link('rules'), link('rankings'), ...data.axes.map((a) => link('rankings', a.id)), ...data.fighters.flatMap((f) => [link('fighter', f.lang), link('fighter', f.id), link('arena', f.lang)]), link('arena', `${one}-vs-${two}`)]
  for (const path of all) expect(existsSync(`../site${path}index.html`), path).toBe(true)
  for (const path of ['/', '/rules/', '/rankings/', '/rankings/peak/', `/fighter/${one}/`, `/fight/${one}-vs-${two}/`]) {
    await open(path)
    const title = /<title>(.*)<\/title>/.exec(readFileSync(`../site${path}index.html`, 'utf8'))![1]
    expect(document.title, path).toBe(title)
  }
})

test('the move between two pages says where you are going', () => {
  const [a, b] = data.fighters.map((f) => ({ page: 'fighter' as const, id: f.id }))
  const rankings: Route = { page: 'rankings', belt: '' }
  expect(moveBetween(data, rankings, a!)).toBe('enter')
  expect(moveBetween(data, a!, rankings)).toBe('leave')
  expect(moveBetween(data, a!, b!)).toBe('next')
  expect(moveBetween(data, b!, a!)).toBe('prev')
  expect(moveBetween(data, rankings, { page: 'arena' })).toBe('ring')
  expect(moveBetween(data, rankings, { page: 'rankings', belt: 'startup' })).toBe('sort')
})
