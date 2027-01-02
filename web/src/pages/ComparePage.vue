<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import RadarChart from '../components/RadarChart.vue'
import PageTrail from '../components/PageTrail.vue'
import TabStrip from '../components/TabStrip.vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { categories, grade, ratio, typical } from '../lib/arena'
import { GLYPHS } from '../lib/radar'
import { t } from '../lib/words'
import type { Token } from '../lib/words'

/**
 * One category: all its tags on one chart, and the same six rounds as bars below.
 * Nobody chose a scale: it is the best number of the round divided by this one. Half as far is twice the cost.
 */
const props = defineProps<{ id: string }>()
const emit = defineEmits<{ radar: [] }>()
const { data, hotAxis } = useArena()
const all = categories(data)
/** In this order neighbours stay apart for colour-blind eyes too. A category has seven tags at most. */
const COLORS = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263']
const sides = computed(() => {
  const tags = all.find((c) => c.question === props.id)?.tags ?? []
  const found = tags.map((tag) => ({ tag, cells: data.axes.map((_, i) => typical(data, tag, i)) })).filter((s) => s.cells.some(Boolean))
  const tops = data.axes.map((_, i) => Math.min(...found.map((s) => s.cells[i]?.load ?? Infinity)))
  return found.map(({ tag, cells }, n) => ({
    tag, color: COLORS[n]!,
    cells: cells.map((c, i) => c && { ...c, far: Math.exp(tops[i]! - c.load), times: ratio(Math.exp(c.load - tops[i]!)) }),
  }))
})
const rounds = computed(() => data.axes.map(({ id }, i) => ({
  id, rows: sides.value.flatMap(({ cells, ...s }) => (cells[i] ? [{ ...s, ...cells[i] }] : [])).toSorted((a, b) => a.load - b.load),
})))
/** The ones you keep, and the one under the pointer. With none of them all are lit. */
const kept = ref<string[]>([])
const hot = ref<string | null>(null)
const lit = (tag: string) => (!kept.value.length && !hot.value) || kept.value.includes(tag) || hot.value === tag
const keep = (tag: string) => { kept.value = kept.value.includes(tag) ? kept.value.filter((k) => k !== tag) : [...kept.value, tag] }
/** Another category takes over in place: the chart makes its entrance again, the bars run to their new values, and the words are replaced. */
const turned = ref(false)
watch(() => props.id, () => { turned.value = true; kept.value = []; hot.value = null })
const teams = computed(() => sides.value.map((s) => ({
  name: t(`tag.${s.tag}` as Token), color: s.color, off: !lit(s.tag),
  far: s.cells.map((c) => c?.far ?? 0), notes: s.cells.map((c) => (c ? (c.far === 1 ? t('rank.best') : c.times) : '–')),
})))
</script>

<template>
  <div class="page category compare" :class="{ turned }">
    <PageTrail :steps="[{ name: t('cat.title'), href: link('category') }]" />
    <header class="title"><h1 :key="id" tabindex="-1" :data-name="`q-${id}`" :style="{ '--long': 10 }">{{ t(`cat.${id}` as Token) }}</h1><p :key="id">{{ t(`cat.${id}.about` as Token) }}</p></header>
    <TabStrip :aria-label="t('cat.title')" :now="id" :tabs="all.map((c) => ({ id: c.question, name: t(`cat.${c.question}` as Token), href: link('compare', c.question) }))" />

    <section class="six-chart">
      <RadarChart :key="id" :teams="teams" graded @enter="emit('radar')" />
      <div class="six-names">
        <ul class="corners" @pointerleave="hot = null">
          <li v-for="(s, n) in sides" :key="n" :data-row="s.tag" :class="{ off: !lit(s.tag), kept: kept.includes(s.tag) }" :style="{ '--c': s.color }" @pointerenter="(e: PointerEvent) => { if (e.pointerType === 'mouse') hot = s.tag }">
            <button type="button" data-punch :aria-pressed="kept.includes(s.tag)" @click="keep(s.tag)"><span :key="s.tag" class="name"><b :data-name="s.tag">{{ t(`tag.${s.tag}` as Token) }}</b><small>{{ t(`tag.${s.tag}.about` as Token) }}</small></span></button>
            <a :href="link('category', s.tag)" :aria-label="t(`tag.${s.tag}` as Token)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3L17 12L8 21V15L11 12L8 9Z" /></svg></a>
          </li>
        </ul>
        <p>{{ t('cmp.about') }}</p>
      </div>
    </section>

    <div class="six-rounds">
      <section v-for="(r, k) in rounds" :key="r.id" class="six-round" :class="{ now: hotAxis === k }" :data-round="r.id" :style="{ '--k': k }" @pointerenter="hotAxis = k" @pointerleave="hotAxis = null">
        <h2 class="shelf-title" :title="t(`axis.${r.id}.about` as Token)">{{ t(`axis.${r.id}` as Token) }}<svg viewBox="0 0 24 24" aria-hidden="true"><path :d="GLYPHS[r.id]" /></svg></h2>
        <ol>
          <li v-for="(row, n) in r.rows" :key="n" :class="{ best: row.far === 1, off: !lit(row.tag) }" :data-tag="row.tag" :title="row.full" :style="{ '--c': row.color, '--n': n }">
            <u :data-grade="grade(row.far)">{{ grade(row.far) }}</u><b>{{ t(`tag.${row.tag}` as Token) }}</b><small>{{ row.says }}</small><em>{{ row.far === 1 ? t('rank.best') : row.times }}</em>
            <i class="meter"><s :style="{ width: `${row.far * 100}%` }" /></i>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<style>
