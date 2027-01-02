import { createApp } from 'vue'
import './styles/fonts.css'
import './styles/base.css'
import './styles/arena.css'
import './styles/cursor.css'
import './styles/buttons.css'
import './styles/moves.css'
import './styles/post.css'
import App from './App.vue'
import { find, load } from './lib/arena'
import { SHAPES, billboard, home } from './lib/billboard'
import type { Shape } from './lib/billboard'
import type { RawData } from './lib/types'
import { start } from './lib/words'
import { followPointer } from './page/pointer'

void start().then(() => {
  // engine/page.py writes the numbers into a script of their own, because every page needs them.
  const raw = (window as { CompilerBenchData?: RawData }).CompilerBenchData
  if (!raw) return
  // web/pictures.mjs asks for this when the site is built. Nobody else does.
  if (new URLSearchParams(window.location.search).has('pictures')) {
    const data = load(raw)
    Object.assign(window, { CompilerBenchPictures: {
      all: raw.fighters.map((f) => f.id).toSorted((a, b) => home(a) - home(b) || a.localeCompare(b)),
      shapes: Object.keys(SHAPES),
      take: async (lang: string, shape: Shape) => (await billboard(data, find(data, lang)!, shape)).toDataURL('image/jpeg', 0.86),
    } })
    return
  }
  createApp(App, { raw }).mount('#app')
})
followPointer()
