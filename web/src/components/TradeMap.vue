<script setup lang="ts">
import { computed, ref } from 'vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { headline } from '../lib/arena'
import { plot, reading, unitOf } from '../lib/tradeoff'
import type { AxisId } from '../lib/types'
import type { Token } from '../lib/words'
import { t } from '../lib/words'
import LogoMark from './LogoMark.vue'
import SheetDialog from './SheetDialog.vue'
import TradePlot from './TradePlot.vue'

/** One chart on a card. A click anywhere on it opens the big one. */
const props = defineProps<{ axis: AxisId }>()
const { data } = useArena()
const at = (axis: AxisId) => data.axes.findIndex((a) => a.id === axis)
const [x, y] = [at('peak'), at(props.axis)]
/** What the numbers along an axis are. */
const meaning = (id: AxisId) => t(`rank.maps.${id}` as Token)
const card = ref<HTMLElement>()
const small = ref<InstanceType<typeof TradePlot>>()
const open = ref(false)
const hot = ref<string | null>(null)
const picked = computed(() => data.fighters.find((f) => f.id === hot.value))
const edge = computed(() => plot(data.fighters, x, y, 1, 1, 0).filter((d) => d.edge).toSorted((a, b) => a.x - b.x).map((d) => d.f))
/** A phone is held upright, and so is its chart. */
const room = ref({ wide: 960, high: 500 })

function show() {
  hot.value = null
  room.value = window.innerWidth < 720 ? { wide: 360, high: 400 } : { wide: 960, high: 500 }
  open.value = true
}
</script>

<template>
  <figure ref="card" class="map" :class="{ away: open }" @pointermove="small?.seek($event)" @pointerleave="hot = null">
    <figcaption><b><span data-share="title">{{ t(`axis.${axis}`) }}</span></b>
      <button type="button" class="grow" :aria-label="t('rank.maps.open', { axis: t(`axis.${axis}`) })" @click="show"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4H20V10M20 4L13.500 10.500M10 20H4V14M4 20L10.500 13.500" /></svg></button>
    </figcaption>
    <small><span data-share="meaning">{{ meaning(axis) }}</span></small>
    <TradePlot ref="small" :hot="open ? null : hot" :axis="axis" :wide="320" :high="206" @update:hot="hot = $event" />
    <p><span v-if="picked && !open"><em :style="{ '--c': picked.color }">{{ picked.name }}</em> {{ reading(data, picked, y) }} · {{ headline(data, picked, x) }}</span><b><span data-share="peak">{{ t('axis.peak') }}</span></b></p>

    <SheetDialog v-model:open="open" class="big-map" :from="() => card" :label="t('rank.maps.alt', { axis: t(`axis.${axis}`) })" @pointermove.stop @close="hot = null">
      <template #title><span data-share="title">{{ t(`axis.${axis}`) }}</span> <small data-late>× {{ t('axis.peak') }}</small></template>
      <p class="tell" data-late>
        <template v-if="picked"><a :href="link('fighter', picked.lang)" :style="{ '--c': picked.color }"><LogoMark :fighter="picked" :data-face="null" />{{ picked.name }}</a><span>{{ t(`axis.${axis}`) }} <b>{{ reading(data, picked, y) }}</b><template v-if="!unitOf(data, y)"> · {{ headline(data, picked, y) }}</template></span><span>{{ t('axis.peak') }} <b>{{ headline(data, picked, x) }}</b></span></template>
        <template v-else>{{ t('rank.maps.about') }}</template>
      </p>
      <p class="up"><b data-late>{{ t(`axis.${axis}`) }}</b> <span data-share="meaning">{{ meaning(axis) }}</span></p>
      <TradePlot v-model:hot="hot" big :axis="axis" v-bind="room" />
      <p class="right"><span data-late>{{ meaning('peak') }}</span> <b><span data-share="peak">{{ t('axis.peak') }}</span></b></p>
      <h3 data-late>{{ t('rank.maps.pareto') }}</h3>
      <p class="why" data-late>{{ t('rank.maps.edge') }}</p>
      <ul data-late><li v-for="f in edge" :key="f.id"><a :href="link('fighter', f.lang)" :class="{ hot: hot === f.id }" :style="{ '--c': f.color }" @pointerenter="hot = f.id" @pointerleave="hot = null" @focus="hot = f.id" @blur="hot = null"><LogoMark :fighter="f" :data-face="null" />{{ f.name }}</a></li></ul>
    </SheetDialog>
  </figure>
