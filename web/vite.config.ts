import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/** `pnpm dev` serves the real generated pages, with the built script swapped for live source. */
function realPage(): Plugin {
  return {
    name: 'real-page',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? '').split('?')[0]
        const page = /^\/((?:(?:rankings|category|fighter|fight|rules)\/(?:[\w-]+\/)?)?)(?:index\.html)?$/.exec(path ?? '')?.[1]
        if (page === undefined && path !== '/results/') return next()
        try {
          if (page === undefined) { // the results page has no script of ours
            res.setHeader('content-type', 'text/html')
            res.end(readFileSync(at('../docs/results/index.html')))
            return
          }
          const html = readFileSync(at(`../docs/${page}index.html`), 'utf8')
            .replace(/<link rel="(?:stylesheet|preload)" href="(?:\.\.\/)*assets\/[^>]*>\n?/g, '')
            .replace(/<script [^>]*src="(?:\.\.\/)*assets\/app\.js[^>]*><\/script>/, '<script type="module" src="/src/main.ts"></script>')
          res.setHeader('content-type', 'text/html')
          res.end(await server.transformIndexHtml(req.url ?? '/', html))
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

/** Every language but English is a small script, because a page opened from disk can't read JSON files. */
function languages(): Plugin {
  return {
    name: 'languages',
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
  ring: ['THREE-LICENSE.txt', ['three']],
  colours: ['GPU-LEXER-LICENSE.txt', ['gpu-lexer']],
}
function licences(mode: string): Plugin {
  const [fileName, names] = LICENCES[mode] ?? ['FONT-LICENSES.txt', ['@fontsource/chakra-petch', '@fontsource-variable/saira']]
  return {
    name: 'licences',
    apply: 'build',
    generateBundle() {
      const source = names
        .map((name) => `${name}\n\n${readFileSync(at(`node_modules/${name}/LICENSE`), 'utf8').trim()}\n`)
        .join('\n\n')
      this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

/** The scripts next to app.js. `vite build --mode ring` makes one. */
const PARTS: Record<string, string> = {
  early: 'src/early.ts', // engine/page.py writes this one into the page
  ring: 'src/ring/index.ts', // everything 3D
  sound: 'src/audio/index.ts', // for when somebody turns the sound on
  colours: 'src/colours/index.ts', // for when somebody reads a program
}

export default defineConfig(({ mode }) => ({
  base: './',
  publicDir: at('../docs'), // so data/ links work in dev
  plugins: [vue({ features: { optionsAPI: false } }), realPage(), (mode in LICENCES || !(mode in PARTS)) && licences(mode), !(mode in PARTS) && languages()],
  build: {
    outDir: at('../docs/assets'),
    emptyOutDir: !(mode in PARTS),
    copyPublicDir: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 800,
    cssCodeSplit: false,
    target: 'es2022',
    rollupOptions: {
      input: at(PARTS[mode] ?? 'src/main.ts'),
      // Classic scripts: docs/index.html also has to open straight from disk.
      output: { format: 'iife', entryFileNames: mode in PARTS ? `${mode}.js` : 'app.js', assetFileNames: (file) => (file.names[0]?.endsWith('.css') ? 'app.css' : '[name][extname]') },
    },
  },
  server: { fs: { allow: [at('.'), at('../docs')] } }, // the tests and dev server read the real page
  test: { environment: 'happy-dom', css: true, globalSetup: './tests/once.ts', testTimeout: 30_000, hookTimeout: 30_000, include: ['tests/**/*.test.{ts,js}'] },
}))
