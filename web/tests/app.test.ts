import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp, nextTick } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { visit as go } from '../src/lib/address'
import { headline, load } from '../src/lib/arena'
import { stage } from '../src/lib/bout'
import type { RawData, RawFighter, RawSkin } from '../src/lib/types'
import english from '../src/words/english.json'
import { published } from './page'

let app: VueApp
const $ = (q: string) => document.querySelector<HTMLElement>(q)!
const all = (q: string) => [...document.querySelectorAll<HTMLElement>(q)]
const text = (q: string) => $(q).textContent?.replace(/\s+/g, ' ').trim()
const raw = published()
const [one, two] = raw.ladder.map((r) => r.id) as [string, string]
const rookie = (id: string, name: string): RawFighter => ({ id, name, color: '#445566', moves: {}, skins: [{ id: `${id}-only`, name: 'only', how: 'Native code' }] })
const nobody = rookie('nobody', 'Nobody')
/** A language with more than one measured skin. */
const twins = raw.fighters.find((f) => f.skins.filter((k) => k.loads).length > 1)!
/** Six rounds never take longer than this. */
const WHOLE = 60_000

function open(data: RawData = published(), query = '', path = '/') {
  window.history.replaceState(null, '', path + query)
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(App, { raw: data })
  app.mount('#app')
}
async function click(q: string) {
  $(q).click()
  await nextTick()
}
async function visit(path: string) {
  go(path)
  await vi.advanceTimersByTimeAsync(20)
}

beforeEach(() => {
  vi.useFakeTimers()
  window.localStorage.clear()
})
afterEach(() => {
  app.unmount()
  vi.useRealTimers()
})

test('a skin is changed in the ring, and the link remembers it', async () => {
  open(published(), `?p1=${twins.id}`)
  const [first, second] = twins.skins as [RawSkin, RawSkin, ...RawSkin[]]
  expect($(`.hud .p1 [data-skin=${first.id}]`).getAttribute('aria-pressed')).toBe('true')
  await click(`.hud .p1 [data-skin=${second.id}]`)
  expect($(`.hud .p1 [data-skin=${second.id}]`).getAttribute('aria-pressed')).toBe('true')
  expect(window.location.search).toContain(`p1=${second.id}`)
})

test('pressing the radar seven times makes its owner strike a pose, until it is over', async () => {
  open()
  await visit(`/fighter/${one}/`)
  const press = async () => {
    $('.shape .radar').dispatchEvent(new Event('click'))
    await nextTick()
  }
  for (let n = 0; n < 6; n++) await press()
  expect($('.menace')).toBeNull()
  await press()
  expect(all('.menace svg').length).toBeGreaterThan(5)
  await vi.advanceTimersByTimeAsync(6100)
  expect($('.menace')).toBeNull()
})

test('the page opens with two measured languages at random, and a link decides for itself', async () => {
  const pairs = new Set<string>()
  const names = () => all('.hud .name').map((n) => n.textContent!.trim())
  for (let n = 0; n < 12; n++) {
    open({ ...published(), fighters: [nobody, ...raw.fighters] })
    const [a, b] = names()
    expect(a).not.toBe(b)
    expect([a, b]).not.toContain(nobody.name)
    pairs.add(`${a} ${b}`)
    expect(window.location.search).toBe('') // so loading the page again draws again
    app.unmount()
  }
  expect(pairs.size).toBeGreaterThan(3)
  for (let n = 0; n < 6; n++) {
    open(published(), `?p2=${one}`)
    expect(names()[0]).not.toBe(names()[1])
    app.unmount()
  }
  open(published(), `?p1=${two}&p2=${one}`)
  expect(names()).toEqual([two, one].map((id) => raw.fighters.find((f) => f.id === id)!.name))
})

test('Random moves the fight to another stage, and the next visit does not remember it', async () => {
  open()
  const stage = () => $('.stages [aria-pressed=true]').dataset.stage
  for (let n = 0; n < 8; n++) {
    const was = stage()
    await click('.random')
    expect(stage()).not.toBe(was)
    expect(document.documentElement.dataset.stage).toBe(stage())
  }
  expect(window.localStorage.getItem('stage')).toBeNull()
})

