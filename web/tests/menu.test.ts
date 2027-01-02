import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp, nextTick } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import english from '../src/words/english.json'
import { published } from './page'

let app: VueApp
const $ = (q: string) => document.querySelector<HTMLElement>(q)!
const burger = () => $('.burger')
const isOpen = () => burger().getAttribute('aria-expanded') === 'true'
const settle = async () => { await nextTick(); await nextTick() }
async function open() {
  burger().click()
  await settle()
}
async function press(key: string, more: KeyboardEventInit = {}) {
  const e = new KeyboardEvent('keydown', { key, code: key, bubbles: true, cancelable: true, ...more })
  ;(document.activeElement ?? document.body).dispatchEvent(e)
  await settle()
  return e
}

beforeEach(() => {
  vi.stubGlobal('AudioContext', class {})
  window.localStorage.clear()
  window.history.replaceState(null, '', '/')
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(App, { raw: published() })
  app.mount('#app')
})
afterEach(() => {
  app.unmount()
  vi.unstubAllGlobals()
})

test('the menu button says what it opens, and the page behind waits', async () => {
  expect(burger().getAttribute('aria-label')).toBe(english['nav.menu'])
  expect($(`#${burger().getAttribute('aria-controls')}`).contains($('.bar nav'))).toBe(true)
  expect(isOpen()).toBe(false)
  expect($('#menu').getAttribute('role')).toBeNull()
  await open()
  expect(isOpen()).toBe(true)
  expect([$('#menu').getAttribute('role'), $('#menu').getAttribute('aria-modal')]).toEqual(['dialog', 'true'])
  expect(document.activeElement).toBe($('.bar nav [aria-current]'))
  expect($('main').hasAttribute('inert')).toBe(true)
})

test('there is one language menu, and it is in there', () => {
  expect(document.querySelectorAll('.bar select')).toHaveLength(1)
  expect($('#menu').contains($('.bar select'))).toBe(true)
})

test('the group chat is in there too, and opens beside the game', () => {
  const chat = $('#menu .chat')
  expect(chat.textContent).toBe(english['nav.chat'])
  expect(['href', 'target', 'rel'].map((name) => chat.getAttribute(name))).toEqual([published().chat, '_blank', 'noopener'])
})

test('so is the way to the results page, which the browser loads by itself', async () => {
  const plain = $('#menu .hr')
  expect([plain.textContent, plain.getAttribute('href'), plain.title]).toEqual([english['nav.plain'], '/results/', english['nav.plain.about']])
  let ours = true
  const stop = (e: Event) => { ours = e.defaultPrevented; e.preventDefault() }
  window.addEventListener('click', stop, { once: true })
  plain.click()
  expect(ours).toBe(false)
})

test('Esc, the cross and a tap beside it close the menu, and the button gets the focus back', async () => {
  for (const close of [() => press('Escape'), () => $('.bar .shut').click(), () => $('.menu').click()]) {
    await open()
    await close()
    await settle()
    expect(isOpen()).toBe(false)
    expect($('main').hasAttribute('inert')).toBe(false)
    expect(document.activeElement).toBe(burger())
  }
  await open()
  $('.tongue').click()
  await settle()
  expect(isOpen(), 'a tap inside keeps it').toBe(true)
})

test('a link closes it, also the one to the page you are on', async () => {
  await open()
  $('.bar nav a[href="/"]').click()
  await settle()
  expect(isOpen()).toBe(false)
  await open()
  $('.bar nav a[href="/rules/"]').click()
  await vi.waitFor(() => expect($('.cards')).toBeTruthy())
  expect(isOpen()).toBe(false)
  expect($('main').hasAttribute('inert')).toBe(false)
})

test('keys stay in the menu: no fight starts, no game ends, and Tab goes round', async () => {
  $('.controls .play').click()
  await settle()
  expect($('.count')).toBeTruthy()
  await open()
  await press('Escape')
  expect(isOpen()).toBe(false)
  expect($('.count'), 'Esc closed the menu and nothing else').toBeTruthy()
  await press('Escape')
  expect($('.count')).toBeNull()
  $('.controls .fight').focus()
  await open()
  await press('f')
  expect($('.controls .fight').textContent).toBe(english['controls.fight'])
  $('.bar select').focus()
  expect((await press('Tab')).defaultPrevented).toBe(true)
  expect(document.activeElement).toBe($('.bar .shut'))
  await press('Tab', { shiftKey: true })
  expect(document.activeElement).toBe($('.bar select'))
})

test('the sound button keeps its name and its key when only the bars are left', () => {
  const sound = $('.bar .sound')
  expect(sound.querySelector('span')!.textContent).toBe(english.sound)
  expect(sound.querySelector('i')!.getAttribute('aria-hidden')).toBe('true')
  expect([sound.dataset.key, sound.getAttribute('aria-pressed')]).toEqual(['M', 'false'])
})

test('M presses the sound button, though it sits outside the game', async () => {
  const pressed = vi.fn()
  // Caught on the way down, so no real sound starts.
  $('.bar').addEventListener('click', (e) => { e.stopPropagation(); pressed(e.target) }, { capture: true })
  await press('m')
  expect(pressed, 'nobody is at the game yet').not.toHaveBeenCalled()
  $('.controls .fight').focus()
  await press('m')
  expect(pressed.mock.calls).toEqual([[$('.bar .sound')]])
})
