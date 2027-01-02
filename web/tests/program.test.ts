import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { moveBetween } from '../src/composables/useRoute'
import { beside, feats, load, programs } from '../src/lib/arena'
import { published } from './page'

const data = load(published())
const all = programs(data)
const $ = (q: string) => document.querySelector<HTMLElement>(q)
const $$ = (q: string) => [...document.querySelectorAll<HTMLElement>(q)]
const settle = () => vi.advanceTimersByTimeAsync(200)
let app: VueApp | null = null
async function open(address: string) {
  app?.unmount()
  window.history.replaceState(null, '', address)
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(App, { raw: published() })
  app.mount('#app')
  await settle()
}
const press = async (key: string, at: Element = document.body) => {
  at.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await settle()
}
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => {
  app?.unmount()
  app = null
  vi.useRealTimers()
})

test('every program is on one page, led by whoever is best at it', async () => {
  await open('/program/')
  expect($$('.corners a').map((a) => a.getAttribute('href'))).toEqual(all.map((job) => `/program/${job}/`))
  expect(new Set(all).size).toBe(24)
  for (const job of all) {
    const field = feats(data, job)
    expect(field.map((r) => r.n), job).toEqual(field.map((r) => r.n).toSorted((a, b) => a - b))
    expect($(`[data-row="${job}"] .faces`)!.title, job).toContain(field[0]!.f.name)
  }
})

test('a program opens with the code of the winner, and the numbers follow whoever you read', async () => {
  const job = all[4]!
  await open(`/program/${job}/`)
  const field = feats(data, job)
  expect([$('h1')!.textContent, $('.job .source b')!.textContent]).toEqual([job, field[0]!.f.name])
  expect($('.job .source b a')!.getAttribute('href')).toBe(`/fighter/${field[0]!.f.lang}/`)
  expect($('.job .readings b')!.textContent).toBe($('.job li [aria-pressed=true] em')!.textContent)
  $$('.job li button')[5]!.click()
  await settle()
  expect($('.job .source b')!.textContent).toBe(field[5]!.f.name)
  expect($('.job .readings b')!.textContent).toBe($('.job li [aria-pressed=true] em')!.textContent)
  expect($('.job .me')).toBeNull()
})

test('left and right go from program to program, all the way round', async () => {
  const last = all.at(-1)!
  expect([beside(data, last, 1), beside(data, all[0]!, -1)]).toEqual([all[0], last])
  await open(`/program/${last}/`)
  await press('ArrowRight')
  expect([window.location.pathname, $('h1')!.textContent]).toEqual([`/program/${all[0]}/`, all[0]])
  await press('ArrowLeft')
  expect(window.location.pathname).toBe(`/program/${last}/`)
  // Up and down belong to the page, until you are in the list.
  const reading = () => $('.job .source b')!.textContent
  const before = reading()
  await press('ArrowDown')
  expect(reading()).toBe(before)
  await press('ArrowDown', $('.job li button')!)
  expect(reading()).not.toBe(before)
})

test('a program opens out of its row like a category does, and a wrong name shows them all', async () => {
  const [list, one, two] = ['', all[0]!, all[1]!].map((id) => ({ page: 'program' as const, id }))
  expect([moveBetween(data, list!, one!), moveBetween(data, one!, list!), moveBetween(data, one!, two!)]).toEqual(['open', 'shut', 'sort'])
  await open('/program/nope/')
  expect($$('.corners a')).toHaveLength(all.length)
})
