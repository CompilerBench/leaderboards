<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useArena } from '../composables/useArena'
import { standing } from '../lib/arena'
import type { Corner, Fighter } from '../lib/types'
import { t } from '../lib/words'
import LogoMark from './LogoMark.vue'
import PickCard from './PickCard.vue'

/** Character select: everybody in the middle, and on each side whoever that corner is looking at. */
const { data, corner, picking, aim, choose, back, cancel } = useArena()
const CORNERS: Corner[] = [0, 1]
/** By name, so everybody finds theirs. The ranking is a list of its own. */
const roster = computed(() => data.fighters.toSorted((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })))
const sought = ref('')
const field = ref<HTMLInputElement>()
/** Once somebody has searched, tiles come back at once instead of dealing themselves out again. */
const dealt = ref(false)
/** Who the search means: a name that starts with it, else a skin such as Bun, else a name with it somewhere inside. */
const shown = computed(() => {
  const what = sought.value.trim().toLowerCase()
  if (!what) return roster.value
  const starts = (word: string) => word.toLowerCase().startsWith(what)
  const ways = [
    (f: Fighter) => starts(f.name) || starts(f.lang),
    (f: Fighter) => data.skins.some((k) => k.lang === f.lang && starts(k.skin.name)),
    (f: Fighter) => f.name.toLowerCase().includes(what),
  ]
  for (const way of ways) {
    const found = roster.value.filter(way)
    if (found.length) return found
  }
  return []
})
const list = ref<HTMLUListElement>()
const cursors = reactive([{ x: 0, y: 0, w: 0, h: 0 }, { x: 0, y: 0, w: 0, h: 0 }])
const pair = computed(() => picking.value!.pair)
const ready = computed(() => picking.value!.ready)
const over = computed(() => ready.value.every(Boolean))
const tileOf = (n: Corner) => list.value?.querySelector<HTMLElement>(`[data-id="${CSS.escape(pair.value[n].lang)}"]`)

/** Arrow keys move the cursor. Up and down skip a whole row. A slash goes to the search, and from there down leads back to the tiles. */
function walk(e: KeyboardEvent) {
  if (e.isComposing) return // Those keys belong to whoever writes Japanese, Chinese or Korean.
  const typing = e.target === field.value
  if (e.key === 'Escape') {
    e.preventDefault()
    if (typing && sought.value) sought.value = ''
    else back()
    return
  }
  if (typing) {
    if (e.key === 'Enter' && sought.value.trim()) {
      e.preventDefault()
      const lit = shown.value.find((f) => f.lang === pair.value[corner.value].lang) ?? shown.value[0]
      if (lit && !e.repeat) choose(lit)
    }
    if (e.key !== 'ArrowDown') return
  } else if (e.key === '/') {
    e.preventDefault()
    field.value?.focus()
    return
  }
  const tiles = [...(list.value?.querySelectorAll<HTMLElement>('.tile') ?? [])]
  if (!tiles.length || !e.key.startsWith('Arrow')) return
  e.preventDefault()
  const now = tiles.indexOf(document.activeElement as HTMLElement)
  const row = (b: HTMLElement) => b.parentElement!.offsetTop
  const across = tiles.filter((b) => row(b) === row(tiles[0]!)).length
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -across, ArrowDown: across }[e.key]!
  tiles[now < 0 ? 0 : Math.max(0, Math.min(tiles.length - 1, now + step))]?.focus()
}
function track() {
  if (!picking.value) return
  for (const n of CORNERS) {
    // The list item, not the button: while tiles pop in, a button only knows where it is inside its item.
    const tile = tileOf(n)?.parentElement
    cursors[n] = tile ? { x: tile.offsetLeft, y: tile.offsetTop, w: tile.offsetWidth, h: tile.offsetHeight } : { x: 0, y: 0, w: 0, h: 0 }
  }
}
const watcher = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(track)
watch(() => picking.value?.pair.map((f) => f.lang).join(), () => nextTick(track))
watch(shown, (found) => {
  dealt.value = true
  if (sought.value.trim() && found[0]) aim(found[0])
  void nextTick(track)
})
watch(corner, () => { sought.value = '' })
// The next one to pick starts from their own tile, so the arrows go on from there.
watch(corner, () => { if (picking.value) tileOf(corner.value)?.focus() }, { flush: 'post' })

