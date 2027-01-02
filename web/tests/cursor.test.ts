import { expect, test } from 'vitest'
import { cursors } from '../src/lib/cursor'

test('all shapes are pictures in the colour of the stage, with a usual shape behind them', () => {
  const { '--aim': aim, '--press': press, '--punch': punch } = cursors('#66c0f4')
  for (const [css, usual] of [[aim, 'default'], [press, 'pointer'], [punch, 'pointer']] as const) {
    const [, picture, spot, last] = /^url\("data:image\/svg\+xml,([^"]*)"\) (\d+ \d+), (\w+)$/.exec(css)!
    expect(last).toBe(usual)
    expect(spot!.split(' ').every((n) => Number(n) < 32)).toBe(true)
    const svg = new DOMParser().parseFromString(decodeURIComponent(picture!), 'image/svg+xml').documentElement
    expect([svg.tagName, svg.getAttribute('width'), svg.getAttribute('height')]).toEqual(['svg', '32', '32'])
    expect(svg.outerHTML).toContain('#66c0f4')
  }
})
