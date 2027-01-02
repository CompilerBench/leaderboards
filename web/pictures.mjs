/**
 * Takes the picture every language shows when somebody shares a link to it.
 *   pnpm pictures [rust go ...]
 * Needs the built and rendered site in docs/, and Chrome. CHROME says where it is, if it is somewhere unusual.
 * Without the pictures, links show docs/images/preview.jpg. See engine/share.py.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = new URL('../docs/', import.meta.url)
const out = fileURLToPath(new URL('images/fighters/', site))
const chrome = [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p))
if (!chrome) throw new Error('Chrome is not installed here. Say where it is with CHROME=/path/to/chrome.')
if (!existsSync(new URL('index.html', site))) throw new Error('The site is not built yet. Run pnpm build here and then python3 arena.py render.')

const home = mkdtempSync(join(tmpdir(), 'compilerbench-pictures-'))
// The same software renderer everywhere, so a picture only changes when the fighter does.
const browser = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', `--user-data-dir=${home}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
try {
  const url = await new Promise((done, fail) => {
    let said = ''
    browser.stderr.on('data', (d) => { said += d; const m = /ws:\/\/\S+/.exec(said); if (m) done(m[0]) })
    browser.on('exit', () => fail(new Error(`Chrome did not start: ${said.slice(-400)}`)))
    browser.on('error', fail)
  })
  const socket = new WebSocket(url)
  await new Promise((done) => { socket.onopen = done })
  const waiting = new Map()
  // If Chrome goes away in the middle, whoever waits for an answer hears about it.
  socket.onclose = () => { for (const answer of waiting.values()) answer({ error: { message: 'Chrome is gone.' } }) }
  let count = 0, sessionId
  socket.onmessage = ({ data }) => { const m = JSON.parse(data); waiting.get(m.id)?.(m); waiting.delete(m.id) }
  const send = (method, params = {}) => new Promise((done, fail) => {
    const id = ++count
    waiting.set(id, (m) => (m.error ? fail(new Error(`${method}: ${m.error.message}`)) : done(m.result)))
    socket.send(JSON.stringify({ id, method, params, sessionId }))
  })
  const run = async (expression) => {
    const { result, exceptionDetails: wrong } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
    if (wrong) throw new Error(wrong.exception?.description ?? wrong.text)
    return result.value
  }
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  sessionId = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId
  await send('Page.enable')
  await send('Page.navigate', { url: new URL('index.html?pictures&l=english', site).href })
  const until = Date.now() + 30_000
  while (!(await run('!!window.CompilerBenchPictures'))) {
    if (Date.now() > until) throw new Error('The page did not start.')
    await new Promise((done) => { setTimeout(done, 50) })
  }
  const { all, shapes } = await run('({ all: CompilerBenchPictures.all, shapes: CompilerBenchPictures.shapes })')
  const wanted = process.argv.slice(2)
  const began = Date.now()
  mkdirSync(out, { recursive: true })
  // The same stage one after another, because building a stage takes the longest.
  for (const lang of all.filter((l) => !wanted.length || wanted.includes(l))) for (const shape of shapes) {
    const jpeg = await run(`CompilerBenchPictures.take(${JSON.stringify(lang)}, ${JSON.stringify(shape)})`)
    writeFileSync(join(out, `${lang}-${shape}.jpg`), Buffer.from(jpeg.split(',')[1], 'base64'))
  }
  for (const file of readdirSync(out)) if (!all.some((l) => shapes.some((s) => file === `${l}-${s}.jpg`))) rmSync(join(out, file)) // its language left
  console.log(`Pictures of ${wanted.length || all.length} languages in ${Math.round((Date.now() - began) / 1000)} s, in docs/images/fighters.`)
  socket.close()
} finally {
  if (browser.exitCode === null && browser.signalCode === null) {
    const gone = new Promise((done) => { browser.once('exit', done) })
    browser.kill()
    await gone
  }
  rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