test('two skins of one language can fight, and go by the names of the skins', async () => {
  const [a, b] = twins.skins as [RawSkin, RawSkin, ...RawSkin[]]
  open(published(), `?p1=${a.id}&p2=${b.id}`)
  await click('.fight')
  await vi.advanceTimersByTimeAsync(WHOLE)
  expect(text('.fight')).toBe('Rematch')
  expect(['Draw', `${a.name} wins`, `${b.name} wins`].some((head) => text('.call')!.includes(head))).toBe(true)
  // Whole words: "GCC wins" also ends in a C.
  expect(text('.log')!.split(/[\s,:.]+/)).not.toContain(twins.name)
})

test('a full fight plays six rounds and ends on the decided result', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  const data = load(published())
  const due = stage(data, [one, two].map((id) => data.fighters.find((f) => f.lang === id)!) as never)
  await click('.fight')
  expect(text('.fight')).toBe('Skip')
  await vi.advanceTimersByTimeAsync(WHOLE)
  expect(text('.fight')).toBe('Rematch')
  expect(text('.call')).toContain(due.outcome.head)
  expect(all('.log li')).toHaveLength(8)
  expect(all('.tape .done')).toHaveLength(6)
})

test('the round being fought is marked on the tape and the radar, and never in sparring', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  await click('.fight')
  // Rivals talk before the first round, so it starts later for them.
  for (let t = 0; t < 6000 && !all('.tape [aria-current=step]').length; t += 50) await vi.advanceTimersByTimeAsync(50)
  expect(all('.tape [aria-current=step]')).toHaveLength(1)
  expect(text('.tape .now small')).toContain('Round 1')
  expect(all('.radar text.now').map((n) => n.textContent)).toEqual([english[`axis.${raw.axes[0]!.id}`]])
  app.unmount()
  open({ ...published(), fighters: [nobody, ...raw.fighters] }, `?p1=nobody&p2=${one}`)
  await click('.fight')
  await vi.advanceTimersByTimeAsync(3200)
  expect(text('.call')).toContain('Sparring')
  expect(all('.radar .now, .tape .now')).toHaveLength(0)
})

test('life only ever goes down, and the loser has less of it', async () => {
  open(published(), `?p1=${one}&p2=${raw.ladder.at(-1)!.id}`)
  const life = () => all('.life').map((n) => Number(n.getAttribute('aria-valuenow')))
  await click('.fight')
  let last = life()
  expect(last).toEqual([100, 100])
  for (let t = 0; t < WHOLE; t += 1000) {
    await vi.advanceTimersByTimeAsync(1000)
    const now = life()
    expect(now.every((v, i) => v <= last[i]!)).toBe(true)
    last = now
  }
  expect(last[0]).toBeGreaterThan(last[1]!)
}, 20_000)

test('picking someone else resets the ring, and the link carries the matchup', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  await click('.fight')
  await click('.fight')
  expect(text('.fight')).toBe('Rematch')
  $('.fighter.p1').click()
  await nextTick()
  await click(`.tile[data-id=${raw.ladder[2]!.id}]`)
  await vi.advanceTimersByTimeAsync(2000)
  expect(all('.stage .ko')).toHaveLength(0)
  expect(text('.fight')).toBe('Fight')
  expect(window.location.search).toContain(`p1=${raw.ladder[2]!.id}`)
})

test('recolouring follows the fighter, is remembered, and can be undone', async () => {
  open(published(), '?p1=rust&p2=go')
  const own = $('.app').style.getPropertyValue('--p1')
  const input = $('.hud .p1 .paint') as HTMLInputElement
  input.value = '#22aa55'
  input.dispatchEvent(new Event('input'))
  await nextTick()
  expect($('.app').style.getPropertyValue('--p1')).toBe('#22aa55')
  expect(window.localStorage.getItem('colours')).toBe('{"rust":"#22aa55"}')
  await click('.hud .p1 .unpaint')
  expect($('.app').style.getPropertyValue('--p1')).toBe(own)
  expect(window.localStorage.getItem('colours')).toBeNull()
})

test('the rankings list everybody measured, best first, and keep leave nobody out', async () => {
  open(published(), '', '/rankings/')
  const names = all('.rungs .id b').map((n) => n.textContent)
  expect(names).toEqual(raw.ladder.map((r) => raw.fighters.find((f) => f.id === r.id)!.name))
  expect(all('.podium li')).toHaveLength(3)
  expect(all('.belts .belt-card')).toHaveLength(6)
  expect(all('.map').length).toBeGreaterThan(1)
  await visit('/rankings/startup/')
  const data = load(published())
  const at = data.axes.findIndex((a) => a.id === 'startup')
  const quickest = data.fighters.filter((f) => f.loads).toSorted((a, b) => a.loads![at]! - b.loads![at]!)[0]!
  if (!data.holders[at]) expect(all('.rungs .total b')[0]!.textContent).toBe(headline(data, quickest, at))
  expect(all('.belt-card.on')).toHaveLength(1)
})

