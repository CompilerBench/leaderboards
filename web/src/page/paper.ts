import type { Storm } from './storm'

/** What browsers with the HTML-in-canvas API add. It is an experiment: nobody else has these, and they may still change. */
type Drawer = HTMLCanvasElement & { requestPaint?: () => void; getElementImageDefaultSize?: (el: Element) => { width: number; height: number } }
type Maker = WebGL2RenderingContext & { texElementSubImage2D?: (target: number, level: number, x: number, y: number, el: Element) => void }

/** Only with every part of it there. Otherwise the storm over the real, moving panels is the whole show. */
export const canCopy = () => typeof WebGL2RenderingContext !== 'undefined' && 'requestPaint' in HTMLCanvasElement.prototype && 'texElementSubImage2D' in WebGL2RenderingContext.prototype

/**
 * The page as a picture, so the blow can bend its letters like water. A copy of the page lives inside the canvas for as long as the ultimate does.
 * Nobody can reach that copy: no clicks, no Tab key, no screen reader. The real page below is never touched.
 */
export function createPaper(storm: Storm, canvas: HTMLCanvasElement): { stop(): void } | null {
  const app = document.querySelector<HTMLElement>('.app')
  if (!app || !canCopy()) return null
  const gl = storm.gl as Maker
  const stand = canvas as Drawer
  const copy = app.cloneNode(true) as HTMLElement
  // Matched up before anything is taken out of the copy. Only what is on the page can be scrolled, so that happens below.
  const twins = [...copy.querySelectorAll('*')]
  const scrolled = [...app.querySelectorAll('*')].flatMap((el, i) => (el.scrollTop || el.scrollLeft ? [[twins[i]!, el.scrollLeft, el.scrollTop] as const] : []))
  // A copied canvas is empty, so its picture is copied by hand. The stage shows itself.
  const drawn = [...app.querySelectorAll('canvas')]
  for (const [i, el] of [...copy.querySelectorAll('canvas')].entries()) if (!el.closest('.stage') && drawn[i]?.width) el.getContext('2d')?.drawImage(drawn[i], 0, 0)
  for (const el of copy.querySelectorAll('.stage')) el.replaceChildren()
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id')
  // In a copy every entrance would start over, with words that are not there yet.
  const calm = document.createElement('style')
  calm.textContent = '.paper, .paper *, .paper *::before, .paper *::after { animation: none !important; transition: none !important; }'
  const sheet = document.createElement('div')
  sheet.inert = true
  sheet.setAttribute('drawable', '')
  sheet.className = 'paper'
  sheet.style.cssText = `position:relative;overflow:hidden;width:${window.innerWidth}px;height:${window.innerHeight}px;background:${getComputedStyle(document.body).background}`
  const box = app.getBoundingClientRect()
  copy.style.cssText += `;position:absolute;left:${box.left}px;top:${box.top}px;width:${box.width}px`
  sheet.append(calm, copy)
  stand.setAttribute('content', 'drawable')
  stand.setAttribute('layoutsubtree', '') // what it was called before Chrome 155
  stand.append(sheet)
  for (const [el, x, y] of scrolled) el.scrollTo(x, y)
  const texture = gl.createTexture()
  let done = false
  function paint() {
    if (done) return
    try {
      const fit = stand.getElementImageDefaultSize?.(sheet) ?? { width: window.innerWidth * window.devicePixelRatio, height: window.innerHeight * window.devicePixelRatio }
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, Math.round(fit.width), Math.round(fit.height))
      gl.texElementSubImage2D!(gl.TEXTURE_2D, 0, 0, 0, sheet)
      if (gl.getError()) return
      done = true
      storm.hold(texture)
    } catch { /* an older or newer shape of the API: the storm does without */ }
  }
  canvas.addEventListener('paint', paint)
  storm.pose()
  stand.requestPaint?.()
  return {
    stop() {
      canvas.removeEventListener('paint', paint)
      storm.hold(null)
      sheet.remove()
    },
  }
}
