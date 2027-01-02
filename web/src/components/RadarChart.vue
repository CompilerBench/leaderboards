<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch, watchEffect } from 'vue'
import { useArena } from '../composables/useArena'
import { useTween } from '../composables/useTween'
import { find, grade, headline, reach, verdict } from '../lib/arena'
import { t } from '../lib/words'
import { GLOW, GLYPHS, RADIUS, SPREAD, along, broken, outline, point, slice, swing } from '../lib/radar'
import type { RadarPicture } from '../lib/radar'
import type { Fighter } from '../lib/types'

/**
 * One or two fighters over the six stats. Wider is better, and each badge has the colour of whoever leads that stat.
 * Graded, it makes an entrance: the ring spins, the shape opens from the middle, and the grades land while it does.
 */
const props = withDefaults(defineProps<{ fighters?: readonly Fighter[]; now?: number | null; graded?: boolean; teams?: readonly Team[] }>(), { fighters: () => [] })
/** What takes the place of fighters: shapes that are worked out already, and up to eight of them. */
export interface Team { name: string; color: string; far: readonly number[]; off: boolean; notes: readonly string[] }
const size = computed(() => props.teams?.length ?? props.fighters.length)
/** With many shapes the glow would bury them, so only the lit ones carry it. */
const lively = (n: number) => !props.teams || (!props.teams[n]!.off && props.teams.filter((team) => !team.off).length < 3)
const ink = (n: number) => (props.teams?.[n] ? { '--ink-of': props.teams[n].color } : undefined)
/** One team alone says how it did in each stat. */
const notes = computed(() => { const lone = props.teams?.filter((team) => !team.off); return lone?.length === 1 ? lone[0]!.notes : null })
/** The 3D stage draws the same picture behind the fighters. */
const emit = defineEmits<{ paint: [picture: RadarPicture]; enter: [] }>()
const { data, hotAxis, colors } = useArena()
const id = useId()
const RINGS = computed(() => (props.teams ? [0.25, 0.5] : [0.25, 0.5, 0.75]))
/** Slices of one trailing sweep that is soft in front too, and the strokes of one comet: long and thin to short and thick. */
const TRAIL = Array.from({ length: 14 }, (_, i) => slice(-5 * (i + 1), 7 - i * 0.5))
const COMET = [[150, 1.2], [105, 1.8], [68, 2.5], [38, 3.2], [16, 4]] as const
const FULL = outline(data.axes.map(() => 1))
const BADGE = 'M0-17 14.700-8.500V8.500L0 17-14.700 8.500V-8.500Z'
const spots = data.axes.map(({ id: axis }, i) => {
  const [x, y] = point(i, 1.17)
  const side = i % 3 === 0 ? 0 : i < 3 ? 1 : -1
  return {
    axis, glyph: GLYPHS[axis], x, y, tx: side * 25, ty: side ? 6 : i ? 36 : -25, anchor: side === 0 ? 'middle' : side > 0 ? 'start' : 'end',
    /** A grade stands under its name, or next to the badge at the top and the bottom. */
    gx: side * 25 || 24, gy: side ? 38 : 12, ga: side < 0 ? 'end' : 'start',
  }
})
const goal = () => props.teams?.flatMap((team) => team.far) ?? props.fighters.flatMap((f) => data.axes.map((_, i) => reach(data, f.loads?.[i], i)))
const now = useTween(goal, 620, true)
const shapes = computed(() => Array.from({ length: size.value }, (_, n) => data.axes.map((_a, i) => now.value[n * 6 + i] ?? 0)))
/** The first is drawn last, over the others. This order never changes: a shape that moves in the page would open all over again. */
const back = computed(() => shapes.value.map((_, i) => shapes.value.length - 1 - i))
/** Singled out from the others. It snaps to its edge, from the inside. */
const chosen = (n: number) => Boolean(props.teams && !props.teams[n]!.off && props.teams.some((team) => team.off))
/** Nothing of a team leaves the hexagon, not even its glow. */
const walls = computed(() => (props.teams ? `url(#${id}hex)` : undefined))
const leads = computed(() => data.axes.map((_, i) => {
  const [a, b] = props.fighters
  if (!a || !b) return a && find(data, data.holders[i] ?? '')?.id === a.id ? 'p1' : ''
  return { a: 'p1', b: 'p2', '=': '' }[verdict(data, a, b, i)]
}))
const isHot = (i: number) => props.now === i || hotAxis.value === i
/** One light for all six. It turns to the next stat, the shorter way round. */
const lit = computed(() => hotAxis.value ?? props.now ?? null)
const aim = ref((lit.value ?? 0) * 60)
watch(lit, (axis) => { if (axis !== null) aim.value = swing(aim.value, axis) })
const beam = useTween(() => [aim.value, lit.value === null ? 0 : 1], 750)
/** The mark that rides along each outline, under the light. */
const riders = computed(() => shapes.value.map((s) => point(beam.value[0]! / 60, along(s, beam.value[0]!)).join(' ')))
const summary = computed(() => t('radar.alt', { names: (props.teams ?? props.fighters).map((f) => f.name).join(', ') }))
watchEffect(() => emit('paint', {
  shapes: shapes.value, colors: [...colors.value], leads: leads.value, now: lit.value, turn: beam.value[0]!, glow: beam.value[1]!,
  axes: data.axes.map(({ id: axis }) => ({ id: axis, label: t(`axis.${axis}`) })),
}))