onMounted(() => {
  tileOf(corner.value)?.focus()
  if (list.value) watcher?.observe(list.value)
  track()
})
onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <section v-if="picking" id="select" class="select" role="dialog" :aria-label="t('select.open')" @keydown="walk">
    <header>
      <p :key="corner" role="status" :class="`p${corner + 1}`">{{ over ? t('select.ready') : t('select.turn', { n: corner + 1 }) }}</p>
      <label class="seek">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500L20.500 20.500" /></svg>
        <input ref="field" v-model="sought" type="search" :placeholder="t('select.search')" :aria-label="t('select.search')" aria-keyshortcuts="/" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" :disabled="over">
        <kbd aria-hidden="true">/</kbd>
      </label>
      <div class="way">
        <small>{{ t('select.hint') }}</small>
        <button type="button" class="shut" :aria-label="t('select.back')" :title="t('select.back')" @click="cancel">×</button>
      </div>
    </header>
    <PickCard :class="{ on: corner === 0 }" :fighter="pair[0]" :rival="pair[1]" :corner="0" :ready="ready[0]" />
    <ul ref="list" class="tiles" :inert="over">
      <li v-for="(f, i) in shown" :key="f.lang" :style="{ '--i': dealt ? -6 : Math.min(i, 24), '--c': f.color }">
        <!-- The second click of a double click is not the other player's choice. -->
        <button type="button" class="tile" :data-id="f.lang" :aria-label="f.name" @pointerenter="$event.pointerType === 'touch' || aim(f)" @focus="aim(f)" @click="$event.detail > 1 || choose(f)">
          <LogoMark :fighter="f" /><b>{{ f.name }}</b><small v-if="f.loads">{{ standing(data, f) }}</small>
        </button>
      </li>
      <li v-if="!shown.length" class="nobody" role="status">{{ t('select.nobody') }}</li>
      <li v-for="n in CORNERS" v-show="cursors[n]!.w" :key="`c${n}`" class="cursor" :class="[`p${n + 1}`, { on: corner === n && !over, locked: ready[n] }]" :style="{ width: `${cursors[n]!.w}px`, height: `${cursors[n]!.h}px`, translate: `${cursors[n]!.x}px ${cursors[n]!.y}px` }" aria-hidden="true"><b>P{{ n + 1 }}<template v-if="ready[n]"> ✓</template></b></li>
    </ul>
    <PickCard :class="{ on: corner === 1 }" :fighter="pair[1]" :rival="pair[0]" :corner="1" :ready="ready[1]" />
  </section>
</template>

<style>
/* It lies over the ring, under the name plates, whatever is inside. */
.select {
  container: select/size;
  position: relative;
  z-index: 6;
  grid-area: 2/1/-1/-1;
  justify-self: center;
  width: min(100%, 62rem);
  display: grid;
  grid-template: auto minmax(0, 1fr)/minmax(9.5rem, 1fr) minmax(0, 1.6fr) minmax(9.5rem, 1fr);
  gap: .5rem .6rem;
  margin: .5rem 0 .7rem;
  padding: .7rem;
  overflow: hidden;
  color: var(--ink);
  background: rgb(14 11 23/.94);
  border: 1px solid rgb(255 255 255/.18);
  border-radius: .6rem;
  box-shadow: 0 .6rem 2.4rem rgb(0 0 0/.5);
}

/* The sides are equally wide, so the search stands in the middle, over the tiles. */
.select header {
  grid-column: 1/-1;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) minmax(0, 16rem) minmax(0, 1fr);
  align-items: center;
  gap: .7rem;
}

.way {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: .7rem;
  text-align: right;
}

.way small {
  color: #bdb6cd;
  font-size: .74rem;
  line-height: 1.25;
}

.select header p {
  --side: var(--one);
  justify-self: start;
  margin: 0;
  padding: .4rem 1.3rem;
  background: var(--side);
  color: #14101f;
  font: 900 .95rem/1.1 var(--shout);
  text-transform: uppercase;
  white-space: nowrap;
  clip-path: polygon(.7rem 0, 100% 0, calc(100% - .7rem) 100%, 0 100%);
}

.select header p.p2 {
  --side: var(--two);
}

.seek {
  position: relative;
  color: #bdb6cd;
}

.seek svg {
  position: absolute;
  left: .55rem;
  top: 50%;
  width: .95rem;
  height: .95rem;
  translate: 0 -50%;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.4;
  stroke-linecap: round;
  pointer-events: none;
}

.select .seek input {
  width: 100%;
  height: 2rem;
  min-height: 0;
  padding: 0 .6rem 0 1.8rem;
  border: 1px solid var(--border);
  border-radius: .3rem;
  background: var(--bg);
  color: var(--ink);
  font: 600 .82rem/1 var(--body);
  text-overflow: ellipsis;
}

.seek input::placeholder {
  color: #bdb6cd;
  opacity: 1;
}

.seek kbd {
  position: absolute;
  right: .45rem;
  top: 50%;
  translate: 0 -50%;
  padding: .12rem .38rem;
  border: 1px solid var(--border);
  border-radius: .2rem;
  font: 700 .66rem/1.2 var(--body);
  pointer-events: none;
}

.seek:focus-within kbd,
.seek input:not(:placeholder-shown) + kbd {
  display: none;
}

.select .shut {
  flex: none;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: .3rem;
  background: var(--bg);
  color: var(--ink);
  font: 700 1.2rem/1 var(--body);
  cursor: var(--press);
}

