<script setup lang="ts">
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import { useArena } from '../composables/useArena'
import { ratio, shown } from '../lib/arena'
import { paint, program } from '../lib/source'
import type { Program } from '../lib/source'
import { copy } from '../lib/storage'
import type { Fighter } from '../lib/types'
import { t } from '../lib/words'
import LogoMark from './LogoMark.vue'

/** One job: how everybody did at it, and how they wrote it. */
const props = defineProps<{ fighter: Fighter; job: string }>()
const { data } = useArena()
const READINGS = [{ at: 0, unit: 'ms', name: 'page.job.warm' }, { at: 2, unit: 'ms', name: 'page.job.first' }, { at: 1, unit: 'MiB', name: 'page.job.memory' }] as const
const reading = shallowRef<(typeof READINGS)[number]>(READINGS[0])
/** Whose code is on the right. */
const author = shallowRef(props.fighter)
const list = ref<HTMLElement>()
const source = shallowRef<Program | null>(null)
const ready = ref(false)
const copied = ref(false)

/** Four programs only have to be right. They have code, and no numbers. */
const timed = computed(() => !data.chores.includes(props.job))
/** Everybody's best skin, and this page's own. */
const field = computed(() => data.fighters.map((f) => (f.lang === props.fighter.lang ? props.fighter : f)).filter((f) => f.skin.more))
const value = (f: Fighter, at: number) => f.skin.more!.jobs[props.job]![at]!
const order = (at: number) => field.value.toSorted((a, b) => value(a, at) - value(b, at))
const rows = computed(() => {
  if (!timed.value) return field.value.map((f) => ({ f, value: '', fill: 0 }))
  const all = order(reading.value.at)
  const best = value(all[0]!, reading.value.at)
  // The same scale as on the page: a tenth of the best is half a bar.
  return all.map((f) => ({ f, value: shown(value(f, reading.value.at), reading.value.unit), fill: Math.max(0.02, 1 - Math.log10(value(f, reading.value.at) / best) / 2) }))
})
const readings = computed(() => (timed.value ? READINGS : []).map((r) => {
  const all = order(r.at)
  const times = value(props.fighter, r.at) / value(all[0]!, r.at)
  return { ...r, r, value: shown(value(props.fighter, r.at), r.unit), nth: all.indexOf(props.fighter) + 1, note: times === 1 ? t('rank.best') : t('rank.behind', { times: ratio(times) }) }
}))
const painted = computed(() => (source.value ? paint(source.value.code) : []))
const lines = computed(() => source.value?.code.map(([, text]) => text).join('').trimEnd().split('\n').length ?? 0)
const link = computed(() => (author.value.code && source.value ? `${author.value.code.replace('/tree/', '/blob/')}/${source.value.path}` : author.value.code))

watch([author, () => props.job], async ([f, job]) => {
  ready.value = copied.value = false
  const found = await program(f.lang, job)
  if (author.value !== f || props.job !== job) return
  source.value = found
  ready.value = true
}, { immediate: true })
watch(() => props.fighter, (f) => { author.value = f })

/** The list opens where this language stands. */
async function home() {
  await nextTick()
  const mine = list.value?.querySelector<HTMLElement>('.me')
  if (mine) list.value!.scrollTop = mine.offsetTop - list.value!.clientHeight / 2 + mine.offsetHeight / 2
}
onMounted(home)
watch([reading, () => props.job], home)

async function take() {
  copied.value = await copy(source.value!.code.map(([, text]) => text).join(''))
}
</script>

<template>
  <div class="job" :style="{ '--c': fighter.color }">
    <div class="field">
      <div v-if="timed" class="readings" role="group" :aria-label="t('page.job.field')">
        <button v-for="r in readings" :key="r.at" type="button" :aria-pressed="reading === r.r" @click="reading = r.r"><small>{{ t(r.name) }}</small><b>{{ r.value }}</b><small><span>#{{ r.nth }} ·</span> <span>{{ r.note }}</span></small></button>
      </div>
      <p v-else class="untimed">{{ t('page.job.untimed') }}</p>
      <ol ref="list" :class="{ plain: !timed }" :aria-label="t('page.job.field')">
        <li v-for="(r, n) in rows" :key="r.f.id" :class="{ me: r.f === fighter }" :style="{ '--c': r.f.color }">
          <button type="button" :aria-pressed="author === r.f" :title="t('page.job.read', { name: r.f.name })" @click="author = r.f"><i v-if="timed">{{ n + 1 }}</i><LogoMark :fighter="r.f" :data-face="null" /><b>{{ r.f.name }}</b><template v-if="timed"><span class="meter"><s :style="{ transform: `scaleX(${r.fill})` }" /></span><em>{{ r.value }}</em></template></button>
        </li>
      </ol>
    </div>
    <div class="source" :style="{ '--c': author.color }">
      <p><LogoMark :fighter="author" :data-face="null" /><b>{{ author.name }}</b><span v-if="source">{{ source.path }} · {{ t('page.job.lines', { n: lines }) }}</span>
        <button v-if="source" type="button" @click="take">{{ t(copied ? 'page.job.copied' : 'page.job.copy') }}</button><a v-if="link" :href="link" target="_blank" rel="noopener">GitHub ↗</a></p>
      <pre v-if="source" :key="`${author.id} ${job}`" tabindex="0" :aria-label="t('page.job.read', { name: author.name })"><code><span v-for="([as, text], n) in painted" :key="n" :class="as || undefined">{{ text }}</span></code></pre>
      <p v-else-if="ready" class="none">{{ t('page.job.shared', { name: author.name }) }}</p>
    </div>
  </div>
