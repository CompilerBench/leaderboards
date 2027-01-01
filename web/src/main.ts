import { createApp } from 'vue'
import './styles/fonts.css'
import './styles/base.css'
import './styles/arena.css'
import './styles/buttons.css'
import './styles/moves.css'
import './styles/post.css'
import App from './App.vue'
import type { RawData } from './lib/types'
import { start } from './lib/words'
import { followPointer } from './page/pointer'

void start().then(() => {
  const data = document.getElementById('arena-data')
  if (data?.textContent) createApp(App, { raw: JSON.parse(data.textContent) as RawData }).mount('#app')
})
followPointer()
