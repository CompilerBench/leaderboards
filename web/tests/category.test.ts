import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { moveBetween } from '../src/composables/useRoute'
import { categories, find, league, load, members, seed, typical } from '../src/lib/arena'
import english from '../src/words/english.json'
import { published } from './page'

const data = load(published())
const $ = (q: string) => document.querySelector<HTMLElement>(q)
const all = (q: string) => [...document.querySelectorAll<HTMLElement>(q)]
/** Long enough for rows that leave the ladder: they go after two frames. */
const settle = () => vi.advanceTimersByTimeAsync(100)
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
})
/** The biggest category that has somebody with numbers. */
const tag = categories(data).flatMap((c) => c.tags).toSorted((a, b) => league(data, [b]).list.length - league(data, [a]).list.length)[0]!

test('every skin answers the four questions everybody can answer, in words everybody can read', () => {
  for (const f of data.skins) {
    for (const question of ['runs', 'built', 'memory', 'style']) expect(f.skin.tags.some((t) => data.tags[question]!.includes(t)), `${f.id} ${question}`).toBe(true)
    for (const dev of f.skin.dev ?? []) expect(f.skin.tags, f.id).toContain(dev)
  }
  for (const t of Object.values(data.tags).flat()) expect(Object.keys(english)).toEqual(expect.arrayContaining([`tag.${t}`, `tag.${t}.about`]))
})

test('a league has each language once, in its best skin that belongs there, best first', () => {
  for (const t of categories(data).flatMap((c) => c.tags)) {
    const { list, best } = league(data, [t])
    const scores = list.map((r) => r.fighter.skin.score!)
    expect(scores, t).toEqual(scores.toSorted((a, b) => b - a))
    expect(new Set(list.map((r) => r.fighter.lang)).size).toBe(list.length)
    expect(best).toBe(list[0]?.fighter ?? null)
    for (const { fighter, place } of list) {
      expect(fighter.skin.tags).toContain(t)
      for (const other of data.skins.filter((f) => f.lang === fighter.lang && f.loads && f.skin.tags.includes(t))) expect(other.skin.score!).toBeLessThanOrEqual(fighter.skin.score!)
      // The number on its own page is the one on the ladder.
      expect(String(seed(data, fighter, t)!.n)).toBe(place)
      expect(seed(data, fighter, t)!.total).toBe(list.length)
    }
  }
})

test('the overall ladder and a league agree on the scores', () => {
  for (const rank of data.ladder) expect(find(data, rank.skin)!.skin.score).toBe(rank.score)
})

test('two tags ask for a skin that has both', () => {
  const both = league(data, ['native', 'tracing-gc']).list
  for (const { fighter } of both) expect(fighter.skin.tags).toEqual(expect.arrayContaining(['native', 'tracing-gc']))
  expect(league(data, ['interpreted', 'llvm', 'actors']).list).toEqual([])
})

test('the page lists every category, and a category ranks its languages', async () => {
  await open('/category/')
  expect(all('.corners a').map((a) => a.getAttribute('href'))).toEqual(categories(data).flatMap((c) => c.tags.map((t) => `/category/${t}/`)))
  await open(`/category/${tag}/`)
  expect($('h1')!.textContent).toBe(english[`tag.${tag}` as keyof typeof english])
  expect(document.title).toContain($('h1')!.textContent!)
  const before = all('.rung .id b').map((b) => b.textContent)
  expect(before.length + all('.category .bench li').length).toBe(members(data, tag).length)
  all('.rounds button')[1]!.click()
  await settle()
  expect(all('.rung').length).toBe(league(data, [tag], 0).list.length)
  // A tag nobody has shows all of them, like the empty address.
  await open('/category/nonsense/')
  expect(all('.corners a').length).toBeGreaterThan(5)
})