</template>

<style>
.job {
  --tall: min(34rem, 62dvh);
  display: grid;
  grid-template-columns: minmax(0, 25rem) minmax(0, 1fr);
  gap: 1rem;
}

.job .field,
.job .source {
  display: flex;
  flex-direction: column;
  height: var(--tall);
  min-width: 0;
}

.job .readings {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .4rem;
  margin-bottom: .5rem;
}

.job button {
  border: 1px solid var(--border);
  border-radius: .5rem;
  background: none;
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

.job .readings button {
  display: grid;
  justify-items: start;
  gap: .1rem;
  min-height: 0;
  padding: .45rem .6rem;
  background: rgb(0 0 0/.2);
}

.job .readings b {
  font: 900 1.15rem/1.1 var(--shout);
}

.job .readings small {
  color: var(--muted);
  font: 600 .72rem/1.3 var(--body);
  text-align: left;
}

.job [aria-pressed=true] {
  border-color: color-mix(in srgb, var(--c) 70%, #fff);
  background: color-mix(in srgb, var(--c) 22%, transparent);
}

.job ol {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  align-content: start;
  gap: .15rem;
  margin: 0;
  padding: 0 .3rem 0 0;
  list-style: none;
  overflow: hidden auto;
}

.job ol,
.job pre {
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--teal) 60%, transparent) transparent;
}

.job li button {
  display: grid;
  grid-template-columns: 1.5rem 1.5rem minmax(0, 1fr) 6.5rem 4.4rem;
  align-items: center;
  gap: .5rem;
  width: 100%;
  min-height: 2.1rem;
  padding: .15rem .5rem .15rem .2rem;
  border-color: transparent;
  text-align: left;
}

.job .me button {
  background: color-mix(in srgb, var(--c) 18%, transparent);
}

.job li i {
  color: var(--muted);
  font: italic 800 .86rem/1 var(--shout);
  text-align: right;
}

.job li b {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: 700 .9rem/1.2 var(--shout);
}

.job .me b {
  color: color-mix(in srgb, var(--c) 45%, #fff);
}

.job li em {
  font: 600 .84rem/1 var(--body);
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.job li .logo {
  width: 1.5rem;
  height: 1.5rem;
}

.job .source {
  border: 1px solid color-mix(in srgb, var(--c) 45%, var(--border));
  border-radius: .6rem;
  background: #0c0a13;
  overflow: hidden;
}

.job .source p {
  display: flex;
  align-items: center;
  gap: .6rem;
  margin: 0;
  padding: .45rem .7rem;
  background: color-mix(in srgb, var(--c) 16%, transparent);
  font-size: .82rem;
}

.job .source p b {
  font: 800 1rem/1 var(--shout);
}

.job .source p span {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--muted);
}

.job .source p .logo {
  width: 1.6rem;
  height: 1.6rem;
}

.job .source p button {
  min-height: 0;
  padding: .25rem .6rem;
}

.job .source p a {
  margin-left: auto;
  white-space: nowrap;
}

.job .source .none {
  background: none;
  color: var(--muted);
}

.job pre {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: .8rem 1rem 1.2rem;
  overflow: auto;
  color: #d9d5e6;
  font: 500 .8rem/1.55 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  tab-size: 4;
}

.job pre:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: -2px;
}

.job .note {
  color: #857f99;
  font-style: italic;
}

.job .text {
  color: #b4dc8f;
}

.job .number {
  color: #ffb37a;
}

.job .word {
  color: #c4a5ff;
}

@media (hover:hover) {
  .job button:hover {
    border-color: color-mix(in srgb, var(--c) 60%, #fff);
  }
}

@media (max-width:58rem) {
  .job {
    grid-template-columns: minmax(0, 1fr);
  }

  .job .field {
    height: min(22rem, 54dvh);
  }

  .job .readings button {
    align-content: start;
    padding-inline: .45rem;
  }

  .job .readings b {
    font-size: 1rem;
  }

  .job .source {
    height: auto;
    max-height: 30rem;
  }
}

.job .untimed {
  margin: 0 0 .5rem;
  color: var(--muted);
}

/* The name matters more than a long bar. */
@media (max-width:30rem) {
  .job li button {
    grid-template-columns: 1.3rem 1.5rem minmax(0, 1fr) 3rem auto;
    gap: .4rem;
  }

  .job li .meter {
    min-width: 0;
  }
}

.job .plain li button {
  grid-template-columns: 1.5rem minmax(0, 1fr);
  padding-left: .5rem;
}
</style>
