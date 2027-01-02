import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp, nextTick } from 'vue'
import type { App as VueApp } from 'vue'
import App from '../src/App.vue'
import { t } from '../src/lib/words'
import { published } from './page'

/** The 3D stage, as far as the page hears about it. */
const ring = await vi.hoisted(async () => ({ progress: (await import('vue')).ref(0) }))
vi.mock('../src/lib/ring', () => ({ progress: ring.progress, canDraw: () => true, openRing: async () => null, afterStage: async () => {}, loadBooth: async () => null, loadKit: async () => null }))

const raw = published()
let app: VueApp
const $ = (q: string) => document.querySelector<HTMLElement>(q)
/** Long enough for the way out. */
const LEAVE = 600
async function reach(p: number) {
  ring.progress.value = p
  await nextTick()
}

beforeEach(() => {
  vi.useFakeTimers()
  window.localStorage.clear()
  window.history.replaceState(null, '', '/')
  document.body.innerHTML = '<div id="app"></div>'
  ring.progress.value = 0
  app = createApp(App, { raw })
  app.mount('#app')
})
afterEach(() => {
  app.unmount()
  vi.useRealTimers()
})

test('the loader follows the 3D stage and leaves when its first frame is there', async () => {
  expect($('.loader')).toBeNull()
  await reach(0.3)
  expect($('.stage .loader')?.getAttribute('aria-valuenow')).toBe('30')
  expect($('.loader .champ.p1')?.textContent).toBe($('.hud .p1 h2')?.textContent)
  expect($('.loader .gags')?.textContent).toContain(t('loader.0'))
  await reach(0.8)
  expect($('.loader')?.style.getPropertyValue('--done')).toBe('0.8')
  await reach(1)
  await vi.advanceTimersByTimeAsync(LEAVE)
  expect($('.loader')).toBeNull()
})

test('without a 3D stage, or when it breaks, the drawn one is free at once', async () => {
  await reach(0.6)
  expect($('.loader')).not.toBeNull()
  await reach(0)
  expect($('.loader')).toBeNull()
})

test('nobody has to wait for it: fighting, playing and picking send it away', async () => {
  for (const button of ['.fight', '.play', '.pick']) {
    await reach(0.5)
    expect($('.loader'), button).not.toBeNull()
    $(`.controls ${button}`)!.click()
    await vi.advanceTimersByTimeAsync(LEAVE)
    expect($('.loader'), button).toBeNull()
    if (button === '.fight') { $('.controls .fight')!.click(); $('.controls .random')!.click() }
    if (button === '.play') { app.unmount(); app = createApp(App, { raw }); app.mount('#app') }
    await nextTick()
  }
})
