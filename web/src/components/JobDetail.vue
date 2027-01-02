<script setup lang="ts">
import { computed, nextTick, onMounted, ref, shallowRef, useId, watch } from 'vue'
import { useArena } from '../composables/useArena'
import { link as address } from '../lib/address'
import { feats, ratio, shown, slug } from '../lib/arena'
import { morph } from '../lib/morph'
import { colour, paint, program } from '../lib/source'
import type { Paint, Program } from '../lib/source'
import { calm } from '../lib/storage'
import type { Fighter, Unit } from '../lib/types'
import { count, decimal, t } from '../lib/words'
import LogoMark from './LogoMark.vue'

/** One job: how everybody did at it, and how they wrote it. On the page of a language it is about that one. Without a `fighter` it is about whoever's code is open. */
const props = defineProps<{ fighter?: Fighter; job: string }>()
const { data } = useArena()
/** GitHub's own mark. */
const OCTOCAT = 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
const TOKENS = { at: -1, unit: 'tokens', name: 'page.job.tokens' } as const
const READINGS = [{ at: 0, unit: 'ms', name: 'page.job.warm' }, { at: 2, unit: 'ms', name: 'page.job.first' }, { at: 1, unit: 'MiB', name: 'page.job.memory' }, TOKENS] as const
const chosen = shallowRef<(typeof READINGS)[number]>(READINGS[0])
/** Whose code is on the right. */
const author = shallowRef(props.fighter ?? feats(data, props.job)[0]!.f)
const who = computed(() => props.fighter ?? author.value)
const list = ref<HTMLElement>()
const source = shallowRef<Program | null>(null)
const ready = ref(false)
const code = ref<HTMLElement>()
const ghosts = ref<HTMLElement>()
const id = useId()

/** Four programs only have to be right. Only their code is counted. */
const timed = computed(() => !data.chores.includes(props.job))
const reading = computed(() => (timed.value ? chosen.value : TOKENS))
/** Everybody's best skin, and this page's own. */
const field = computed(() => data.fighters.map((f) => (f.lang === props.fighter?.lang ? props.fighter : f)).filter((f) => f.skin.more))
/** Infinity when its code for this job can't be told from the rest. */
const value = (f: Fighter, at: number) => (at < 0 ? f.source?.programs[props.job] ?? Infinity : f.skin.more!.jobs[props.job]![at]!)
/** Half the field can be within a tenth of a millisecond, so short times get one more digit here. */
const said = (n: number, unit: Unit) => (n === Infinity ? '–' : unit === 'tokens' ? count(n) : unit === 'ms' && n < 10 ? `${decimal(n, 2)} ms` : shown(n, unit))
/** By name, instead of by the number. */
const named = ref(false)
/** Equal numbers share a place. */
const ranks = (at: number) => {
  const all = field.value.map((f) => ({ f, n: value(f, at) })).toSorted((a, b) => a.n - b.n)
  return all.map((r) => ({ ...r, nth: all.findIndex((o) => o.n === r.n) + 1, times: r.n / all[0]!.n }))
}
const rows = computed(() => {
  const all = ranks(reading.value.at)
  if (named.value) all.sort((a, b) => a.f.name.localeCompare(b.f.name, 'en'))
  // The same scale as on the page: a tenth of the best is half a bar.
  return all.map((r) => ({ ...r, value: said(r.n, reading.value.unit), fill: r.n === Infinity ? 0 : Math.max(0.02, 1 - Math.log10(r.times) / 2) }))
})
const readings = computed(() => (timed.value ? READINGS : [TOKENS]).map((r) => {
  const { n, nth, times } = ranks(r.at).find((o) => o.f === who.value)!
  return { ...r, r, value: said(n, r.unit), nth, known: n !== Infinity, note: times === 1 ? t('rank.best') : ratio(times), full: times === 1 ? t('rank.best') : t('rank.behind', { times: ratio(times) }) }
}))
function sort(by: (typeof READINGS)[number] | null) {
  named.value = !by
  if (by && timed.value) chosen.value = by
}
const painted = shallowRef<[Paint, string][]>([])
const lines = computed(() => source.value?.code.map(([, text]) => text).join('').trimEnd().split('\n').length ?? 0)
const link = computed(() => (author.value.code && source.value ? `${author.value.code.replace('/tree/', '/blob/')}/${source.value.path}` : author.value.code))

