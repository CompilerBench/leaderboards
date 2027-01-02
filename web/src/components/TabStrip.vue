<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { count } from '../lib/words'

/** The others of the same kind. The strip stays where it is, and the mark slides to whichever is open. */
const props = defineProps<{ tabs: { id: string; name: string; href: string; size?: number }[]; now: string }>()
const nav = ref<HTMLElement>()
const mark = ref<Record<string, string> | null>(null)
/** It is simply there the first time, and slides from then on. */
const slides = ref(false)
function place() {
  const tab = nav.value?.querySelector<HTMLElement>('[aria-current]')
  if (!nav.value || !tab) return
  mark.value = { width: `${tab.offsetWidth}px`, transform: `translate(${tab.offsetLeft}px, ${tab.offsetTop + tab.offsetHeight - 3}px)` }
  // On a phone the strip scrolls, and the open one has to be in sight.
  const left = tab.offsetLeft - (nav.value.clientWidth - tab.offsetWidth) / 2
  if (nav.value.scrollWidth > nav.value.clientWidth) nav.value.scrollTo?.({ left, behavior: slides.value ? 'smooth' : 'instant' })
}
let eyes: ResizeObserver | null = null
onMounted(() => {
  place()
  if (typeof ResizeObserver === 'undefined') return
  eyes = new ResizeObserver(place)
  for (const el of nav.value!.querySelectorAll('a')) eyes.observe(el)
})
onBeforeUnmount(() => eyes?.disconnect())
watch(() => [props.now, props.tabs.map((x) => x.name).join()], async () => {
  slides.value = true
  await nextTick()
  place()
})
</script>

<template>
  <nav ref="nav" class="strip">
    <a v-for="x in tabs" :key="x.id" :href="x.href" :aria-current="x.id === now ? 'page' : undefined">{{ x.name }}<i v-if="x.size">{{ count(x.size) }}</i></a>
    <span v-if="mark" class="strip-mark" :class="{ slides }" :style="mark" aria-hidden="true" />
  </nav>
</template>

<style>
.strip {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
  margin: .1rem 0 .9rem;
  box-shadow: inset 0 -1px var(--border);
}

.strip a {
  flex: none;
  padding: .5rem 0 .6rem;
  color: var(--muted);
  font: 700 .98rem/1.2 var(--body);
  text-decoration: none;
}

.strip a i {
  margin-left: .35rem;
  font: 600 .78rem/1 var(--body);
}

.strip [aria-current] {
  color: var(--ink);
}

.strip-mark {
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  border-radius: 2px;
  background: var(--teal);
  pointer-events: none;
}

@media (hover:hover) {
  .strip a:hover {
    color: var(--ink);
  }
}

@media (prefers-reduced-motion:no-preference) {
  .strip a {
    transition: color .25s;
  }

  .strip-mark.slides {
    transition: transform .4s cubic-bezier(.3, 1.3, .5, 1), width .4s cubic-bezier(.3, 1.3, .5, 1);
  }
}

@media (max-width:48rem) {
  .strip {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }
}
</style>
