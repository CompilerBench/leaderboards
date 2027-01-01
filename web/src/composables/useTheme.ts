import { ref, watchEffect } from 'vue'
import { place } from '../lib/places'
import { keep } from '../lib/storage'

/** The stage is also the colour theme of the whole page. */
export function useTheme() {
  const page = document.documentElement
  const stage = ref(Number(page.dataset.stage ?? place())) // early.ts already drew one, before anything was painted
  watchEffect(() => { page.dataset.stage = String(stage.value) })
  function pick(n: number) {
    stage.value = n
    keep('stage', String(n))
  }
  return { stage, pick }
}