test('every fighter has a page, and Fight there starts the bout in the ring', async () => {
  open()
  for (const f of raw.fighters) {
    await visit(`/fighter/${f.id}/`)
    expect(text('.bill h1')).toBe(f.name)
    expect(all('.stats li')).toHaveLength(6)
    expect(all('.hero .moveset li')).toHaveLength(Object.keys(f.moves).length)
    expect(all('.hero a[target=_blank]')).toHaveLength(0)
    expect(all('.links a')).toHaveLength([f.code, f.url].filter(Boolean).length)
    expect(all('.radar-grade').map((g) => g.textContent).join('')).toMatch(/^[A-E]{6}$/)
    expect(all('.duels li')).toHaveLength(raw.fighters.length + f.skins.length - 2)
  }
  await visit(`/fighter/${one}/`)
  await click('.duels .go')
  await vi.advanceTimersByTimeAsync(1700)
  expect(window.location.pathname).toBe('/')
  expect(window.location.search, 'and the address says who fights').toContain(`p1=${raw.fighters.find((f) => f.id === one)!.skins[0]!.id}`)
  expect(text('.fight')).toBe('Skip')
  expect(all('.hud .name')[0]!.textContent).toBe(raw.fighters.find((f) => f.id === one)!.name)
})

test('during a move the words step back, and return after it', async () => {
  open(published(), '', `/fighter/${one}/`)
  expect($('.front').classList.contains('acting')).toBe(false)
  await click('.moveset button')
  expect($('.front').classList.contains('acting')).toBe(true)
  await vi.advanceTimersByTimeAsync(8000)
  expect($('.front').classList.contains('acting')).toBe(false)
})

test('a page for one skin opens with that skin on', async () => {
  const second = twins.skins[1]!
  open(published(), '', `/fighter/${second.id}/`)
  expect(text('.bill h1')).toBe(twins.name)
  expect(text('.bill .how')).toContain(second.how)
  expect(all('.bill .skins button')).toHaveLength(twins.skins.length)
  await click(`.bill [data-skin=${twins.skins[0]!.id}]`)
  await vi.advanceTimersByTimeAsync(20)
  expect(text('.bill .how')).toContain(twins.skins[0]!.how)
})

test('a fighter nobody measured says so and shows no numbers', async () => {
  open({ ...published(), fighters: [...raw.fighters, nobody] }, '', '/fighter/nobody/')
  expect(text('.rank')).toContain('Unranked')
  expect(all('.stats b').map((n) => n.textContent)).toEqual(['?', '?', '?', '?', '?', '?'])
  await visit('/rules/')
  expect(all('.cards li')).toHaveLength(6)
  await visit('/fighter/who/')
  expect($('.game')).toBeTruthy()
})

test('adding a fighter goes straight to the guide on GitHub', () => {
  open()
  expect(text('.join')).toBe('Add your lang')
  expect($('.join').getAttribute('href')).toBe('https://github.com/CompilerBench/leaderboards/blob/main/CONTRIBUTING.md')
})

test('names are text, never markup', () => {
  const data = published()
  data.fighters.push(rookie('x', '</script><img src=x onerror=alert(1)>'))
  open(data, '?p1=x')
  expect(all('#app img')).toHaveLength(0)
  expect(text('.hud .p1 .name')).toContain('<img')
})

test('hundreds of languages fit in character select, and one tile each', async () => {
  const data = published()
  for (let i = 0; i < 300; i += 1) data.fighters.push(rookie(`lang-${i}`, `Lang ${i}`))
  open(data)
  expect(all('.shelf li').length).toBeLessThanOrEqual(6)
  expect($('.select')).toBeNull()
  await click('.controls .pick')
  expect(all('.tile[data-id]')).toHaveLength(data.fighters.length)
})

test('character select goes by name, whatever the ladder says, and holds nothing but languages', async () => {
  open()
  await click('.controls .pick')
  const shown = all('.tile b').map((b) => b.textContent!.toLowerCase())
  expect(shown).toEqual(raw.fighters.map((f) => f.name.toLowerCase()).toSorted())
  expect(all('.tile')).toHaveLength(raw.fighters.length)
})

