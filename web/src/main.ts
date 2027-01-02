import { createApp } from 'vue'
import './styles/fonts.css'
import './styles/base.css'
import './styles/arena.css'
import './styles/cursor.css'
import './styles/buttons.css'
import './styles/moves.css'
import './styles/post.css'
import App from './App.vue'
import type { RawData } from './lib/types'
import { start } from './lib/words'
import { followPointer } from './page/pointer'

void start().then(() => {
  // engine/page.py writes the numbers into a script of their own, because every page needs them.
  const raw = (window as { CompilerBenchData?: RawData }).CompilerBenchData
  if (raw) createApp(App, { raw }).mount('#app')
})
followPointer()
