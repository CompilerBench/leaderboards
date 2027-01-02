// Only for `pnpm dev`. Nothing in src/ imports this folder, so it is never part of the site, and its words need no tokens.
import { createApp } from 'vue'
import '../src/early'
import '../src/styles/fonts.css'
import '../src/styles/base.css'
import '../src/styles/arena.css'
import '../src/styles/cursor.css'
import '../src/styles/buttons.css'
import '../src/styles/moves.css'
import type { RawData } from '../src/lib/types'
import { start } from '../src/lib/words'
import ReviewPage from './ReviewPage.vue'

void start().then(() => {
  const raw = (window as { CompilerBenchData?: RawData }).CompilerBenchData
  if (raw) createApp(ReviewPage, { raw }).mount('#app')
  else document.body.textContent = 'There are no numbers yet. The terminal with pnpm dev says why.'
})
