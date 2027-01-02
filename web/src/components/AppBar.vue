<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useArena } from '../composables/useArena'
import type { Route } from '../lib/address'
import { link, parse, plain, same } from '../lib/address'
import { TONGUES, speak, t, tongue } from '../lib/words'

const props = defineProps<{ route: Route }>()
const { data } = useArena()
/** On a phone the pages and the language live in a panel at the side. On a wide screen they are simply in the bar. */
const open = defineModel<boolean>('open', { default: false })
const TABS = ['arena', 'rankings', 'category', 'program', 'rules'] as const
/** The logo of X, where the group chat is. */
const X = 'M18.244 2.250h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231zm-1.161 17.520h1.833L7.084 4.126H5.117z'
/** Dressed for the office. */
const TIE = 'M8.500 2h7l-1.800 4.300L16.500 17 12 22l-4.500-5 2.800-10.700z'
const burger = ref<HTMLElement>()
const drawer = ref<HTMLElement>()

async function show() {
  open.value = true
  await nextTick()
  const at = drawer.value?.querySelector<HTMLElement>('[aria-current]') ?? drawer.value?.querySelector<HTMLElement>('nav a')
  at?.focus({ preventScroll: true })
}
async function close(back = true) {
  if (!open.value) return
  open.value = false
  await nextTick()
  if (back) burger.value?.focus({ preventScroll: true })
}
/** A link to the page you are on changes nothing, so nothing else would close the panel. */
function tap(page: Route['page']) { if (same(props.route, parse(page === 'arena' ? '' : page)!)) void close() }

/** While it is open every key belongs to it. The game behind must not hear a thing. */
function key(e: KeyboardEvent) {
  if (!open.value) return
  e.stopPropagation()
  if (e.key === 'Escape') {
    e.preventDefault()
    void close()
  }
  if (e.key !== 'Tab') return
  const stops = [...(drawer.value?.querySelectorAll<HTMLElement>('button,a,select') ?? [])]
  const now = stops.indexOf(document.activeElement as HTMLElement)
  const next = now < 0 ? 0 : now + (e.shiftKey ? -1 : 1)
  if (now >= 0 && stops[next]) return
  e.preventDefault()
  stops.at(next % stops.length)?.focus()
}
// A new page takes the focus to its own title. The same page gives it back to the button.
watch(() => props.route, (now, was) => close(now.page === was.page))

const wide = window.matchMedia('(min-width:42.01rem)')
const turned = () => { if (wide.matches) void close(false) }
onMounted(() => {
  window.addEventListener('keydown', key, { capture: true })
  wide.addEventListener('change', turned)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', key, { capture: true })
  wide.removeEventListener('change', turned)
})
</script>

<template>
  <header class="bar">
    <a class="brand" :href="link('arena')">Compiler<b>Bench</b></a>
    <!-- Tapping beside the panel lands on .menu itself. -->
    <div class="menu" :class="{ open }" @click.self="close()">
      <div id="menu" ref="drawer" class="drawer" :role="open ? 'dialog' : undefined" :aria-modal="open || undefined" :aria-label="open ? t('nav.menu') : undefined">
        <button type="button" class="shut" :aria-label="t('nav.close')" @click="close()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" /></svg></button>
        <nav :aria-label="t('nav.main')">
          <a v-for="page in TABS" :key="page" :href="link(page)" :aria-current="(route.page === 'compare' ? 'category' : route.page) === page ? 'page' : undefined" @click="tap(page)">{{ t(`nav.${page}`) }}</a>
        </nav>
        <a class="chat" :href="data.chat" target="_blank" rel="noopener" :title="t('nav.chat')"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="X" /></svg>{{ t('nav.chat') }}</a>
        <a class="chat hr" :href="plain()" :title="t('nav.plain.about')"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="TIE" /></svg>{{ t('nav.plain') }}</a>
        <label v-if="TONGUES.length > 1" class="tongue">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18" /></svg><span class="sr">{{ t('nav.language') }}</span>
          <select :value="tongue" @change="speak(($event.target as HTMLSelectElement).value)"><option v-for="l in TONGUES" :key="l.code" :value="l.code" :lang="l.web">{{ l.name }}</option></select>
        </label>
      </div>
    </div>
    <slot />
    <button ref="burger" type="button" class="burger" :aria-label="t('nav.menu')" :aria-expanded="open" aria-controls="menu" @click="show"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6.500H21M4.500 12H19.500M3 17.500H18" /></svg></button>
  </header>
</template>

