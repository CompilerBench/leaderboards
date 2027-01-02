<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, reactive, ref } from 'vue'
import ArtDefs from '../src/components/ArtDefs.vue'
import BattleStage from '../src/components/BattleStage.vue'
import SoundToggle from '../src/components/SoundToggle.vue'
import StagePicker from '../src/components/StagePicker.vue'
import { ArenaKey, createArena } from '../src/composables/useArena'
import { useSound } from '../src/composables/useSound'
import { useTheme } from '../src/composables/useTheme'
import { keep, recall } from '../src/lib/storage'
import type { Corner, RawData } from '../src/lib/types'
import { sections } from './acts'
import type { Item } from './acts'
import { createStand } from './stand'

const props = defineProps<{ raw: RawData }>()
const real = createArena(props.raw)
const { bout, show, speed, quick } = createStand(real)
// Everything of the real thing, only the fight is ours, and a click on a fighter opens nothing.
const arena = { ...real, bout, select: () => {} }
provide(ArenaKey, arena)
const { stage, pick } = useTheme()
const sound = useSound(arena, stage)
const { data, picks } = arena

const all = computed(() => sections(data, picks[0]))
const query = ref('')
const only = ref<'all' | 'new' | 'bad' | 'open'>('all')
interface Mark { ok?: boolean; note?: string }
const marks = reactive<Record<string, Mark>>({})
try { Object.assign(marks, JSON.parse(recall('review') ?? '{}')) } catch { /* not ours */ }
const save = () => keep('review', JSON.stringify(marks))
const fits = (i: Item) => i.id.toLowerCase().includes(query.value.toLowerCase())
  && (only.value === 'all' || (only.value === 'new' ? i.fresh : only.value === 'bad' ? marks[i.id]?.ok === false : marks[i.id]?.ok === undefined))
const shown = computed(() => all.value.map((s) => ({ ...s, items: s.items.filter(fits) })).filter((s) => s.items.length))
const line = computed(() => shown.value.flatMap((s) => s.items))

const now = ref<Item | null>(null)
const loop = ref(false)
const list = ref<HTMLElement>()
function play(i: Item | null | undefined) {
  if (!i) return
  now.value = i
  show(i.act(), () => { if (loop.value && now.value === i) play(i) })
}
function move(by: number) {
  const at = line.value.findIndex((i) => i.id === now.value?.id)
  play(line.value[at < 0 ? 0 : (at + by + line.value.length) % line.value.length])
  requestAnimationFrame(() => list.value?.querySelector('.now')?.scrollIntoView({ block: 'nearest' }))
}
/** Pressing the same one again takes it back. */
function judge(ok: boolean) {
  if (!now.value) return
  const m = (marks[now.value.id] ??= {})
  if (m.ok === ok) delete m.ok
  else m.ok = ok
  save()
}
function write(e: Event) {
  if (!now.value) return
  ;(marks[now.value.id] ??= {}).note = (e.target as HTMLInputElement).value
  save()
}
function dress(n: Corner, e: Event) {
  picks[n] = data.fighters.find((f) => f.id === (e.target as HTMLSelectElement).value) ?? picks[n]
  bout.reset()
  arena.enter(n)
}

const report = computed(() => {
  const told = Object.entries(marks).filter(([, m]) => m.ok !== undefined || m.note)
  const lines = (title: string, ok?: boolean) => {
    const some = told.filter(([, m]) => m.ok === ok)
    return some.length ? [`${title}:`, ...some.map(([id, m]) => `- ${id}${m.note ? `: ${m.note}` : ''}`), ''] : []
  }
  return [...lines('Bad', false), ...lines('Notes'), ...lines('Good', true)].join('\n').trim()
})
const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(report.value)
  copied.value = true
  window.setTimeout(() => { copied.value = false }, 1500)
}

function key(e: KeyboardEvent) {
  if (e.metaKey || e.ctrlKey || e.altKey || (e.target instanceof Element && e.target.closest('input, select'))) return
  const act = { ArrowDown: () => move(1), ArrowRight: () => move(1), ArrowUp: () => move(-1), ArrowLeft: () => move(-1), ' ': () => play(now.value ?? line.value[0]), g: () => judge(true), b: () => judge(false), l: () => { loop.value = !loop.value }, c: () => { quick.value = !quick.value } }[e.key]
  if (!act) return
  e.preventDefault()
  act()
}
onMounted(() => window.addEventListener('keydown', key))
onBeforeUnmount(() => { window.removeEventListener('keydown', key); bout.reset() })
</script>