/** How far apart the six corners come in, and how fast a grade flickers, in milliseconds. */
const [APART, FLICKER] = [65, 45]
/** Bright pieces of the ring, thin behind and thick in front. Only a spin shows them. */
const STREAKS = [0, 120, 240].flatMap((a) => [[62, 2], [40, 4], [18, 7]].map(([long, wide]) => {
  const [from, to] = [a - long!, a].map((d) => point(d / 60, 172 / RADIUS).map((v) => v.toFixed(1)).join(' '))
  return { d: `M${from}A172 172 0 0 1 ${to}`, wide }
}))
const SCALE = 'ABCDE'
const grades = computed(() => data.axes.map((_, i) => {
  const load = props.graded ? props.fighters[0]?.loads?.[i] : null
  return typeof load === 'number' ? grade(reach(data, load, i)) : ''
}))
/** How many letters each grade still runs through before it stops at its own. */
const left = ref<number[]>([])
const letters = computed(() => grades.value.map((g, i) => g && SCALE[(SCALE.indexOf(g) + (left.value[i] ?? 0)) % 5]!))
const clocks = new Set<ReturnType<typeof setTimeout>>()
/** A grade flickers from the moment it lands. Without motion it never lands, so it never flickers. */
function land(i: number, steps = 4) {
  left.value[i] = steps
  if (!steps) return
  const clock = setTimeout(() => { clocks.delete(clock); land(i, steps - 1) }, FLICKER)
  clocks.add(clock)
}
onBeforeUnmount(() => clocks.forEach(clearTimeout))

/** Scrolled away, its lights wait. */
const svg = ref<SVGSVGElement>()
const away = ref(false)
let eyes: IntersectionObserver | null = null
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return
  eyes = new IntersectionObserver(([e]) => { away.value = !e?.isIntersecting })
  eyes.observe(svg.value!)
})
onBeforeUnmount(() => eyes?.disconnect())
</script>

