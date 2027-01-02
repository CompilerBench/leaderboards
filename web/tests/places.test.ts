import { beforeEach, expect, test, vi } from 'vitest'
import { useTheme } from '../src/composables/useTheme'
import { STAGES } from '../src/lib/places'

/** The script in the head runs, and then the app takes over. */
async function visit() {
  document.documentElement.dataset.stage = '0'
  vi.resetModules()
  await import('../src/early')
  const drawn = Number(document.documentElement.dataset.stage)
  const theme = useTheme()
  expect(theme.stage.value, 'the app keeps the stage that is already on the screen').toBe(drawn)
  return theme
}

beforeEach(() => window.localStorage.clear())

test('every visit draws a stage, and each of them gets its turn', async () => {
  const dice = vi.spyOn(Math, 'random')
  for (const n of STAGES) {
    dice.mockReturnValue((n + .5) / STAGES.length)
    expect((await visit()).stage.value).toBe(n)
  }
  dice.mockRestore()
  expect(window.localStorage.getItem('stage'), 'only a choice is remembered').toBeNull()
})

test('whoever chose a stage gets that one', async () => {
  ;(await visit()).pick(2)
  for (let n = 0; n < 8; n++) expect((await visit()).stage.value).toBe(2)
})

test('nonsense in the storage is ignored', async () => {
  for (const junk of ['', '9', '-1', 'map']) {
    window.localStorage.setItem('stage', junk)
    expect(STAGES).toContain((await visit()).stage.value)
  }
})