.tiles {
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4.7rem, 1fr));
  align-content: start;
  gap: .45rem;
  margin: 0 -.3rem;
  padding: .6rem .3rem .3rem;
  list-style: none;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.nobody {
  grid-column: 1/-1;
  padding: 2rem 1rem;
  color: #bdb6cd;
  font: 800 1rem/1.3 var(--shout);
  text-align: center;
}

.tile {
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: .3rem;
  width: 100%;
  height: 4.9rem;
  padding: .3rem .15rem;
  border: 0;
  background: linear-gradient(170deg, color-mix(in srgb, var(--c, #6d5fa3) 46%, #17131f), #17131f 76%);
  color: #fff;
  cursor: var(--press);
  clip-path: polygon(.6rem 0, 100% 0, 100% calc(100% - .6rem), calc(100% - .6rem) 100%, 0 100%, 0 .6rem);
}

.tile .logo {
  width: 2.5rem;
  height: 2.5rem;
}

.tile b {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: 800 .74rem/1.15 var(--shout);
}

.tile small {
  position: absolute;
  right: .3rem;
  top: .25rem;
  font: 700 .6rem/1 var(--shout);
  color: #d6d0e4;
}

.tile:focus-visible {
  outline: 0;
}

.cursor {
  --side: var(--one);
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  border: 3px solid var(--side);
  box-shadow: 0 0 1rem var(--side), inset 0 0 .7rem color-mix(in srgb, var(--side) 45%, transparent);
  pointer-events: none;
}

.cursor.p2 {
  --side: var(--two);
}

.cursor b {
  position: absolute;
  left: -.2rem;
  top: -.6rem;
  padding: .1rem .4rem;
  background: var(--side);
  color: #14101f;
  font: 900 .7rem/1.1 var(--shout);
}

.cursor.p2 b {
  left: auto;
  top: auto;
  right: -.2rem;
  bottom: -.35rem;
}

.cursor:not(.on, .locked) {
  opacity: .5;
}

.cursor.on {
  z-index: 3;
}

/* With no room for the hint, the hint goes first. */
@container select (max-width:46rem) {
  .way small {
    display: none;
  }
}

/* The chart, the call and the chatter wait behind it. */
.picking .call,
.picking .radar,
.picking .bubble {
  visibility: hidden;
}

/* On a phone it takes the row of the chart, right under the fighters. */
@media (max-width:54rem) {
  .select {
    grid-area: 4/1/5/-1;
    grid-template: auto 11rem minmax(0, 1fr)/minmax(0, 1fr);
    height: 33rem;
    margin: 0 0 .6rem;
  }

  .select .shut {
    width: 2.75rem;
    height: 2.75rem;
  }

  /* Smaller letters make a phone zoom in on the field. */
  .select .seek input {
    height: 2.75rem;
    font-size: 1rem;
  }
}

@media (max-width:54rem),
(hover:none) {
  .way small,
  .seek kbd {
    display: none;
  }
}

/* Too narrow for the call and the search side by side. */
@media (max-width:30rem) {
  .select {
    height: 36rem;
  }

  .select header {
    grid-template-columns: minmax(0, 1fr) auto;
    row-gap: .5rem;
  }

  .seek {
    grid-area: 2/1/auto/-1;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .select-enter-active {
    animation: sel-open .3s cubic-bezier(.2, 1, .3, 1);
  }

  .select-leave-active {
    animation: sel-open .18s cubic-bezier(.7, 0, .9, .4) reverse;
  }

  .select header p {
    animation: sel-call .3s cubic-bezier(.2, 1.5, .4, 1);
  }

  .tiles li:not(.cursor, .nobody) {
    animation: sel-tile .24s cubic-bezier(.2, 1.5, .4, 1) calc(.1s + var(--i) * 16ms) backwards;
  }

  .cursor {
    transition: translate .13s cubic-bezier(.2, .9, .3, 1), width .13s, height .13s, opacity .2s;
  }

  .cursor.on::before {
    content: "";
    position: absolute;
    inset: -3px;
    box-shadow: 0 0 1.9rem color-mix(in srgb, var(--side) 60%, transparent), inset 0 0 1.4rem color-mix(in srgb, var(--side) 35%, transparent);
    opacity: 0;
    animation: sel-pulse .7s ease-in-out infinite alternate;
  }

  .tile .logo {
    transition: transform .18s cubic-bezier(.3, 1.8, .5, 1);
  }

  .tile:hover .logo,
  .tile:focus-visible .logo {
    transform: scale(1.14) rotate(-4deg);
  }

  /* It opens like a shutter, from the line between the two corners. */
  @keyframes sel-open {
    from { clip-path: inset(0 50%); opacity: .4; }
    to { clip-path: inset(0 0); }
  }

  @keyframes sel-call {
    from { scale: 1.4 .3; }
  }

  @keyframes sel-tile {
    from { transform: scale(.4); opacity: 0; }
  }

  @keyframes sel-pulse {
    to { opacity: 1; }
  }
}
</style>