<template>
  <svg ref="svg" class="radar" :class="{ away, graded, walled: teams }" :viewBox="graded ? '-290 -240 580 480' : '-310 -240 620 480'" role="img" :aria-label="summary">
    <defs>
      <radialGradient :id="`${id}core`" gradientUnits="userSpaceOnUse" cx="0" cy="0" :r="RADIUS">
        <stop offset="0" stop-color="#4b3d80" stop-opacity=".9" /><stop offset=".6" stop-color="#241c42" stop-opacity=".9" /><stop offset="1" stop-color="#120d1f" stop-opacity=".92" />
      </radialGradient>
      <linearGradient :id="`${id}sheen`" x1="0" y1="0" x2=".35" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".2" /><stop offset=".42" stop-color="#fff" stop-opacity=".03" /><stop offset=".43" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient :id="`${id}rim`" gradientUnits="userSpaceOnUse" x1="-90" y1="-160" x2="90" y2="160">
        <stop offset="0" stop-color="#fff" stop-opacity=".85" /><stop offset=".45" stop-color="#8f7fce" stop-opacity=".45" /><stop offset="1" stop-color="#cfc4f5" stop-opacity=".7" />
      </linearGradient>
      <template v-for="n in back" :key="n">
        <radialGradient :id="`${id}fill${n}`" :class="`p${n + 1}`" :style="ink(n)" gradientUnits="userSpaceOnUse" cx="0" cy="0" :r="RADIUS">
          <stop class="tint" offset="0" stop-opacity=".03" /><stop class="tint" offset=".55" stop-opacity=".16" /><stop class="tint" offset="1" stop-opacity=".46" />
        </radialGradient>
        <linearGradient :id="`${id}edge${n}`" :class="`p${n + 1}`" :style="ink(n)" gradientUnits="userSpaceOnUse" x1="-90" y1="-160" x2="90" y2="160">
          <stop class="bright" offset="0" /><stop class="tint" offset=".5" /><stop class="bright" offset="1" />
        </linearGradient>
        <radialGradient :id="`${id}orb${n}`" :class="`p${n + 1}`" :style="ink(n)"><stop offset="0" stop-color="#fff" /><stop class="tint" offset=".3" stop-opacity=".75" /><stop class="tint" offset="1" stop-opacity="0" /></radialGradient>
      </template>
      <radialGradient :id="`${id}light`" :class="lit === null ? '' : leads[lit]" gradientUnits="userSpaceOnUse" cx="0" cy="0" :r="RADIUS">
        <stop class="lamp" offset="0" stop-opacity="0" /><stop class="lamp" offset="1" stop-opacity=".17" />
      </radialGradient>
      <radialGradient :id="`${id}scan`" gradientUnits="userSpaceOnUse" cx="0" cy="0" :r="RADIUS">
        <stop offset=".1" stop-color="#cbbcff" stop-opacity="0" /><stop offset="1" stop-color="#cbbcff" stop-opacity=".028" />
      </radialGradient>
      <clipPath :id="`${id}hex`"><polygon :points="FULL" /></clipPath>
    </defs>

    <g class="radar-bezel" @animationstart="(e: AnimationEvent) => { if (e.animationName === 'radar-spin') emit('enter') }"><circle r="172" /><circle class="ticks" r="172" pathLength="360" /><g v-if="graded" class="radar-streaks"><path v-for="s in STREAKS" :key="s.d" :d="s.d" :stroke-width="s.wide" /></g></g>
    <polygon class="radar-core" :points="FULL" :fill="`url(#${id}core)`" />
    <g class="web">
      <polygon v-for="r in RINGS" :key="r" :points="outline(data.axes.map(() => r))" />
      <line v-for="(_, i) in spots" :key="i" :x2="point(i, 1)[0]" :y2="point(i, 1)[1]" />
    </g>
    <g :clip-path="`url(#${id}hex)`">
      <g class="radar-scan" :class="{ off: lit !== null }"><path v-for="d in TRAIL" :key="d" :d="d" :fill="`url(#${id}scan)`" /></g>
      <g class="radar-beam" :transform="`rotate(${beam[0]})`" :opacity="beam[1]"><path v-for="s in SPREAD" :key="s" :d="slice(-s, s)" :fill="`url(#${id}light)`" /></g>
    </g>

    <g v-for="n in back" :key="`f${n}`" class="radar-snap" :class="{ chosen: chosen(n) }"><polygon class="radar-fill" :class="{ off: teams?.[n]?.off, many: size > 2 }" :points="outline(shapes[n]!)" :fill="`url(#${id}fill${n})`" /></g>
    <polygon class="radar-sheen" :points="FULL" :fill="`url(#${id}sheen)`" />
    <polygon class="radar-rim" :points="FULL" :stroke="`url(#${id}rim)`" />
    <polygon v-if="graded" class="radar-boom" :points="FULL" />

    <g v-for="n in back" :key="n" class="radar-blade" :class="[`p${n + 1}`, { off: teams?.[n]?.off }]" :style="ink(n)">
      <g class="radar-snap" :class="{ chosen: chosen(n) }">
        <g :clip-path="walls">
          <polygon v-for="[w, o] in lively(n) ? GLOW : []" :key="w" class="radar-halo" :points="outline(shapes[n]!)" :stroke-width="w" :stroke-opacity="o" />
          <polygon class="area" :points="outline(shapes[n]!)" :stroke="`url(#${id}edge${n})`" />
          <polygon v-for="[long, w] in lively(n) ? COMET : []" :key="long" class="radar-spark" :points="outline(shapes[n]!)" pathLength="1000" :stroke-width="w" :style="{ '--long': long, strokeDasharray: `${long} ${1000 - long}` }" />
          <template v-if="teams"><circle v-for="(r, i) in shapes[n]" :key="`o${i}`" :cx="point(i, r)[0]" :cy="point(i, r)[1]" r="11" :fill="`url(#${id}orb${n})`" /></template>
        </g>
        <template v-if="teams || fighters[n]!.loads">
          <g v-for="(r, i) in shapes[n]" :key="i" :transform="`translate(${point(i, r).join(' ')})`">
            <circle v-if="props.now === i" class="radar-wave" r="10" />
            <circle v-if="!teams" r="11" :fill="`url(#${id}orb${n})`" /><path v-if="n === 0" class="radar-gem" d="M0-4.500 4.500 0 0 4.500-4.500 0Z" /><circle v-else class="radar-gem" r="3.500" />
          </g>
          <g v-if="!teams" class="radar-rider" :transform="`translate(${riders[n]})`" :opacity="beam[1]"><circle r="24" :fill="`url(#${id}orb${n})`" /><circle class="radar-gem" r="6" /></g>
        </template>
      </g>
    </g>

    <g v-if="teams" class="radar-rule" aria-hidden="true"><text v-for="r in RINGS" :key="r" :x="-RADIUS * r * 0.866" y="4" text-anchor="middle">{{ 1 / r }}×</text></g>
    <g
      v-for="(s, i) in spots" :key="`s${i}`" class="radar-spot" :class="[leads[i], { now: isHot(i), blank: !teams && fighters.every((f) => typeof f.loads?.[i] !== 'number') }]" :transform="`translate(${s.x} ${s.y})`" :style="graded && { '--at': `${i * APART}ms` }"
      @pointerenter="hotAxis = i" @pointerleave="hotAxis = null"
    >
      <g class="radar-badge">
        <path class="radar-plate" :d="BADGE" />
        <path v-if="s.glyph" class="radar-glyph" transform="translate(-9 -9) scale(.75)" :d="s.glyph" />
        <circle v-else class="radar-dot" r="4" />
      </g>
      <title v-if="graded">{{ t(`axis.${s.axis}`) }}: {{ teams ? notes?.[i] : headline(data, fighters[0]!, i) }}. {{ grades[i] && t('radar.grade', { axis: t(`axis.${s.axis}`) }) }}</title>
      <text v-if="notes?.[i]" class="radar-note" :x="s.anchor === 'middle' ? 24 : s.tx" :y="s.anchor === 'middle' ? 6 : 27" :text-anchor="s.anchor === 'middle' ? 'start' : s.anchor">{{ notes[i] }}</text>
      <g v-if="grades[i]" class="radar-grade" :style="{ transformOrigin: `${s.gx}px ${s.gy - 10}px` }" @animationstart="land(i)"><text :x="s.gx" :y="s.gy + (broken(t(`axis.${s.axis}`), s.anchor !== 'middle').length - 1) * 20" :text-anchor="s.ga">{{ letters[i] }}</text></g>
      <text :x="s.tx" :y="s.ty" :text-anchor="s.anchor" :class="{ now: props.now === i, hot: hotAxis === i }"><tspan v-for="(line, l) in broken(t(`axis.${s.axis}`), s.anchor !== 'middle')" :key="l" :x="s.tx" :dy="l ? '1.1em' : 0">{{ line }}</tspan></text>
    </g>
  </svg>