const names = () => all('.hud .name').map((e) => e.textContent)
const others = () => raw.fighters.filter((f) => f.id !== one && f.id !== two) as [RawFighter, RawFighter]

const seek = async (what: string) => {
  const field = $('.seek input') as HTMLInputElement
  field.value = what
  field.dispatchEvent(new Event('input', { bubbles: true }))
  await nextTick()
  await nextTick()
}
const hit = async (q: string, key: string) => {
  $(q).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await nextTick()
  await nextTick()
}

test('the search finds a language by name first, then by skin, then by any part of its name', async () => {
  const data = published()
  data.fighters.push(rookie('quokka', 'Quokka'), rookie('mini-quo', 'Mini Quo'), { ...rookie('host', 'Host'), skins: [{ id: 'host-zap', name: 'Zapper', how: 'Native code' }] })
  open(data)
  await click('.controls .pick')
  const found = async (what: string) => { await seek(what); return all('.tile b').map((b) => b.textContent) }
  expect(await found(' QUO')).toEqual(['Quokka'])
  expect(await found('zap')).toEqual(['Host'])
  expect(await found('ni qu')).toEqual(['Mini Quo'])
  expect(text('.pick-card.c1 h3')).toBe('Mini Quo')
  expect(await found('no such language')).toEqual([])
  expect(text('.nobody')).toBe(english['select.nobody'])
  expect(await found('')).toHaveLength(data.fighters.length)
})

test('two languages can be picked from the search without touching the mouse', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  const [first, second] = others()
  await click('.controls .pick')
  await hit('.select', '/')
  expect(document.activeElement).toBe($('.seek input'))
  await hit('.seek input', 'Enter') // Nothing typed, nobody picked.
  expect(all('.pick-card .stamp')).toHaveLength(0)
  await seek(first.name)
  await hit('.seek input', 'Enter')
  expect(text('.select header p')).toContain('Player 2')
  expect(($('.seek input') as HTMLInputElement).value).toBe('')
  await seek('x')
  await hit('.seek input', 'Escape') // The first Esc only empties the field.
  expect(($('.seek input') as HTMLInputElement).value).toBe('')
  expect(text('.select header p')).toContain('Player 2')
  await seek(second.name)
  await hit('.seek input', 'Enter')
  await vi.advanceTimersByTimeAsync(1000)
  expect($('.stage').classList.contains('picking')).toBe(false)
  expect(names()).toEqual([first.name, second.name])
})

test('pointing only introduces somebody, and the ring waits until both are picked', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  const before = names()
  const [first, second] = others()
  await click('.controls .pick')
  expect($('.controls .fight').hasAttribute('disabled')).toBe(true)
  $(`.tile[data-id="${first.id}"]`).focus()
  await nextTick()
  expect(text('.pick-card.c1 h3')).toBe(first.name)
  expect(text('.pick-card.c1 q')).not.toBe('')
  await click(`.tile[data-id="${first.id}"]`)
  expect(text('.select header p')).toContain('Player 2')
  expect(all('.pick-card .stamp')).toHaveLength(1)
  expect(names()).toEqual(before)
  await click(`.tile[data-id="${second.id}"]`)
  // It closes by itself. There is nothing left to confirm, and no way to change it meanwhile.
  expect(all('.pick-card .stamp')).toHaveLength(2)
  expect($('.tiles').hasAttribute('inert')).toBe(true)
  await click(`.tile[data-id="${one}"]`)
  await vi.advanceTimersByTimeAsync(1000)
  expect($('.stage').classList.contains('picking')).toBe(false)
  expect(names()).toEqual([first.name, second.name])
  expect(window.location.search).toContain('p2=')
})

test('Esc takes one step back at a time, and brings the old pair back', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  const before = names()
  await click('.controls .pick')
  await click(`.tile[data-id="${others()[0].id}"]`)
  const esc = () => { $('.select').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return nextTick() }
  await esc()
  expect(text('.select header p')).toContain('Player 1')
  await esc()
  expect($('.stage').classList.contains('picking')).toBe(false)
  expect(names()).toEqual(before)
})

test('clicking a fighter swaps only that one', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  const [stays] = names()
  const [next] = others()
  $('.fighter.p2').click()
  await nextTick()
  await click(`.tile[data-id="${next.id}"]`)
  await vi.advanceTimersByTimeAsync(1000)
  expect($('.stage').classList.contains('picking')).toBe(false)
  expect(names()).toEqual([stays, next.name])
})

