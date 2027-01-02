<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { headline } from '../lib/arena'
import { marks, nearest, outline, plot, ticks } from '../lib/tradeoff'
import type { AxisId } from '../lib/types'
import { t } from '../lib/words'
import LogoMark from './LogoMark.vue'

/** Speed against one other stat. The small one has a dot for everybody, and logos on the edge. In the big one everybody has a logo, and it is a link. */
const props = defineProps<{ axis: AxisId; big?: boolean; wide: number; high: number }>()
const hot = defineModel<string | null>('hot', { default: null })
const { data } = useArena()
const id = useId()
const root = ref<SVGSVGElement>()
const at = (axis: AxisId) => data.axes.findIndex((a) => a.id === axis)
const [x, y] = [at('peak'), at(props.axis)]
const size = computed(() => (props.big ? Math.max(20, Math.min(32, props.wide / 30)) : 19))
const pad = computed(() => size.value * .5 + 10)
const dots = computed(() => plot(data.fighters, x, y, props.wide, props.high, pad.value))
/** The numbers stand outside the plot. Small charts are drawn smaller, so their letters are larger. */
const letter = computed(() => (props.big && props.wide > 500 ? 12.5 : 14))
const gutter = computed(() => ({ left: letter.value * 4.8, below: letter.value + 9 }))
const columns = computed(() => ticks(data, x, y, true, props.wide, pad.value, letter.value * 5.6))
const lines = computed(() => ticks(data, x, y, false, props.high, pad.value, letter.value * 2.6))
const logos = computed(() => marks(props.big ? dots.value : dots.value.filter((d) => d.edge), size.value, props.wide, props.high))
const edge = computed(() => outline(dots.value, props.high))
const picked = computed(() => dots.value.find((d) => d.f.id === hot.value))
/** A dot has no logo of its own, so it borrows one for as long as somebody looks. */
const guest = computed(() => (picked.value && !logos.value.some((m) => m.f.id === hot.value) ? picked.value : null))

/** Dots are small, so getting close is enough. */
function seek(e: PointerEvent) {
  const box = root.value?.getBoundingClientRect()
  if (props.big || e.pointerType === 'touch' || !box?.width) return
  const scale = (props.wide + gutter.value.left) / box.width
  hot.value = nearest(dots.value, { x: (e.clientX - box.left) * scale - gutter.value.left, y: (e.clientY - box.top) * scale }, 16)?.f.id ?? null
}
/** A finger can't hover. Its first tap says who this is, and the second one goes there. */
let tapped = ''
function tap(e: MouseEvent, who: string) {
  if ((e as PointerEvent).pointerType !== 'touch' || tapped === who) return
  e.preventDefault()
  hot.value = tapped = who
}
function leave(e: PointerEvent) { if (e.pointerType !== 'touch') hot.value = null }
defineExpose({ seek })
</script>

<template>
  <svg ref="root" class="plot" :class="{ busy: picked, big }" :viewBox="`${-gutter.left} 0 ${wide + gutter.left} ${high + gutter.below}`" :role="big ? 'group' : 'img'" :aria-label="t('rank.maps.alt', { axis: t(`axis.${axis}`) })">
    <defs>
      <linearGradient :id="`${id}shade`" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--glow)" stop-opacity=".34" /><stop offset=".75" stop-color="var(--glow)" stop-opacity=".03" /></linearGradient>
      <linearGradient :id="`${id}line`" gradientUnits="userSpaceOnUse" x1="0" y1="0" :x2="wide" :y2="high"><stop offset="0" stop-color="color-mix(in srgb, var(--teal) 35%, #fff)" /><stop offset="1" stop-color="var(--teal)" /></linearGradient>
    </defs>
    <path class="grid" data-share="grid" :d="[...columns.map((c) => `M${c.at} 0V${high}`), ...lines.map((l) => `M0 ${l.at}H${wide}`)].join('')" />
    <g class="ticks" :font-size="letter"><text v-for="l in lines" :key="`y${l.label}`" :data-share="`y ${l.label}`" x="-7" :y="l.at" dy=".35em" text-anchor="end">{{ l.label }}</text><text v-for="c in columns" :key="`x${c.label}`" :data-share="`x ${c.label}`" :x="c.at" :y="high + letter + 5" text-anchor="middle">{{ c.label }}</text></g>
    <path class="shade" data-share="shade" :d="`${edge}H0Z`" :fill="`url(#${id}shade)`" />
    <path class="edge halo" data-share="halo" :d="edge" :pathLength="big ? undefined : 1" />
    <path class="edge" data-share="edge" :d="edge" :pathLength="big ? undefined : 1" :stroke="`url(#${id}line)`" />
    <path class="axes" data-share="axes" :d="`M0 0V${high}H${wide}`" />
    <path v-if="picked" class="cross" :d="`M0 ${picked.y}H${picked.x}V${high}`" :style="{ '--c': picked.f.color }" />
    <g v-if="!big" class="dots"><circle v-for="d in dots" :key="d.f.id" :data-share="`who ${d.f.id}`" :cx="d.x" :cy="d.y" r="3.3" :style="{ '--c': d.f.color }" /></g>
    <g v-for="m in logos.filter((l) => l.away)" :key="`p${m.f.id}`" class="true" data-late="last" :class="{ hot: hot === m.f.id }" :style="{ '--c': m.f.color }"><line :x1="m.x" :y1="m.y" :x2="m.mark.x" :y2="m.mark.y" /><circle :cx="m.x" :cy="m.y" r="2.6" /></g>
    <component
      :is="big ? 'a' : 'g'" v-for="(m, i) in logos" :key="m.f.id" class="who" :href="big ? link('fighter', m.f.lang) : undefined" :class="{ edged: m.edge, hot: hot === m.f.id }" :style="{ '--i': i, '--c': m.f.color }"
      :aria-label="big ? `${m.f.name}: ${headline(data, m.f, y)}, ${headline(data, m.f, x)}` : undefined" :transform="`translate(${m.mark.x.toFixed(1)} ${m.mark.y.toFixed(1)})`"
      v-on="big ? { pointerenter: () => hot = m.f.id, pointerleave: leave, focus: () => hot = m.f.id, blur: () => hot = null, click: (e: MouseEvent) => tap(e, m.f.id) } : {}"
    >
      <g class="chip" :data-share="`who ${m.f.id}`" :data-point="`${m.x - m.mark.x} ${m.y - m.mark.y}`">
        <rect :x="-size / 2 - 1" :y="-size / 2 - 1" :width="size + 2" :height="size + 2" :rx="size * .27" />
        <g :transform="`translate(${-size / 2} ${-size / 2}) scale(${size / 48})`"><LogoMark :fighter="m.f" :data-face="null" width="48" height="48" /></g>
        <rect v-if="big" class="seed" :x="-size / 2 - 1" :y="-size / 2 - 1" :width="size + 2" :height="size + 2" :rx="size * .4" />
      </g>
    </component>
    <g v-if="guest" class="guest" :transform="`translate(${guest.x.toFixed(1)} ${guest.y.toFixed(1)})`">
      <rect :x="-size / 2 - 1" :y="-size / 2 - 1" :width="size + 2" :height="size + 2" :rx="size * .27" />
      <g :transform="`translate(${-size / 2} ${-size / 2}) scale(${size / 48})`"><LogoMark :fighter="guest.f" :data-face="null" width="48" height="48" /></g>
    </g>
  </svg>
