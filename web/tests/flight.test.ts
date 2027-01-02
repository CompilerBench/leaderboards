import { afterEach, expect, test, vi } from 'vitest'
import { flies, fly } from '../src/lib/flight'

interface Flown { el: Element; frames: Keyframe[]; options: KeyframeAnimationOptions; playbackRate: number; play: ReturnType<typeof vi.fn>; cancel: ReturnType<typeof vi.fn>; finished: Promise<void> }
const made: Flown[] = []
function setup() {
  made.length = 0
  Element.prototype.animate = function (this: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
    const one = { el: this, frames, options, playbackRate: 1, play: vi.fn(), cancel: vi.fn(), finished: Promise.resolve() }
    made.push(one)
    return one as unknown as Animation
  } as never
  document.body.innerHTML = `<figure><b data-share="title">A</b><i data-share="gone">B</i><dialog><div><h2 data-share="title">A</h2><p data-share="new">C</p><p data-late>D</p></div></dialog></figure>`
  return [document.querySelector('figure')!, document.querySelector('dialog')!] as const
}
const animate = Object.getOwnPropertyDescriptor(Element.prototype, 'animate')
afterEach(() => {
  if (animate) Object.defineProperty(Element.prototype, 'animate', animate)
  else Reflect.deleteProperty(Element.prototype, 'animate')
})

test('what both have travels, and what only the window has comes in late', async () => {
  const [card, sheet] = setup()
  expect(flies(card, sheet)).toBe(true)
  const flight = fly(card, sheet)
  const of = (el: string) => made.filter((m) => m.el === sheet.querySelector(el))
  expect(of('h2')[0]!.frames[0]).toHaveProperty('transform')
  expect(of('[data-share=new]')[0]!.frames[0]).toEqual({ opacity: 0 })
  expect(of('[data-late]')[0]!.frames[0]).toEqual({ opacity: 0 })
  const ends = made.map(({ options: o }) => Number(o.delay) + Number(o.duration) + Number(o.endDelay))
  expect(new Set(ends).size, 'they end together, or turning round would pull them apart').toBe(1)
  await flight.landed
  flight.end()
  expect(made.every((m) => m.cancel.mock.calls.length === 1)).toBe(true)
  expect([sheet.className, sheet.querySelector('.flight-plate')]).toEqual(['', null])
})

test('the way back is the same way, backwards', () => {
  const [card, sheet] = setup()
  const flight = fly(card, sheet, true)
  expect(made.every((m) => m.playbackRate < 0 && m.play.mock.calls.length === 1)).toBe(true)
  flight.turn()
  expect(made.every((m) => m.playbackRate === 1 && m.play.mock.calls.length === 2)).toBe(true)
})

test('a card with nothing in common with the window does not fly', () => {
  const [card, sheet] = setup()
  for (const el of card.querySelectorAll(':scope > [data-share]')) el.remove()
  expect(flies(card, sheet)).toBe(false)
})

test('when the browser closes the window by itself, nothing of the flight stays', async () => {
  const { createApp, h, nextTick, ref } = await import('vue')
  const { default: SheetDialog } = await import('../src/components/SheetDialog.vue')
  const [card] = setup()
  card.querySelector('dialog')!.remove()
  Element.prototype.animate = function () {
    return { playbackRate: 1, play() {}, cancel() {}, finished: new Promise(() => {}) } as never
  }
  const open = ref(false)
  const app = createApp(() => h(SheetDialog, { label: 'x', from: () => card, open: open.value, 'onUpdate:open': (now: boolean) => { open.value = now } }, { default: () => h('p', { 'data-share': 'title' }, 'A') }))
  app.mount(card.appendChild(document.createElement('div')))
  const sheet = card.querySelector('dialog')!
  open.value = true
  for (let i = 0; i < 4; i++) await nextTick()
  expect([sheet.open, !!sheet.querySelector('.flight-plate')]).toEqual([true, true])
  sheet.close()
  sheet.dispatchEvent(new Event('close'))
  await nextTick()
  expect([open.value, sheet.classList.contains('flying'), sheet.querySelector('.flight-plate')]).toEqual([false, false, null])
  app.unmount()
})
