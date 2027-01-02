/** The mouse is drawn here, in the colour of the stage. Every shape is 32 by 32, which every browser takes. */
const draw = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" stroke="#0b0912" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
/** An arrow cut out of two planes. */
const arrow = (color: string) => draw(`<path d="M3 3L26 13 15.500 16.500 12 27Z" fill="#fff"/><path d="M3 3L15.500 16.500 12 27Z" fill="${color}" stroke="none"/><path d="M3 3L26 13 15.500 16.500 12 27Z" fill="none"/>`)
/** A glove that points, for whatever can be pressed: the cuff, the hand, the folded fingers and a shine on the one that clicks. */
const hand = (color: string) => draw(`<g transform="rotate(-9 12 3)"><path d="M11.200 24.600H25.600V30H11.200Z" fill="#fff"/>`
  + `<path d="M9.500 16.500V5A2.700 2.700 0 0 1 14.900 5V12.500C15 10.400 19 10.400 19 12.900 19.200 11.400 23 11.500 23 14 23.400 12.800 26.600 13.200 26.600 15.800V19C26.600 22 25.300 23.300 24.600 25H12.200C10.500 22.300 7.700 20.200 5.400 17.700 3.800 15.600 6.400 13.400 8.200 15Z" fill="${color}"/>`
  + `<path d="M14.900 12.500V16M19 12.900V16.400M23 14V17" fill="none" stroke-width="1.400"/><path d="M12 5.200V9" stroke="#fff" stroke-width="1.500"/></g>`)
/** A boxing glove, for whatever starts a fight. It stands upright and then leans into the corner. */
const glove = (color: string) => draw(`<g transform="translate(16.500 16.500) rotate(-42)"><path d="M-5.500 7.500H5.500V12.500H-5.500Z" fill="#fff"/><path d="M-5.500 8C-8 4-8.500-1-7.500-6-6.500-11-3-14 1-14 6-14 8.500-10 8.500-5 8.500 0 7.500 4 5.500 8Z" fill="${color}"/>`
  + `<path d="M-7.800-3C-11-3-12.500 0-11 3-9.500 6-6 6.500-3.500 4.500-1.500 3-1.500 0-3-1" fill="${color}"/><path d="M-3.500-9.500C-2-11.500 1-12 3.500-11" fill="none" stroke="#fff" stroke-width="1.600"/></g>`)
/** The two numbers are the exact spot it points at. A browser that can't show the picture takes the usual shape. */
const css = (svg: string, spot: string, usual: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${spot}, ${usual}`

/** styles/cursor.css says where each one goes. */
export const cursors = (color: string) => ({ '--aim': css(arrow(color), '3 3', 'default'), '--press': css(hand(color), '12 2', 'pointer'), '--punch': css(glove(color), '7 5', 'pointer') })
export function wield(page: HTMLElement) {
  // Not --teal: that one fades from stage to stage, so at this moment it is still the old one.
  const color = getComputedStyle(page).getPropertyValue('--mouse').trim() || '#fff'
  for (const [name, value] of Object.entries(cursors(color))) page.style.setProperty(name, value)
}