</template>

<style>
.radar {
  --none: #8d86a3;
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.radar .p1 {
  --ink-of: var(--one);
}

.radar .p2 {
  --ink-of: var(--two);
}

.radar .tint {
  stop-color: var(--ink-of);
}

.radar .bright {
  stop-color: color-mix(in srgb, var(--ink-of) 45%, #fff);
}

.radar .lamp {
  stop-color: color-mix(in srgb, var(--ink-of, #b7a9e6) 60%, #fff);
}

.radar-bezel circle {
  fill: none;
  stroke: #6d5fa3;
  stroke-opacity: .35;
}

.radar-bezel .ticks {
  stroke-opacity: .8;
  stroke-width: 7;
  stroke-dasharray: 1 5;
}

.web * {
  fill: none;
  stroke: #b5a7e6;
  stroke-opacity: .2;
}

.radar-rim {
  fill: none;
  stroke-width: 1.8;
  stroke-linejoin: round;
}

.radar-sheen,
.radar-beam {
  pointer-events: none;
}

.radar-blade .radar-halo {
  fill: none;
  stroke: var(--ink-of);
  stroke-linejoin: round;
}

.radar-blade .area {
  fill: none;
  stroke-width: 2.6;
  stroke-linejoin: round;
}

/* Every stroke ends at the same head, so the tail thins out behind it. */
.radar-blade .radar-spark {
  fill: none;
  stroke: #fff;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-opacity: .28;
  stroke-dashoffset: calc(var(--long) * 1px);
}

.radar-gem {
  fill: #fff;
}

.radar-fill.many {
  opacity: .35;
}

.radar-fill.off {
  opacity: 0;
}

.radar-blade.off {
  opacity: .12;
}

.radar .radar-rule text {
  fill: #b5a7e6;
  font-size: 12px;
  stroke-width: 3;
}

.radar .radar-note {
  fill: #ffd977;
  font: italic 900 21px/1 var(--shout);
}

.radar-scan.off {
  opacity: 0;
}

.radar-wave {
  fill: none;
  stroke: var(--ink-of);
  stroke-width: 4;
  opacity: 0;
}

.radar-spot {
  cursor: var(--aim);
}

.radar-plate {
  fill: #1c1630;
  stroke: var(--ink-of, var(--none));
  stroke-width: 2.5;
}

.radar-glyph {
  fill: none;
  stroke: #f3effc;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.radar-spot .radar-dot {
  fill: #f3effc;
}

.radar-spot.now .radar-plate {
  fill: var(--ink-of, var(--none));
}

.radar-spot.now .radar-glyph {
  stroke: #120e1d;
}

.radar-spot.now .radar-badge {
  transform: scale(1.3);
}

.radar text {
  fill: #e4dff0;
  font: 700 18px var(--display, var(--body));
  letter-spacing: .02em;
  paint-order: stroke;
  stroke: #120d1f;
  stroke-width: 5;
  stroke-linejoin: round;
}

.radar text.now,
.radar text.hot {
  fill: #fff;
}

.radar.graded {
  overflow: visible;
}

.radar-streaks {
  fill: none;
  stroke: color-mix(in srgb, var(--one) 45%, #fff);
  stroke-linecap: round;
  opacity: 0;
}

.radar-boom {
  fill: none;
  stroke: color-mix(in srgb, var(--one) 50%, #fff);
  stroke-width: 4;
  opacity: 0;
}

.radar .radar-grade text {
  fill: #fff;
  font: italic 900 34px/1 var(--shout);
}

/* The belts it holds are gold, like everywhere else. */
.radar .p1 .radar-grade text {
  fill: #ffd977;
}

/* Nobody measured it, which is not the same as a zero. */
.radar-spot.blank {
  opacity: .38;
}

@media (prefers-reduced-motion:no-preference) {
  /* It turns by moving its dashes. Turning the circle would lay out the whole chart every frame. */
  .radar-bezel .ticks {
    animation: radar-ticks 60s linear infinite;
  }

  .radar-scan {
    animation: radar-turn 7s linear infinite;
    transition: opacity .3s;
  }

  .radar-blade .radar-spark {
    animation: radar-run 4.5s linear infinite;
  }

  .radar-blade.p2 .radar-spark {
    animation-duration: 5.6s;
    animation-delay: -2.8s;
  }

  .radar .radar-scan.off,
  .radar.away * {
    animation-play-state: paused;
  }

  /* Nobody sees it behind character select, or while the big one stands on the stage. */
  .picking .radar * {
    animation: none;
  }

  @media (width > 54rem) {
    .behind .radar * {
      animation: none;
    }
  }

  /* The entrance. The ring winds down for a second. Meanwhile the shape opens and the corners come in clockwise, grade and all. */
  .radar.graded .radar-bezel {
    animation: radar-spin 1.1s cubic-bezier(.12, .62, .2, 1) var(--wait, 0s) backwards;
  }

  .radar-streaks {
    animation: radar-dim 1.1s linear var(--wait, 0s) backwards;
  }

  .radar.graded :is(.radar-fill, .radar-blade) {
    animation: radar-open .55s cubic-bezier(.25, 1.5, .45, 1) calc(var(--wait, 0s) + .14s) backwards;
  }

  /* These never swing past their edge. */
  .radar.graded.walled :is(.radar-fill, .radar-blade) {
    animation-timing-function: cubic-bezier(.16, .9, .3, 1);
  }

  .radar-snap.chosen {
    animation: radar-snap .42s cubic-bezier(.16, .9, .3, 1);
  }

  .radar-snap.chosen .area {
    animation: radar-flash .55s ease-out;
  }

  .radar-snap.chosen .radar-fill {
    opacity: .85;
  }

  .radar-boom {
    animation: radar-boom .5s cubic-bezier(.1, .7, .3, 1) calc(var(--wait, 0s) + .34s);
  }

  .radar.graded .radar-badge {
    animation: radar-pop .3s cubic-bezier(.3, 1.8, .5, 1) calc(var(--wait, 0s) + .06s + var(--at)) backwards;
  }

  .radar.graded .radar-spot > text {
    animation: radar-show .2s linear calc(var(--wait, 0s) + .1s + var(--at)) backwards;
  }

  .radar-grade {
    animation: radar-land .26s cubic-bezier(.2, 1.5, .4, 1) calc(var(--wait, 0s) + .2s + var(--at)) backwards;
  }

  .radar-wave {
    animation: radar-hit .9s cubic-bezier(.1, .7, .3, 1) 2;
  }

  .radar-fill,
  .radar-blade {
    transition: opacity .2s;
  }

  .radar-badge {
    transition: transform .3s cubic-bezier(.3, 2, .5, 1);
  }

  .radar .lamp {
    transition: stop-color .5s;
  }

  .radar-plate,
  .radar text {
    transition: fill .25s, fill-opacity .25s, stroke .25s;
  }
}

@keyframes radar-turn {
  to {
    transform: rotate(360deg);
  }
}

@keyframes radar-spin {
  from {
    transform: rotate(-400deg) scale(1.12);
  }
}

@keyframes radar-dim {
  0%,
  45% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

@keyframes radar-pop {
  from {
    transform: scale(0);
  }
}

@keyframes radar-show {
  from {
    opacity: 0;
  }
}

@keyframes radar-open {
  from {
    transform: scale(0);
  }
}

@keyframes radar-snap {
  from {
    transform: scale(.55);
  }
}

@keyframes radar-flash {
  from {
    stroke: #fff;
    stroke-width: 9;
  }
}

@keyframes radar-boom {
  from {
    opacity: .9;
    transform: scale(.75);
  }

  to {
    opacity: 0;
    transform: scale(1.4);
  }
}

@keyframes radar-land {
  from {
    opacity: 0;
    transform: scale(2.4);
  }
}

@keyframes radar-ticks {
  to {
    stroke-dashoffset: 360;
  }
}

@keyframes radar-run {
  to {
    stroke-dashoffset: calc(var(--long) * 1px - 1000px);
  }
}

@keyframes radar-hit {
  from {
    opacity: 1;
    transform: scale(.4);
  }

  to {
    opacity: 0;
    transform: scale(4.5);
  }
}
</style>
