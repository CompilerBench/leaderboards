import { place } from './lib/places'
import { wish } from './lib/tongues'

// This runs inside the page, before app.js is here. It starts the download of the visitor's language, so app.js doesn't have to wait for it.
const code = wish()
const app = document.querySelector<HTMLScriptElement>('script[data-words]')
const words = app?.dataset.words
if (app && words && code !== 'english') {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'script'
  link.href = new URL(words.replace('*', code), new URL('../', app.src)).href
  document.head.append(link)
}

// The stage colours the whole page, so it is drawn before the first paint.
document.documentElement.dataset.stage = String(place())

// A post on X plays the game inside the post, and asks for it with ?card. See engine/share.py.
if (new URLSearchParams(window.location.search).has('card')) document.documentElement.classList.add('in-post')