test('the ladder can be narrowed down, and comes back whole', async () => {
  await open('/rankings/')
  const whole = all('.rung').length
  const [runs] = all('.sieve select') as HTMLSelectElement[]
  runs!.value = 'native'
  runs!.dispatchEvent(new Event('change'))
  await settle()
  expect(all('.rung').length).toBe(league(data, ['native']).list.length)
  $('.sieve button')!.click()
  await settle()
  expect([all('.rung').length, runs!.value]).toEqual([whole, ''])
})

test('a language says what it is, and each tag leads to its category', async () => {
  const f = find(data, data.ladder[0]!.skin)!
  await open(`/fighter/${f.lang}/`)
  expect(all('.traits a:not(.maker)').map((a) => a.getAttribute('href')).toSorted()).toEqual(f.skin.tags.map((t) => `/category/${t}/`).toSorted())
  const places = all('.bill .kinds b').map((b) => Number(b.textContent!.slice(1)))
  expect(places.length).toBeLessThanOrEqual(3)
  expect(places).toEqual(places.toSorted((a, b) => a - b))
})

test('a compiler that is not self-hosted leads to the language it is written in', async () => {
  const guests = league(data, ['hosted']).list.map((r) => r.fighter)
  expect(guests.length).toBeGreaterThan(0)
  for (const f of data.skins) expect(Boolean(f.skin.made && find(data, f.skin.made)), f.id).toBe(f.skin.tags.includes('hosted'))
  await open(`/fighter/${guests[0]!.lang}/`)
  expect($('.traits .maker')!.getAttribute('href')).toBe(`/fighter/${guests[0]!.skin.made}/`)
  await open('/category/hosted/')
  const links = all('.kin a, .strip a').map((a) => a.getAttribute('href'))
  for (const f of guests) expect(links).toContain(`/fighter/${f.skin.made}/`)
})

test('a random fight takes two different languages from the category, in the skins it lists', async () => {
  const names = new Set(league(data, [tag]).list.map((r) => r.fighter.name))
  for (let n = 0; n < 3; n++) {
    await open(`/category/${tag}/`)
    $('.lot')!.click()
    await settle()
    expect(window.location.pathname).toMatch(/^\/fight\/|^\/$/)
    const [one, two] = document.title.split(' | ')[0]!.split(' vs ')
    expect(one).not.toBe(two)
    expect([...names]).toEqual(expect.arrayContaining([one, two]))
  }
  // Nobody fights alone.
  const lonely = categories(data).flatMap((c) => c.tags).find((t) => league(data, [t]).list.length === 1)!
  await open(`/category/${lonely}/`)
  expect($('.lot')).toBeNull()
})

test('from category to category only the ladder changes', () => {
  const [list, one, two] = ['', 'llvm', 'jvm'].map((id) => ({ page: 'category' as const, id }))
  expect([moveBetween(data, one!, two!), moveBetween(data, list!, one!), moveBetween(data, one!, list!)]).toEqual(['sort', 'open', 'shut'])
})

test('a category puts its tags on one chart, and the bars are plain ratios', async () => {
  for (const { question } of categories(data)) {
    await open(`/compare/${question}/`)
    const tags = all('.six-names li').map((r) => r.dataset.row!)
    expect(tags.length, 'more lines than that are noise').toBeLessThan(8)
    expect(all('.six-chart .radar-blade')).toHaveLength(tags.length)
    expect(all('.strip a').map((a) => a.getAttribute('href'))).toEqual(categories(data).map((c) => `/compare/${c.question}/`))
    for (const [i, axis] of data.axes.entries()) {
      const loads = new Map(tags.flatMap((tag) => { const c = typical(data, tag, i); return c ? [[tag, c.load] as const] : [] }))
      const best = Math.min(...loads.values())
      const rows = all(`[data-round="${axis.id}"] li`)
      expect(rows.map((r) => r.dataset.tag).toSorted()).toEqual([...loads.keys()].toSorted())
      const widths = rows.map((r) => parseFloat(r.querySelector<HTMLElement>('s')!.style.width))
      expect(widths).toEqual(widths.toSorted((a, b) => b - a))
      // Twice the cost is half the bar.
      rows.forEach((r, n) => expect(widths[n]!).toBeCloseTo(100 / Math.exp(loads.get(r.dataset.tag!)! - best), 3))
      expect(widths[0]).toBe(100)
      expect(rows.map((r) => r.querySelector('u')!.textContent)).toEqual(widths.map((w) => 'EDCBA'[Math.min(4, Math.floor(w / 20))]))
    }
  }
})