<template>
  <ArtDefs />
  <div class="app review" :style="{ '--p1': arena.colors.value[0], '--p2': arena.colors.value[1] }">
    <aside>
      <header>
        <input v-model="query" type="search" placeholder="Find a move" aria-label="Find a move">
        <div class="row"><button v-for="(label, k) in { all: 'All', new: 'New', open: 'Not judged', bad: 'Bad' }" :key="k" type="button" :aria-pressed="only === k" @click="only = k">{{ label }}</button></div>
      </header>
      <div ref="list" class="list">
        <section v-for="s in shown" :key="s.title">
          <h2>{{ s.title }} <small>{{ s.about }}</small></h2>
          <button v-for="i in s.items" :key="i.id" type="button" data-piece :class="{ now: now?.id === i.id, good: marks[i.id]?.ok, bad: marks[i.id]?.ok === false, noted: marks[i.id]?.note }" :title="i.note" @click="play(i)">{{ i.name }}<em v-if="i.fresh">new</em></button>
        </section>
        <p v-if="!shown.length">Nothing here.</p>
      </div>
    </aside>
    <main>
      <div class="ring"><BattleStage :stage="stage" /></div>
      <div class="row now-row">
        <div class="what" data-piece><b>{{ now?.id ?? 'Press a name on the left' }}</b><small>{{ now?.note }}</small></div>
        <button type="button" data-piece @click="move(-1)">← Back</button>
        <button type="button" data-piece @click="play(now ?? line[0])">Again <kbd>Space</kbd></button>
        <button type="button" data-piece @click="move(1)">Next →</button>
        <button type="button" :aria-pressed="quick" title="Straight to the blow" data-piece @click="quick = !quick">No close-up <kbd>C</kbd></button>
        <button type="button" :aria-pressed="loop" data-piece @click="loop = !loop">Loop <kbd>L</kbd></button>
        <button v-for="n in [1, 0.5, 0.25]" :key="n" type="button" data-piece :aria-pressed="speed === n" @click="speed = n; play(now)">{{ n }}×</button>
      </div>
      <div class="row">
        <button type="button" data-piece class="yes" :disabled="!now" :aria-pressed="!!now && marks[now.id]?.ok === true" @click="judge(true)">Good <kbd>G</kbd></button>
        <button type="button" data-piece class="no" :disabled="!now" :aria-pressed="!!now && marks[now.id]?.ok === false" @click="judge(false)">Bad <kbd>B</kbd></button>
        <input class="note" :disabled="!now" :value="now ? (marks[now.id]?.note ?? '') : ''" placeholder="What should change?" aria-label="What should change?" @input="write">
        <button type="button" :disabled="!report" @click="copy">{{ copied ? 'Copied' : 'Copy my review' }}</button>
      </div>
      <div class="row">
        <label v-for="n in ([0, 1] as const)" :key="n">{{ n ? 'Against' : 'Fighter' }} <select :value="picks[n].id" @change="dress(n, $event)"><option v-for="f in data.fighters" :key="f.id" :value="f.id">{{ f.name }}</option></select></label>
        <StagePicker :stage="stage" @pick="pick" />
        <SoundToggle v-if="sound.able" :on="sound.on.value" @toggle="sound.toggle" />
      </div>
    </main>
  </div>
</template>

<style scoped>
.review { display: grid; grid-template-columns: 23rem minmax(0, 1fr); height: 100vh; }
aside { display: flex; flex-direction: column; min-height: 0; border-right: 1px solid var(--border); background: var(--card); }
header { display: grid; gap: .5rem; padding: .8rem; border-bottom: 1px solid var(--border); }
.list { overflow-y: auto; padding: 0 .8rem 2rem; }
h2 { margin: 1rem 0 .4rem; font-size: .95rem; text-transform: capitalize; }
h2 small { font-weight: 400; text-transform: none; opacity: .65; }
button, select, input { padding: .35rem .6rem; border: 1px solid var(--border); border-radius: .35rem; background: rgb(255 255 255/.07); color: var(--ink); font: 600 .85rem/1.2 system-ui, sans-serif; }
option { color: #111; }
.list button { margin: 0 .3rem .3rem 0; }
button:hover { background: rgb(255 255 255/.16); }
button[aria-pressed=true], .list .now { background: var(--ink); color: #14101f; }
button:disabled { opacity: .45; }
.good { box-shadow: inset 0 -3px #3ecf7a; }
.bad { box-shadow: inset 0 -3px #ff5a5a; }
.noted::after { content: " ✎"; }
em { margin-left: .35rem; font-size: .7rem; font-style: normal; opacity: .7; }
kbd { opacity: .6; font: inherit; font-weight: 400; }
main { overflow-y: auto; padding: 1rem; }
.ring { overflow: hidden; border: 1px solid var(--border); border-radius: .9rem; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; }
main .row { margin-top: .8rem; }
.what { display: grid; flex: 1 1 14rem; }
.what small { opacity: .7; }
.note { flex: 1 1 16rem; }
.yes[aria-pressed=true] { background: #3ecf7a; }
.no[aria-pressed=true] { background: #ff5a5a; }
</style>