<style>
.bar {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 1.6rem;
  height: 3.6rem;
  padding: 0 1.3rem;
  background: linear-gradient(180deg, color-mix(in srgb, var(--card) 88%, #fff), var(--card));
  border-bottom: 1px solid var(--border);
}

.brand {
  font: italic 900 1.45rem/1 var(--shout);
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ink);
}

.brand b {
  color: var(--teal);
  text-shadow: 0 0 1.2rem color-mix(in srgb, var(--teal) 60%, transparent);
}

.bar nav {
  display: flex;
  flex: 1;
  height: 100%;
  gap: .2rem;
}

.bar nav a {
  position: relative;
  display: grid;
  place-items: center;
  padding: 0 1.1rem;
  color: var(--muted);
  font: 700 1rem/1 var(--shout);
  text-transform: uppercase;
  text-decoration: none;
}

.bar nav a:hover,
.bar nav [aria-current] {
  color: var(--ink);
}

.bar nav a::before {
  content: "";
  position: absolute;
  inset: .55rem 0;
  z-index: -1;
  transform: skewX(-14deg) scaleX(0);
  border-radius: .3rem;
  background: color-mix(in srgb, var(--glow) 55%, transparent);
}

.bar nav a:hover::before {
  transform: skewX(-14deg);
  opacity: .5;
}

.bar nav [aria-current]::before {
  transform: skewX(-14deg);
  opacity: 1!important;
  box-shadow: 0 0 1.2rem var(--glow), inset 0 -.18rem 0 var(--teal);
}

.bar .sound {
  min-height: 2.3rem;
  padding: .3rem .8rem;
  border: 1px solid var(--border);
  border-radius: .5rem;
  background: var(--bg);
  color: var(--ink);
  font: 700 .85rem/1 var(--shout);
  text-transform: uppercase;
  cursor: var(--press);
}

.bar .sound[aria-pressed=true] {
  border-color: var(--teal);
  box-shadow: 0 0 1rem color-mix(in srgb, var(--glow) 60%, transparent);
}

@media (prefers-reduced-motion:no-preference) {
  .bar nav a::before {
    transition: transform .28s cubic-bezier(.3, 1.4, .5, 1), opacity .2s, box-shadow .3s;
  }

  .bar nav a,
  .bar .sound {
    transition: color .2s, border-color .2s, box-shadow .2s;
  }
}
.bar .chat {
  display: flex;
  align-items: center;
  gap: .4rem;
  color: var(--muted);
  font: 700 .9rem/1 var(--shout);
  text-decoration: none;
  white-space: nowrap;
}

.bar .chat:hover {
  color: var(--ink);
}

.bar .chat svg {
  width: 1rem;
  height: 1rem;
  flex: none;
  fill: currentcolor;
}

.tongue {
  display: flex;
  flex: 0 1 auto;
  min-width: 6.5rem;
  align-items: center;
  gap: .3rem;
  margin-left: auto;
  color: var(--muted);
}

.tongue svg {
  width: 1.05rem;
  height: 1.05rem;
  flex: none;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.7;
}

.tongue select {
  margin: 0;
  min-height: 2.2rem;
  max-width: 9.5rem;
  padding: .2rem .3rem;
  border: 1px solid transparent;
  border-radius: .35rem;
  background: none;
  color: inherit;
  font: 600 .86rem/1 var(--body);
  cursor: var(--press);
}

.tongue:hover,
.tongue:focus-within {
  color: var(--ink);
}

.tongue select:hover,
.tongue select:focus-visible {
  border-color: var(--teal);
  background: color-mix(in srgb, var(--glow) 24%, transparent);
  box-shadow: 0 0 .9rem color-mix(in srgb, var(--glow) 40%, transparent);
}

.tongue option {
  background: var(--card);
  color: var(--ink);
}

/* On a wide screen the panel is not there: what is in it stands in the bar. */
.menu,
.drawer {
  display: contents;
}

.burger,
.bar .shut {
  display: none;
}

@media (min-width:42.01rem) and (max-width:94rem) {
  .bar {
    gap: .95rem;
  }

  .bar nav {
    gap: 0;
  }

  .bar nav a {
    padding: 0 .72rem;
  }
}

/* Just wider than a phone there is only room for its icon. */
@media (min-width:42.01rem) and (max-width:79.9rem) {
  .bar {
    gap: .7rem;
    padding: 0 .8rem;
  }

  .bar nav a {
    padding: 0 .55rem;
  }

  .bar .chat {
    padding: .5rem .2rem;
    font-size: 0;
  }
}

@media (min-width:42.01rem) and (max-width:72rem) {
  .bar {
    gap: .4rem;
  }

  .bar nav a {
    padding: 0 .4rem;
    font-size: .86rem;
  }

  /* The globe is the whole menu here. */
  .tongue {
    position: relative;
    min-width: 0;
    padding: .5rem .2rem;
  }

  .tongue select {
    position: absolute;
    inset: 0;
    width: 100%;
    min-height: 0;
    opacity: 0;
  }

  .tongue:focus-within {
    outline: 2px solid var(--teal);
    border-radius: .35rem;
  }
}

@media (min-width:42.01rem) and (max-width:50rem) {
  .bar {
    gap: .3rem;
  }

  .bar nav a {
    padding: 0 .16rem;
    font-size: .74rem;
  }

  .brand {
    font-size: 1.3rem;
  }
}

/* One row: the name, and two buttons that bring their own room. engine/page.py draws the same height before this is here. */
@media (max-width:42rem) {
  .bar {
    gap: 0;
    height: 3.25rem;
    padding: 0 .3rem 0 .8rem;
  }

  /* Above the messages, and above everything on the stage. */
  .bar:has(.open) {
    z-index: 25;
  }

  :root:has(.menu.open) {
    overflow: hidden;
  }

  .brand {
    margin-right: auto;
  }

  .bar :is(.sound, .burger, .shut) {
    position: relative;
    isolation: isolate;
    flex: none;
    display: grid;
    place-content: center;
    width: 2.75rem;
    height: 2.75rem;
    min-height: 0;
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
    color: var(--ink);
    cursor: var(--press);
  }

  .bar :is(.sound, .burger, .shut)::before {
    content: "";
    position: absolute;
    inset: .32rem .22rem;
    z-index: -1;
    transform: skewX(-14deg);
    border: 1px solid var(--border);
    border-radius: .3rem;
    background: var(--bg);
  }

  .bar :is(.burger, .shut) svg {
    width: 1.3rem;
    height: 1.3rem;
    fill: none;
    stroke: currentcolor;
    stroke-width: 2.4;
    stroke-linecap: round;
  }

  .menu {
    position: fixed;
    inset: 0;
    z-index: 1;
    display: block;
    overflow: hidden;
    visibility: hidden;
    touch-action: none;
  }

  .menu.open {
    visibility: visible;
    view-transition-name: menu;
  }

  .drawer,
  .menu::after {
    --wide: min(18rem, 80vw);
  }

  .menu::before,
  .menu::after {
    content: "";
    position: absolute;
    inset: 0 -5rem;
    background: rgb(8 6 14/.76);
    transform: translateX(100%) skewX(-4deg);
  }

  .menu::after {
    left: auto;
    width: calc(var(--wide) + 5rem);
    border-left: 3px solid var(--teal);
    background: linear-gradient(180deg, color-mix(in srgb, var(--glow) 34%, var(--card)), var(--card) 24rem);
    box-shadow: 0 0 2.6rem color-mix(in srgb, var(--glow) 60%, transparent);
    transform: translateX(120%) skewX(-4deg);
  }

  .menu.open::before,
  .menu.open::after {
    transform: skewX(-4deg);
  }

  .drawer {
    position: absolute;
    inset: 0 0 0 auto;
    z-index: 1;
    display: flex;
    flex-direction: column;
    width: var(--wide);
    padding: .25rem .3rem 1.4rem 2.4rem;
    overflow: hidden auto;
    overscroll-behavior: contain;
    touch-action: pan-y;
    transform: translateX(120%);
  }

  .open .drawer {
    transform: none;
  }

  .bar .shut {
    align-self: flex-end;
  }

  .bar nav {
    flex: none;
    flex-direction: column;
    gap: .5rem;
    height: auto;
    margin: .8rem 1rem 1.4rem 0;
  }

  .bar nav a {
    isolation: isolate;
    place-items: center start;
    height: 3.2rem;
    padding: 0 1.4rem;
    font-size: 1.3rem;
  }

  .bar nav a::before {
    inset: 0;
  }

  .bar nav a:not([aria-current])::before {
    transform: skewX(-14deg);
    opacity: .4;
  }

  .bar .chat {
    gap: .7rem;
    min-height: 2.75rem;
    margin: 0 1rem 1rem 0;
    color: var(--ink);
    font-size: 1.1rem;
  }

  .bar .chat svg {
    width: 1.2rem;
    height: 1.2rem;
    margin: 0 .1rem;
  }

  .tongue {
    gap: .7rem;
    margin: 0 1rem 0 0;
    padding-top: 1.3rem;
    border-top: 1px solid var(--border);
    color: var(--ink);
  }

  .tongue svg {
    width: 1.4rem;
    height: 1.4rem;
  }

  /* Smaller letters than this make an iPhone zoom in. */
  .tongue select {
    flex: 1;
    min-width: 0;
    max-width: none;
    min-height: 2.75rem;
    padding: .2rem .6rem;
    border-color: var(--border);
    background: var(--bg);
    font-size: 1rem;
  }
}

@media (max-width:42rem) and (prefers-reduced-motion:no-preference) {
  .menu {
    transition: visibility 0s .24s;
  }

  .menu.open {
    transition-delay: 0s;
  }

  .drawer,
  .menu::before,
  .menu::after {
    transition: transform .24s cubic-bezier(.3, .9, .3, 1);
  }

  .open .drawer :is(nav a, .chat, .tongue) {
    animation: menu-tab .34s cubic-bezier(.2, 1.3, .4, 1) .05s backwards;
  }

  .open .drawer nav a:nth-child(2) {
    animation-delay: .09s;
  }

  .open .drawer nav a:nth-child(3) {
    animation-delay: .13s;
  }

  .open .drawer nav a:nth-child(4) {
    animation-delay: .17s;
  }

  .open .drawer .chat {
    animation-delay: .21s;
  }

  .open .drawer .hr {
    animation-delay: .25s;
  }

  .open .drawer .tongue {
    animation-delay: .29s;
  }

  @keyframes menu-tab {
    from { transform: translateX(9rem); }
  }
}
</style>