</template>

<style>
.maps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: .8rem;
}

.map {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: .8rem 1rem .7rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: linear-gradient(180deg, rgb(255 255 255/.035), transparent 40%), var(--card);
}

.map figcaption,
.map > p {
  display: flex;
  align-items: center;
  gap: .6rem;
  height: 1.5rem;
  margin: 0;
  white-space: nowrap;
  font: 600 .8rem/1.5rem var(--body);
  color: #cfc8de;
}

.map figcaption {
  margin-bottom: .5rem;
}

.map > p > span {
  overflow: hidden;
  text-overflow: ellipsis;
}

.map > p {
  margin-top: .35rem;
}

.map figcaption > b,
.map > p b,
.big-map :is(.up, .right) b {
  font: 800 .92rem/1.5rem var(--shout);
  text-transform: uppercase;
  color: var(--ink);
}

.map > p b {
  margin-left: auto;
  font-size: .8rem;
  color: var(--muted);
}

/* A caption may need two lines. The charts still stand side by side. */
.map > .plot {
  margin-top: auto;
}

.map > small {
  display: block;
  margin: -.45rem 0 .5rem;
  color: var(--muted);
  font: 600 .76rem/1.3 var(--body);
}

.big-map :is(.up, .right) {
  margin: 0 0 .3rem;
  color: var(--muted);
  font: 600 .84rem/1.4 var(--body);
}

.big-map .right {
  margin: .1rem 0 0;
  text-align: right;
}

.map figcaption > b::before,
.big-map .up b::before {
  content: "↑ ";
  color: var(--teal);
}

.map > p b span::after,
.big-map .right b span::after {
  content: " →";
  color: var(--teal);
}

