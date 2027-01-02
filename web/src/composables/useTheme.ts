import { ref, watchEffect } from 'vue'
import { wield } from '../lib/cursor'
import { elsewhere, place } from '../lib/places'
import { keep } from '../lib/storage'

/** The stage is also the colour theme of the whole page. */
export function useTheme() {
  const page = document.documentElement
  const stage = ref(Number(page.dataset.stage ?? place())) // early.ts already drew one, before anything was painted
  watchEffect(() => {
    page.dataset.stage = String(stage.value)
    wield(page)
  })
  function pick(n: number) {
    stage.value = n
    keep('stage', String(n))
  }
  /** The Random button. Only a choice is remembered, so the next visit doesn't know about this. */
  function roam() { stage.value = elsewhere(stage.value) }
  return { stage, pick, roam }
}