test('the number beside a bar never contradicts the order', async () => {
  await open('/compare/built/')
  for (const axis of data.axes) {
    const said = all(`[data-round="${axis.id}"] li small`).map((n) => n.textContent)
    expect(said.every((s) => Boolean(s) === (axis.id !== 'expressiveness')), axis.id).toBe(true)
    expect(all(`[data-round="${axis.id}"] li`).every((row) => row.title.split('\n').length === axis.parts.length)).toBe(true)
  }
})

test('a tag stands where the average of its languages stands, and everybody in it counts', () => {
  for (const i of data.axes.keys()) {
    const loads = league(data, [tag], i).list.map((r) => r.fighter.loads![i]!)
    expect(typical(data, tag, i)!.load).toBeCloseTo(loads.reduce((sum, n) => sum + n, 0) / loads.length, 3)
  }
})

test('names you click stay lit on the chart and in the bars, and the others step back', async () => {
  await open('/compare/runs/')
  const size = all('.six-names li').length
  expect(all('.six-chart .radar-blade.off')).toHaveLength(0)
  const before = all('.six-chart .radar-blade')
  for (const n of [0, 1]) all('.six-names button')[n]!.click()
  await settle()
  expect(all('.six-chart .radar-blade.off')).toHaveLength(size - 2)
  // A shape that moves in the page would open all over again.
  expect(all('.six-chart .radar-blade').every((blade, n) => blade === before[n])).toBe(true)
  expect(all('.six-round li:not(.off)')).toHaveLength(2 * data.axes.length)
  for (const n of [0, 1]) all('.six-names button')[n]!.click()
  await settle()
  expect(all('.compare li.off, .compare .radar-blade.off')).toHaveLength(0)
})

test('another category takes over in place: the strip stays, and only its mark and the words move on', async () => {
  await open('/compare/runs/')
  const [strip, chart, title] = [$('.strip'), $('.radar'), $('h1')!.textContent]
  all('.strip a')[1]!.click()
  await settle()
  // A new chart, because that one spins up again.
  expect([$('.strip') === strip, $('.radar') === chart]).toEqual([true, false])
  expect($('h1')!.textContent).not.toBe(title)
  expect($('.strip [aria-current]')!.textContent).toBe($('h1')!.textContent)
})

test('the list, a comparison and a tag are one way in and back out', async () => {
  const [list, versus, one, other] = [{ page: 'category', id: '' }, { page: 'compare', id: 'null' }, { page: 'category', id: 'null' }, { page: 'compare', id: 'runs' }] as const
  expect([moveBetween(data, list, versus), moveBetween(data, versus, one), moveBetween(data, one, versus), moveBetween(data, versus, list), moveBetween(data, versus, other), moveBetween(data, other, versus)]).toEqual(['open', 'open', 'shut', 'shut', 'sort', 'sort'])
  await open('/category/')
  expect(all('.shelf-title a').map((a) => a.getAttribute('href'))).toEqual(categories(data).map((c) => `/compare/${c.question}/`))
  await open('/compare/nope/')
  expect(all('.shelves section')).toHaveLength(categories(data).length)
})

test('a category opens out of its row, and both pages show the name that travels', async () => {
  await open('/category/')
  const rows = all('[data-row]')
  expect(rows.length).toBe(categories(data).flatMap((c) => [c.question, ...c.tags]).length)
  for (const row of rows) expect(row.querySelector('[data-name]')!.getAttribute('data-name')).toBe(row.getAttribute('data-row'))
  await open(`/category/${tag}/`)
  expect($('h1')!.getAttribute('data-name')).toBe(tag)
})