.map em {
  font-style: normal;
  font-weight: 700;
  color: color-mix(in srgb, var(--c) 65%, #fff);
}

.map .grow {
  flex: none;
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  min-height: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  margin-left: auto;
  cursor: var(--press);
}

/* The button is the whole card. */
.map .grow::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.map .grow:focus-visible {
  outline: none;
}

.map .grow:focus-visible::after {
  border-radius: .6rem;
  outline: 3px solid var(--teal);
  outline-offset: 3px;
}

.map .grow svg {
  width: 1.1rem;
  height: 1.1rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (hover:hover) {
  .map:not(.away):hover {
    z-index: 1;
    border-color: color-mix(in srgb, var(--teal) 70%, #fff);
    box-shadow: 0 .9rem 1.6rem rgb(0 0 0/.45), 0 0 1.8rem color-mix(in srgb, var(--glow) 60%, transparent);
  }

  .map:not(.away):hover :is(.grow, figcaption > b) {
    color: var(--teal);
  }

  .map:not(.away):hover .plot .edge:not(.halo) {
    stroke-width: 2.6;
  }

  .map:not(.away):hover .plot .halo {
    stroke-width: 11;
    stroke-opacity: .34;
  }
}

/* It has become the window. Its place stays empty until it comes back. */
.map.away {
  opacity: 0;
}

/* Four brackets lock on to the card somebody aims at. */
.map::before {
  --b: linear-gradient(var(--teal), var(--teal));
  content: "";
  position: absolute;
  inset: .5rem;
  background:
    var(--b) 0 0/1.3rem 3px, var(--b) 0 0/3px 1.3rem,
    var(--b) 100% 0/1.3rem 3px, var(--b) 100% 0/3px 1.3rem,
    var(--b) 0 100%/1.3rem 3px, var(--b) 0 100%/3px 1.3rem,
    var(--b) 100% 100%/1.3rem 3px, var(--b) 100% 100%/3px 1.3rem;
  background-repeat: no-repeat;
  filter: drop-shadow(0 0 5px var(--glow));
  opacity: 0;
  pointer-events: none;
}

/* And light runs over it once. */
.map::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(105deg, transparent 42%, rgb(255 255 255/.13) 50%, transparent 58%) 130% 0/260% 100% no-repeat;
  pointer-events: none;
}

.map:focus-within:not(.away)::before {
  inset: -.45rem;
  opacity: 1;
}

@media (hover:hover) {
  .map:not(.away):hover::before {
    inset: -.45rem;
    opacity: 1;
  }
}

/* On a laptop the whole chart fits without scrolling. */
.popup.big-map {
  width: min(100vw - 1.4rem, 76rem, max(34rem, 124dvh));
}

/* As tall with words as with numbers, so nothing jumps. */
.big-map .tell {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  align-content: center;
  gap: .1rem 1.3rem;
  min-height: 2.6rem;
  margin: 0 0 .5rem;
  color: var(--muted);
  font-size: .92rem;
  line-height: 1.3;
}

.big-map .tell b {
  color: var(--ink);
  font: 800 1rem/1 var(--shout);
}

.big-map :is(.tell, li) a {
  display: flex;
  align-items: center;
  gap: .5rem;
  color: color-mix(in srgb, var(--c) 55%, #fff);
  font: 800 1rem/1 var(--shout);
  text-decoration: none;
}

.big-map .tell .logo {
  width: 1.7rem;
  height: 1.7rem;
}

.big-map h3 {
  display: flex;
  align-items: center;
  gap: .6rem;
  margin: .6rem 0 0;
  color: var(--ink);
  font: italic 900 1.15rem/1.2 var(--shout);
  text-transform: uppercase;
}

/* The same slash as in front of every heading on the page, and a line in the colour of the edge. */
.big-map h3::before {
  content: "";
  width: .3rem;
  height: 1.05rem;
  background: var(--teal);
  box-shadow: 0 0 .7rem var(--glow);
  transform: skewX(-14deg);
}

.big-map h3::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--teal) 60%, transparent), transparent);
}

.big-map .why {
  margin: .1rem 0 .5rem;
  color: var(--muted);
  font: 600 .84rem/1.35 var(--body);
}

.big-map ul {
  display: flex;
  flex-wrap: wrap;
  gap: .45rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.big-map li a {
  padding: .3rem .7rem .3rem .35rem;
  border: 1px solid color-mix(in srgb, var(--c) 45%, var(--border));
  border-radius: .5rem;
  background: color-mix(in srgb, var(--c) 14%, var(--card));
  font-size: .88rem;
}

.big-map li .logo {
  width: 1.5rem;
  height: 1.5rem;
}

.big-map li a:is(:hover, .hot) {
  border-color: color-mix(in srgb, var(--c) 60%, #fff);
}

@media (max-width:45rem) {
  .big-map .tell {
    min-height: 3.7rem;
    font-size: .84rem;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .map {
    transition: border-color .18s, box-shadow .22s, transform .26s cubic-bezier(.3, 1.7, .5, 1);
  }

  .map::before {
    transition: inset .26s cubic-bezier(.3, 1.7, .5, 1), opacity .12s;
  }

  .map .grow,
  .map .grow svg,
  .map figcaption > b,
  .map .plot .edge {
    transition: color .18s, transform .26s cubic-bezier(.3, 1.8, .5, 1), stroke-width .2s;
  }

  @media (hover:hover) {
    .map:not(.away):hover {
      transform: translateY(-.4rem) scale(1.02);
    }

    .map:not(.away):hover::after {
      background-position: -40% 0;
      transition: background-position .6s ease-out;
    }

    /* Not the button itself: a transform would pull its edges in from the card to the icon. */
    .map:not(.away):hover .grow svg {
      transform: scale(1.35);
    }

    .map:not(.away):hover figcaption > b {
      transform: translateX(.25rem);
    }
  }

  .map:not(.away):active {
    transform: translateY(0) scale(.98);
    transition-duration: .08s;
  }
}
</style>
