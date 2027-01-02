import { execFile, execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import type { EnvironmentOptions, Plugin, ViteBuilder } from 'vite'
import { defineConfig } from 'vitest/config'

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const ROOT = at('..')
const SITE = at('../site')
/** What Python works out for `pnpm dev`. See live() in engine/page.py. */
const MADE = at('../.work/dev')
const arena = (...args: string[]) => new Promise<string>((done) => {
  execFile('python3', ['arena.py', ...args], { cwd: ROOT, maxBuffer: 2 ** 25 }, (error, said, trouble) => { done(error ? trouble.trim() || error.message : '') })
})

/** The numbers of the public site, so nobody has to look at an empty ladder. At most one download a day, and none when this copy has its own. */
async function numbers(): Promise<string[]> {
  if (existsSync(at('../docs/data/numbers.json'))) return []
  const file = at('../.work/numbers.json')
  if (!existsSync(file) || Date.now() - statSync(file).mtimeMs > 864e5) {
    try {
      const answer = await fetch('https://compilerbench.github.io/leaderboards/data/numbers.json', { signal: AbortSignal.timeout(20_000) })
      if (!answer.ok) throw new Error(`the site says ${answer.status}`)
      const text = JSON.stringify(await answer.json())
      mkdirSync(at('../.work'), { recursive: true })
      writeFileSync(file, text)
    } catch (error) {
      console.warn(`The public numbers could not be had: ${(error as Error).message}`)
    }
  }
  return existsSync(file) ? [file] : []
}

/** `pnpm dev`: Python works out the numbers when it starts, and again when something they are made of changes. */
function live(): Plugin {
  const types: Record<string, string> = { js: 'text/javascript', html: 'text/html', json: 'application/json' }
  return {
    name: 'live',
    apply: (_, { command, isPreview }) => command === 'serve' && !isPreview && !process.env.VITEST,
    async configureServer(server) {
      const from = await numbers()
      const say = (trouble: string) => { if (trouble) server.config.logger.error(trouble, { timestamp: true }) }
      // Numbers that don't fit this code any more are no reason to show nothing.
      const first = await arena('dev', ...from)
      say(first && from.length ? first : '')
      if (first) say(await arena('dev'))
      let wait: NodeJS.Timeout | undefined, busy = false, again = false
      const renew = async () => {
        if (busy) { again = true; return }
        busy = true
        const trouble = await arena('dev', ...(first ? [] : from))
        busy = false
        if (again) { again = false; return renew() }
        if (trouble) say(trouble)
        else server.ws.send({ type: 'full-reload' })
      }
      server.watcher.add([at('../engine'), at('../fighters'), at('../docs/data')])
      server.watcher.on('all', (_, file) => {
        const path = relative(ROOT, file)
        if (!/^(?:engine|fighters|docs\/data)\//.test(path) || /__pycache__|\/(?:build|target|node_modules)\//.test(path)) return
        clearTimeout(wait)
        wait = setTimeout(() => { void renew() }, 200)
      })
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent((req.url ?? '').split('?')[0]!)
        const file = /^\/(?:assets\/(?:numbers|code\/[\w-]+)\.js|data\/numbers\.json)$/.test(path) ? path : /^\/results\/(?:index\.html)?$/.test(path) ? '/results/index.html' : ''
        if (!file || !existsSync(MADE + file)) return next()
        res.setHeader('content-type', `${types[file.split('.').at(-1)!]}; charset=utf-8`)
        res.setHeader('cache-control', 'no-store')
        res.end(readFileSync(MADE + file))
      })
    },
  }
}

/** Every language but English is a small script, because a page opened from disk can't read JSON files. */
function languages(): Plugin {
  return {
    name: 'languages',
    applyToEnvironment: (part) => part.name === 'client',
    apply: 'build',
    generateBundle() {
      for (const file of readdirSync(at('src/words'))) {
        const code = file.replace('.json', '')
        if (code === 'english') continue
        const words = JSON.stringify(JSON.parse(readFileSync(at(`src/words/${file}`), 'utf8')))
        this.emitFile({ type: 'asset', fileName: `words/${code}.js`, source: `(window.CompilerBenchWords??={}).${code}=${words}\n` })
      }
    },
  }
}

/** What is bundled is open licensed. The licences travel with it. */
const LICENCES: Record<string, [file: string, names: string[]]> = {
  client: ['FONT-LICENSES.txt', ['@fontsource/chakra-petch', '@fontsource-variable/saira']],
  ring: ['THREE-LICENSE.txt', ['three']],
  colours: ['GPU-LEXER-LICENSE.txt', ['gpu-lexer']],
}
function licences(): Plugin {
  return {
    name: 'licences',
    apply: 'build',
    applyToEnvironment: (part) => part.name in LICENCES,
    generateBundle() {
      const [fileName, names] = LICENCES[this.environment.name]!
      const source = names.map((name) => `${name}\n\n${readFileSync(at(`node_modules/${name}/LICENSE`), 'utf8').trim()}\n`).join('\n\n')
      this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

/** Every script of the site. Each is whole in itself, because a page opened from disk can't load modules. */
const PARTS: Record<string, [name: string, from: string]> = {
  client: ['app', 'src/main.ts'],
  early: ['early', 'src/early.ts'], // engine/page.py writes this one into the page
  ring: ['ring', 'src/ring/index.ts'], // everything 3D
  sound: ['sound', 'src/audio/index.ts'], // for when somebody turns the sound on
  colours: ['colours', 'src/colours/index.ts'], // for when somebody reads a program
}
const part = ([name, from]: [string, string]): EnvironmentOptions => ({
  consumer: 'client',
  build: {
    outDir: `${SITE}/assets`,
    emptyOutDir: false, // they share it, and buildApp empties it once
    copyPublicDir: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1000,
    cssCodeSplit: false,
    target: 'es2022',
    rollupOptions: {
      input: at(from),
      output: { format: 'iife', entryFileNames: `${name}.js`, assetFileNames: (file) => (file.names[0]?.endsWith('.css') ? 'app.css' : '[name][extname]') },
    },
  },
})
// The same address for both, so there is never a second one to look at.
const address = { host: '127.0.0.1', port: 8765, strictPort: true }

export default defineConfig(({ command, isPreview }) => ({
  base: './',
  publicDir: at('../docs'), // songs and pictures, for `pnpm dev`
  plugins: [vue({ features: { optionsAPI: false } }), live(), licences(), languages()],
  ...(command === 'build' && {
    environments: Object.fromEntries(Object.entries(PARTS).map(([name, its]) => [name, part(its)])),
    builder: {
      /** `pnpm build` is the whole site: every script, and then Python writes the pages around them. */
      async buildApp(builder: ViteBuilder) {
        rmSync(`${SITE}/assets`, { recursive: true, force: true })
        await Promise.all(Object.keys(PARTS).map((name) => builder.build(builder.environments[name]!)))
        execFileSync('python3', ['arena.py', 'render'], { cwd: ROOT, stdio: 'inherit' })
      },
    },
  }),
  ...(isPreview && { appType: 'mpa' as const, build: { outDir: SITE } }),
  // Looks at the files itself. On some Macs nothing reports a change, and a watcher on single files loses each one git replaces.
  server: { ...address, watch: { usePolling: true, interval: 400, binaryInterval: 1500 }, fs: { allow: [at('.'), at('../docs')] } },
  preview: address,
  test: { environment: 'happy-dom', css: true, globalSetup: './tests/once.ts', testTimeout: 30_000, hookTimeout: 30_000, include: ['tests/**/*.test.{ts,js}'] },
}))