test('a bout from the shelf ends the picking, and nobody half picked gets in', async () => {
  open(published(), `?p1=${one}&p2=${two}`)
  await click('.controls .pick')
  await click(`.tile[data-id="${others()[0].id}"]`)
  const card = $('.shelf button')
  await click('.shelf button')
  expect($('.stage').classList.contains('picking')).toBe(false)
  expect(names()).toEqual([card.dataset.a, card.dataset.b].map((id) => load(published()).skins.find((f) => f.id === id)!.name))
})

test('every link to another site opens in a new tab', async () => {
  let count = 0
  for (const path of ['/', '/rankings/', `/fighter/${one}/`, '/rules/']) {
    open(published(), '', path)
    await nextTick()
    const outside = all('a[href^=http]')
    count += outside.length
    for (const a of outside) expect([a.getAttribute('target'), a.getAttribute('rel')], a.textContent!).toEqual(['_blank', 'noopener'])
  }
  expect(count).toBeGreaterThanOrEqual(4)
})

test('the rankings always stand beside the ring, for all six stats or one', async () => {
  open()
  expect(all('.ranks li')).toHaveLength(raw.fighters.length)
  expect(text('.ranks li em')).toBe(raw.ladder[0]!.score.toFixed(1))
  await click('.ranks .tabs button:nth-child(3)')
  expect(text('.ranks .by')).toBe(english['axis.dev-loop'])
})

test('a click on a small chart opens the big one, where every logo is a link', async () => {
  open()
  await visit('/rankings/')
  const card = $('.map')
  const sheet = card.querySelector<HTMLDialogElement>('dialog')!
  expect(card.querySelectorAll('.dots circle')).toHaveLength(raw.ladder.length)
  expect(sheet.open).toBe(false)
  card.querySelector<HTMLElement>('.grow')!.click()
  await vi.advanceTimersByTimeAsync(20)
  expect(sheet.open).toBe(true)
  const links = [...sheet.querySelectorAll('.plot a')]
  expect(links).toHaveLength(raw.ladder.length)
  for (const a of links) expect(a.getAttribute('href')).toMatch(/^\/fighter\/[\w-]+\/$/)
  const parts = (within: Element[]) => new Set(within.map((el) => (el as HTMLElement).dataset.share!).filter((name) => !/^[xy] /.test(name)))
  const big = [...sheet.querySelectorAll('[data-share]')]
  expect(parts(big), 'every part of the card has a place to fly to').toEqual(parts([...card.querySelectorAll('[data-share]')].filter((el) => !big.includes(el))))
  links[0]!.dispatchEvent(new Event('focus'))
  await nextTick()
  expect(sheet.querySelector('.tell a')!.getAttribute('href')).toBe(links[0]!.getAttribute('href'))
  sheet.querySelector<HTMLElement>('.shut')!.click()
  // It flies back into its card first, and that takes as long as it takes.
  await vi.waitFor(() => expect(sheet.open).toBe(false), 5000)
  await nextTick()
  expect(sheet.querySelector('.plot')).toBeNull()
})

test('another ladder starts at its top', async () => {
  open()
  await visit('/rankings/')
  expect(all('.rungs .rung')).toHaveLength(raw.ladder.length)
  $('.rungs').scrollTop = 500
  await visit(`/rankings/${raw.axes[2]!.id}/`)
  expect($('.rungs').scrollTop).toBe(0)
})

test('whoever lost can be played by hand, and the ladder does not care', async () => {
  // First against last: the first two can draw, and then nobody lost.
  open(published(), `?p1=${one}&p2=${raw.ladder.at(-1)!.id}`)
  await vi.advanceTimersByTimeAsync(20)
  expect(text('.controls .play')).toBe(english['play.start'])
  await click('.controls .fight')
  await vi.advanceTimersByTimeAsync(WHOLE)
  const loser = $('.fighter.p1').classList.contains('ko') ? 1 : 2
  expect(text('.controls .play')).toContain('Not happy seeing')
  const ladder = text('.ranks')
  const tape = all('.hud .life').map((e) => e.getAttribute('aria-valuenow'))
  await click('.controls .play')
  expect($(`.hud .p${loser} .you`)).toBeTruthy()
  expect($('.controls .fight')).toBeNull()
  expect(all('.hud .life').map((e) => e.getAttribute('aria-valuenow'))).toEqual(['100', '100'])
  expect(tape).not.toEqual(['100', '100'])
  await vi.advanceTimersByTimeAsync(3000)
  expect(Number(text('.count b'))).toBeLessThan(60)
  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }))
  await nextTick()
  expect($('.count')).toBeNull()
  expect($('.controls .fight')).toBeTruthy()
  expect(text('.ranks')).toBe(ladder)
})