</template>

<style>
.plot {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.plot .logo {
  width: 48px;
  height: 48px;
}

.plot .grid {
  stroke: rgb(255 255 255/.07);
}

.plot .ticks {
  fill: var(--muted);
  font-family: var(--body);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.plot .axes {
  stroke: rgb(255 255 255/.22);
  stroke-linecap: round;
}

.plot :is(.edge, .axes, .cross) {
  fill: none;
}

.plot .edge {
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.plot .halo {
  stroke: var(--glow);
  stroke-width: 7;
  stroke-opacity: .2;
}

.plot .cross {
  stroke: color-mix(in srgb, var(--c) 60%, #fff);
  stroke-dasharray: 2 3;
}

.dots circle,
.true circle {
  fill: color-mix(in srgb, var(--c) 72%, #fff);
  stroke: #14101f;
}

.true line {
  stroke: color-mix(in srgb, var(--c) 60%, #fff);
  stroke-opacity: .5;
}

.busy .dots,
.busy .true:not(.hot) {
  opacity: .4;
}

/* The big chart grows out of the small one, so its lines are stretched. They stay as thick as they are. */
.big path[data-share] {
  vector-effect: non-scaling-stroke;
}

.big :is(path, text)[data-share] {
  transform-box: fill-box;
  transform-origin: 0 0;
}

.plot .chip > .seed {
  fill: color-mix(in srgb, var(--c) 72%, #fff);
  stroke: #14101f;
  opacity: 0;
  pointer-events: none;
}

.flying .plot {
  pointer-events: none;
}

.plot .chip > rect:first-child,
.guest > rect {
  fill: #14101f;
  stroke: rgb(255 255 255/.2);
}

.edged .chip > rect:first-child {
  stroke: color-mix(in srgb, var(--teal) 35%, #fff);
  stroke-width: 1.8;
  filter: drop-shadow(0 0 4px var(--glow));
}

.busy .who:not(.hot) .chip {
  opacity: .35;
}

.plot .hot .chip {
  transform: scale(1.22);
}

.plot .hot .chip > rect:first-child,
.guest > rect {
  stroke: #fff;
}

.plot a:focus {
  outline: none;
}

@media (prefers-reduced-motion:no-preference) {
  .plot .chip {
    transition: transform .18s cubic-bezier(.3, 1.8, .5, 1), opacity .18s;
  }

  .plot:not(.big) .chip {
    animation: map-drop .34s cubic-bezier(.2, 1.5, .4, 1) calc(.2s + var(--i) * 16ms) backwards;
  }

  .plot .dots {
    transition: opacity .18s;
  }

  .plot:not(.big) .edge {
    stroke-dasharray: 1 1;
    animation: map-draw 1s cubic-bezier(.6, 0, .2, 1);
  }

  .plot:not(.big) .shade {
    animation: map-shade .6s ease-out .6s backwards;
  }

  @keyframes map-draw {
    from { stroke-dashoffset: 1; }
  }

  @keyframes map-shade {
    from { opacity: 0; }
  }

  @keyframes map-drop {
    from { transform: scale(0); }
  }
}
</style>