.six-chart {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  align-items: center;
  gap: 1.5rem;
  margin: 1.2rem 0 1.4rem;
  --one: var(--teal);
}

.six-chart .radar {
  height: auto;
  max-height: 33rem;
}

/* The same plates as in the list of categories. One press keeps it on the chart, the arrow goes in. */
.six-names .corners li {
  position: relative;
  display: flex;
  border: 1px solid transparent;
  border-left: .3rem solid var(--c);
  border-radius: .45rem;
  background: linear-gradient(100deg, color-mix(in srgb, var(--c) 30%, var(--card)), var(--card) 70%) border-box;
}

.six-names .corners button {
  flex: 1;
  min-width: 0;
  padding: .5rem .7rem .55rem;
  border: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  text-align: left;
  cursor: var(--press);
}

.six-names .corners a {
  display: grid;
  grid-template-columns: auto;
  place-items: center;
  width: 2.6rem;
  padding: 0;
  border: 0;
  border-radius: 0 .4rem .4rem 0;
  background: none;
}

.six-names .corners a svg {
  width: 1.2rem;
  fill: color-mix(in srgb, var(--c) 55%, #fff);
}

.six-names .kept {
  border-color: var(--c);
  box-shadow: 0 0 1.1rem color-mix(in srgb, var(--c) 45%, transparent);
}

.six-names .off {
  opacity: .42;
}

.six-names p {
  margin: .8rem .2rem 0;
  color: var(--muted);
  font-size: .86rem;
  line-height: 1.45;
}

.six-rounds {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .9rem;
}

.six-round {
  padding: .75rem .9rem .9rem;
  border: 1px solid var(--border);
  border-radius: .7rem;
  background: color-mix(in srgb, var(--card) 70%, transparent);
}

.six-round.now {
  border-color: var(--teal);
  box-shadow: 0 0 1.2rem color-mix(in srgb, var(--teal) 25%, transparent);
}

.six-round .shelf-title {
  margin: 0 0 .6rem;
  font-size: 1.02rem;
}

.six-round .shelf-title svg {
  flex: none;
  order: 1;
  width: 1.15rem;
  fill: none;
  stroke: var(--teal);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.six-round ol {
  display: grid;
  gap: .6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.six-round li {
  display: grid;
  grid-template-columns: 1.55rem minmax(0, 1fr) auto 3.6rem;
  align-items: baseline;
  gap: .22rem .55rem;
}

.six-round li.off {
  opacity: .25;
}

.six-round b {
  font: italic 800 .98rem/1.15 var(--shout);
  text-transform: uppercase;
}

/* One letter for each fifth of the bar. */
.six-round u {
  --g: #b3b9cb;
  grid-row: 1/3;
  align-self: center;
  display: grid;
  place-items: center;
  height: 1.75rem;
  border-radius: .25rem;
  background: var(--g);
  color: #10131c;
  font: italic 900 1.05rem/1 var(--shout);
  text-decoration: none;
  transform: skewX(-8deg);
}

.six-round [data-grade=A] { --g: #ffd977; }
.six-round [data-grade=B] { --g: #93d98b; }
.six-round [data-grade=D] { --g: #f2a65a; }
.six-round [data-grade=E] { --g: #ef6a62; }

.six-round small {
  color: var(--muted);
  font-size: .82rem;
  font-variant-numeric: tabular-nums;
}

.six-round em {
  font: italic 900 1.05rem/1.1 var(--shout);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.six-round .best em {
  color: #ffd977;
}

/* The line in the middle is twice the cost. */
.six-round .meter {
  position: relative;
  grid-column: 2/-1;
  width: auto;
  transform: skewX(-20deg);
  border-radius: .12rem;
}

.six-round .meter::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 50%;
  width: 2px;
  background: rgb(255 255 255/.35);
}

.six-round .meter s {
  min-width: 3px;
}

@media (hover:hover) {
  .six-names .corners a:hover {
    background: color-mix(in srgb, var(--c) 45%, transparent);
    box-shadow: none;
    transform: none;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .six-names .corners li,
  .six-round,
  .six-round li {
    transition: opacity .18s, box-shadow .2s, border-color .2s, transform .2s cubic-bezier(.3, 1.6, .5, 1);
  }

  .six-round .meter s {
    transition: width .6s cubic-bezier(.2, .8, .3, 1), background .4s;
    animation: bar-grow .6s cubic-bezier(.2, .8, .3, 1) calc(.15s + var(--k) * 60ms + var(--n) * 35ms) backwards;
  }

  .turned h1,
  .turned .title p,
  .turned .six-names .name {
    animation: words-in .35s ease-out;
  }

  @media (hover:hover) {
    .six-names .corners li:hover {
      transform: translateX(.3rem);
    }
  }
}

@keyframes bar-grow {
  from { transform: scaleX(0); }
}

@keyframes words-in {
  from { opacity: 0; transform: translateY(.5rem); }
}

@media (max-width:66rem) {
  .six-rounds {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width:48rem) {
  .six-chart,
  .six-rounds {
    grid-template-columns: minmax(0, 1fr);
  }

  .six-chart {
    gap: .6rem;
    margin-top: .4rem;
  }
}
</style>