test('nobody swaps fighters in the middle of a game', async () => {
  open()
  await click('.controls .play')
  expect($('.count')).toBeTruthy()
  $('.fighter.p1').click()
  await nextTick()
  expect($('.select')).toBeNull()
  await click('.controls .quit')
  expect($('.count')).toBeNull()
})

test('a pop-up shares its class with nothing else, so its frame stays its own', () => {
  const files = import.meta.glob<string>('../src/**/*.{vue,css}', { query: '?raw', import: 'default', eager: true })
  const users = Object.entries(files).filter(([, text]) => /class="[^"]*\bpopup\b(?!-)/.test(text)).map(([name]) => name.split('/').pop())
  expect(users).toEqual(['SheetDialog.vue'])
})

test('all 24 programs open, with the code, and only the timed ones with times', async () => {
  const [timed, chore] = [Object.values(raw.groups).flat()[0]!, raw.chores[0]!]
  const shelf = window as { CompilerBenchCode?: unknown }
  shelf.CompilerBenchCode = { [one]: Object.fromEntries([timed, chore].map((job) => [job, { path: `jobs/${job}.x`, code: [[1, '// note'], [0, `\nreturn ${job} 42`]] }])) }
  open()
  await visit(`/fighter/${one}/`)
  const rows = all('.workout tbody button')
  expect(rows.map((b) => b.textContent)).toEqual([...Object.values(raw.groups).flat(), ...raw.chores])
  for (const [job, readings] of [[timed, 5], [chore, 2]] as const) {
    rows.find((b) => b.textContent === job)!.click()
    await vi.advanceTimersByTimeAsync(20)
    expect($('dialog[open] pre').textContent).toBe(`// note\nreturn ${job} 42`)
    expect($('dialog[open] pre [data-as=note]').textContent).toBe('// note')
    expect(all('dialog[open] .readings button')).toHaveLength(readings)
    expect(all('dialog[open] li')).toHaveLength(raw.fighters.filter((f) => f.skins.some((k) => k.more)).length)
    const names = () => all('dialog[open] li b').map((b) => b.textContent!)
    const before = names()
    await click('dialog[open] .readings .name')
    expect(names()).toEqual(before.toSorted((a, b) => a.localeCompare(b, 'en')))
    await click('dialog[open] .readings button')
    expect(names()).toEqual(before)
    await click('dialog[open] .shut')
  }
  delete shelf.CompilerBenchCode
})

test('in an open program the arrows go to the next program and the next language', async () => {
  const programs = [...Object.values(raw.groups).flat(), ...raw.chores]
  const press = async (key: string, on = 'dialog[open]') => {
    $(on).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
    await vi.advanceTimersByTimeAsync(20)
  }
  const [title, author] = [() => text('dialog[open] h2')!.split(' ')[0], () => text('dialog[open] .source b')]
  open()
  await visit(`/fighter/${one}/`)
  await click('.workout tbody button')
  await vi.advanceTimersByTimeAsync(20)
  const names = all('dialog[open] li b').map((b) => b.textContent)
  const at = names.indexOf(author()!)
  await press('ArrowDown')
  expect(author()).toBe(names[(at + 1) % names.length])
  await click('dialog[open] .step.up')
  expect(author()).toBe(names[at])
  await press('ArrowDown')
  const who = author()
  await press('ArrowLeft')
  expect([title(), author()]).toEqual([programs.at(-1), who])
  await press('ArrowRight')
  await click('dialog[open] .turn.next')
  expect([title(), author()]).toEqual([programs[1], who])
})

test('a program opened right after another was closed stays open', async () => {
  open()
  await visit(`/fighter/${one}/`)
  const [first, second] = all('.workout tbody button')
  first!.click()
  await vi.advanceTimersByTimeAsync(20)
  $('dialog[open] .shut').click()
  second!.click()
  await vi.advanceTimersByTimeAsync(20)
  $('dialog[open]').dispatchEvent(new Event('close')) // the browser's own one, late
  await vi.advanceTimersByTimeAsync(20)
  expect(text('dialog[open] h2')).toContain(second!.textContent)
})