watch([author, () => props.job], async ([f, job]) => {
  const found = await program(f.lang, job)
  const better = found && colour(found.code)
  // The model answers at once, except the first time. Then the code is there first, and its colours follow.
  const first = await Promise.race([better, new Promise<null>((done) => { setTimeout(() => done(null), 90) })])
  const gone = () => author.value !== f || props.job !== job
  if (gone()) return
  const change = () => {
    source.value = found
    painted.value = first ?? (found ? paint(found.code) : [])
    ready.value = true
    return nextTick()
  }
  if (found && code.value && ghosts.value) await morph(code.value, ghosts.value, change)
  else await change()
  const late = first ? null : await better
  if (late && !gone()) painted.value = late
}, { immediate: true })
watch(() => props.fighter, (f) => { if (f) author.value = f })

/** The list shows where the language stands whose code is open. */
function home() {
  const mine = list.value?.querySelector<HTMLElement>('[aria-pressed=true]')?.parentElement
  if (mine) list.value!.scrollTop = mine.offsetTop - list.value!.clientHeight / 2 + mine.offsetHeight / 2
}
onMounted(home)
/** Whoever is above or below in the list. It goes round. */
const near = (way: number) => rows.value[(rows.value.findIndex((r) => r.f === author.value) + way + rows.value.length) % rows.value.length]!.f
async function step(way: number) {
  author.value = near(way)
  await nextTick()
  const [box, mine] = [list.value!, list.value!.querySelector('[aria-pressed=true]')!.parentElement!]
  // No further than it has to go.
  box.scrollTop = Math.max(mine.offsetTop + mine.offsetHeight + 30 - box.clientHeight, Math.min(box.scrollTop, mine.offsetTop - 10))
}
defineExpose({ step })
/** Everybody slides from where they were to where they are now. Whoever was out of sight comes in from the edge. */
watch([reading, named, () => props.job], async () => {
  const box = list.value
  if (!box) return
  const place = () => new Map([...box.children].map((li) => [li, li.getBoundingClientRect().top]))
  const before = place()
  await nextTick()
  home()
  if (calm()) return
  const room = box.clientHeight
  for (const [li, now] of place()) {
    const way = Math.max(-room, Math.min(room, (before.get(li) ?? now) - now))
    if (way) li.animate?.([{ transform: `translateY(${way}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2, .8, .2, 1)' })
  }
})
</script>

<template>
  <div class="job" :style="{ '--c': who.color }">
    <div class="field">
      <p v-if="!timed" class="untimed">{{ t('page.job.untimed') }}</p>
      <p :id="`${id}sort`" class="by">{{ t('page.job.sort') }}</p>
      <div class="readings" :class="{ one: !timed }" role="group" :aria-labelledby="`${id}sort`">
        <button v-for="r in readings" :key="r.at" type="button" :aria-pressed="reading === r.r && !named" :class="{ shown: reading === r.r }" :title="r.known ? `#${r.nth} · ${r.full}` : undefined" @click="sort(r.r)"><small>{{ t(r.name) }}</small><b>{{ r.value }}</b><small>{{ r.known ? `#${r.nth} · ${r.note}` : '' }}</small></button>
        <button type="button" class="name" :aria-pressed="named" @click="sort(null)"><small>{{ t('page.job.name') }}</small><b>A–Z</b></button>
      </div>
      <ol ref="list" :aria-label="t('page.job.field')">
        <li v-for="r in rows" :key="r.f.id" :class="{ me: r.f === fighter }" :style="{ '--c': r.f.color }">
          <button type="button" :aria-pressed="author === r.f" :data-place="r.n === Infinity ? null : r.nth" :title="t('page.job.read', { name: r.f.name })" @click="author = r.f"><i>{{ r.n === Infinity ? '' : r.nth }}</i><LogoMark :fighter="r.f" :data-face="null" /><b>{{ r.f.name }}</b><span class="meter"><s :style="{ transform: `scaleX(${r.fill})` }" /></span><em>{{ r.value }}</em></button>
        </li>
      </ol>
    </div>
    <div class="source" :style="{ '--c': author.color }">
      <p><LogoMark :key="author.id" :fighter="author" :data-face="null" /><b :key="author.id"><a v-if="!fighter" :href="address('fighter', slug(data, author))">{{ author.name }}</a><template v-else>{{ author.name }}</template></b><span v-if="source" :key="source.path" class="file">{{ source.path }} · {{ t('page.job.lines', { n: lines }) }}</span>
        <a v-if="link" class="hub" :href="link" target="_blank" rel="noopener" :aria-label="t('page.job.github', { name: author.name })" :title="t('page.job.github', { name: author.name })"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="OCTOCAT" /></svg></a></p>
      <pre v-if="source" ref="code" tabindex="0" :aria-label="t('page.job.read', { name: author.name })"><code><template v-for="([as, text], n) in painted" :key="n"><template v-if="!text.trim()">{{ text }}</template><span v-else :data-as="as || undefined">{{ text }}</span></template></code></pre>
      <p v-else-if="ready" class="none">{{ t('page.job.shared', { name: author.name }) }}</p>
      <div ref="ghosts" class="ghosts" aria-hidden="true" />
      <div class="steps">
        <button type="button" class="step up" :title="t('page.job.up')" :aria-label="`${t('page.job.up')}: ${near(-1).name}`" @click="step(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15L12 4L21 15H15.500L21 21H3L8.500 15Z" /></svg>{{ near(-1).name }}</button>
        <button type="button" class="step down" :title="t('page.job.down')" :aria-label="`${t('page.job.down')}: ${near(1).name}`" @click="step(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9L12 20L21 9H15.500L21 3H3L8.500 9Z" /></svg>{{ near(1).name }}</button>
      </div>
    </div>
  </div>
</template>

<style>
.job {
  --tall: min(34rem, 62dvh);
  display: grid;
  grid-template-columns: minmax(0, 29rem) minmax(0, 1fr);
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
  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
  gap: .4rem;
  margin-bottom: .5rem;
}

.job button {
  border: 1px solid var(--border);
  border-radius: .5rem;
  background: none;
  color: var(--ink);
  font: inherit;
  cursor: var(--press);
}

.job .readings button {
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: .2rem;
  height: 4.3rem;
  min-width: 0;
  min-height: 0;
  padding: 0 .6rem 0 .75rem;
  border: 0;
  background: none;
  text-align: left;
  white-space: nowrap;
}

.job .readings b {
  font: 900 1.08rem/1.1 var(--shout);
}

.job .readings small {
  min-height: 1.3em;
  color: var(--muted);
  font: 600 .72rem/1.3 var(--body);
}

.job ol {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  align-content: start;
  gap: .32rem;
  margin: 0 -.4rem 0 -.6rem;
  padding: .4rem .9rem 1.6rem .6rem;
  mask: linear-gradient(transparent, #000 .5rem calc(100% - 1.8rem), transparent);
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
  grid-template-columns: 1.9rem 1.9rem minmax(0, 1fr) 6rem 4.6rem;
  align-items: center;
  gap: .6rem;
  width: 100%;
  min-height: 2.6rem;
  padding: .2rem .7rem .2rem .3rem;
  border-left: .24rem solid var(--c);
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 24%, var(--card)), var(--card) 48%);
  text-align: left;
}

.job .me button {
  border-color: color-mix(in srgb, var(--c) 60%, var(--border));
  border-left-color: #fff;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 46%, var(--card)), color-mix(in srgb, var(--c) 14%, var(--card)) 70%);
}

/* The plates lean like the buttons of the arena do. Sorted by name, the list still shows the number that is outlined. */
.job .readings button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border: 1px solid var(--border);
  border-radius: .4rem;
  background: linear-gradient(180deg, rgb(255 255 255/.07), rgb(0 0 0/.22)), var(--card);
  transform: skewX(-6deg);
}

.job .readings .shown::before {
  border-color: color-mix(in srgb, var(--c) 55%, var(--border));
}

.job .readings [aria-pressed=true]::before {
  border-color: color-mix(in srgb, var(--c) 50%, #fff);
  background: linear-gradient(180deg, color-mix(in srgb, var(--c) 72%, #fff 4%), color-mix(in srgb, var(--c) 48%, #000));
  box-shadow: 0 0 1rem color-mix(in srgb, var(--c) 55%, transparent);
}

.job .readings [aria-pressed=true] small {
  color: rgb(255 255 255/.86);
}

.job li [aria-pressed=true] {
  border-color: color-mix(in srgb, var(--c) 60%, #fff);
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 62%, var(--card)), color-mix(in srgb, var(--c) 26%, var(--card)));
  box-shadow: 0 0 .9rem color-mix(in srgb, var(--c) 50%, transparent);
}

.job li [data-place="1"] i {
  color: #ffd977;
  text-shadow: 0 0 .7rem rgb(255 207 98/.7);
}

.job li [data-place="2"] i {
  color: #dfe6f2;
}

.job li [data-place="3"] i {
  color: #e6a06a;
}

.job li i {
  color: var(--muted);
  font: italic 900 1.15rem/1 var(--shout);
  text-align: center;
}

.job li b {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: 800 1rem/1.2 var(--shout);
}

.job .me b {
  color: color-mix(in srgb, var(--c) 45%, #fff);
}

.job li em {
  font: 900 .98rem/1 var(--shout);
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.job li .logo {
  width: 1.9rem;
  height: 1.9rem;
}

.job .source {
  --bar: 2.9rem;
  --foot: 2.7rem;
  position: relative;
  border: 1px solid color-mix(in srgb, var(--c) 45%, var(--border));
  border-radius: .6rem;
  background: var(--code-bg);
  overflow: hidden;
}

.job .source p:first-child {
  height: var(--bar);
}

.job .source p {
  flex: none;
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

.job .source .file {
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

/* A bar under the code turns to whoever is above or below in the list. */
.job .steps {
  flex: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: var(--foot);
  margin-top: auto;
  border-top: 1px solid color-mix(in srgb, var(--c) 45%, var(--border));
  background: color-mix(in srgb, var(--c) 12%, var(--code-bg));
}

.job .step {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .7rem;
  min-width: 0;
  min-height: 0;
  padding: 0 .8rem;
  border: 0;
  border-radius: 0;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--teal) 14%, transparent), transparent);
  color: var(--ink);
  font: 800 .95rem/1 var(--shout);
  text-transform: uppercase;
  white-space: nowrap;
}

.job .step + .step {
  border-left: 1px solid color-mix(in srgb, var(--c) 35%, var(--border));
}

.job .step:active {
  background: color-mix(in srgb, var(--teal) 42%, transparent);
}

.job .hub {
  margin-left: auto;
  flex: none;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  color: var(--muted);
}

.job .hub svg {
  width: 1.35rem;
  height: 1.35rem;
  fill: currentcolor;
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
  color: var(--code-ink);
  font: 500 .8rem/1.55 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  tab-size: 4;
}

.job pre.moving span {
  display: inline-block;
}

/* Words on their way out. They lie over the code, which starts below the bar. */
.job .ghosts {
  position: absolute;
  inset: var(--bar) 0 var(--foot);
  overflow: hidden;
  pointer-events: none;
  color: var(--code-ink);
  font: 500 .8rem/1.55 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}

.job .ghosts span {
  position: absolute;
  top: 0;
  left: 0;
  white-space: pre;
}

.job pre:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: -2px;
}

/* Every arena has its own colours for these, in arena.css. Not classes: the rest of the site has a .call and a .text of its own. */
.job [data-as=note] {
  color: var(--code-note);
  font-style: italic;
}

.job [data-as=text] {
  color: var(--code-text);
}

.job [data-as=number] {
  color: var(--code-number);
}

.job [data-as=word] {
  color: var(--code-word);
}

.job [data-as=kind] {
  color: var(--code-kind);
}

.job [data-as=call] {
  color: var(--code-call);
}

.job [data-as=fixed] {
  color: var(--code-fixed);
}

.job [data-as=sign] {
  color: var(--code-sign);
}

@media (prefers-reduced-motion:no-preference) {
  .job .meter s {
    transition: transform .42s cubic-bezier(.2, .8, .2, 1);
  }

  .job .hub,
  .job button,
  .job .readings button::before {
    transition: color .18s, background .18s, border-color .18s, box-shadow .18s, transform .2s cubic-bezier(.3, 1.6, .5, 1);
  }

  .job li .logo {
    transition: transform .25s cubic-bezier(.3, 1.8, .5, 1);
  }

  @media (hover:hover) {
    .job li button:hover {
      transform: translateX(.35rem);
    }

    .job li button:hover .logo {
      transform: rotate(-8deg) scale(1.12);
    }
  }

  .job .source,
  .job .source p {
    transition: background .4s, border-color .4s;
  }

  .job .source .logo,
  .job .source p b,
  .job .source .file,
  .popup h2 > span {
    animation: job-turn .32s cubic-bezier(.2, .8, .2, 1);
  }

  @keyframes job-turn {
    from { opacity: 0; transform: translateY(.5rem); }
  }
}

@media (hover:hover) {
  .job .hub:hover {
    color: #fff;
    background: rgb(255 255 255/.12);
  }

  .job button:hover,
  .job .readings button:hover::before {
    border-color: color-mix(in srgb, var(--c) 60%, #fff);
  }

  .job .step:hover {
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--teal) 38%, transparent), transparent);
  }

  .job li button:hover {
    box-shadow: 0 0 .9rem color-mix(in srgb, var(--c) 42%, transparent);
  }
}

@media (max-width:58rem) {
  .job {
    grid-template-columns: minmax(0, 1fr);
  }

  .job .field {
    height: 29rem;
  }

  .job .source {
    height: auto;
    max-height: 30rem;
  }
}

.job .readings.one {
  grid-template-columns: minmax(0, 1fr) auto;
}

.job .by {
  margin: 0 0 .3rem;
  color: var(--muted);
  font: 600 .78rem/1.3 var(--body);
}

.job .untimed {
  margin: 0 0 .5rem;
  color: var(--muted);
}

/* The name matters more than a long bar. */
@media (max-width:30rem) {
  .job .readings:not(.one) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .job .readings:not(.one) .name {
    grid-column: 1/-1;
    display: flex;
    align-items: center;
    gap: .5rem;
    height: 2.4rem;
  }

  .job li button {
    grid-template-columns: 1.5rem 1.6rem minmax(0, 1fr) 3rem auto;
    gap: .4rem;
  }

  .job li .meter {
    min-width: 0;
  }
}

/* The smallest phones have room for a name or a bar. */
@media (max-width:23rem) {
  .job li button {
    grid-template-columns: 1.4rem 1.6rem minmax(0, 1fr) auto;
  }

  .job li .meter {
    display: none;
  }
}
</style>
