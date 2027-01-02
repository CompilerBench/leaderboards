<script setup lang="ts">
import { computed } from 'vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { average, field, headline, ratio, reach, times } from '../lib/arena'
import { t } from '../lib/words'
import BeltPlate from './BeltPlate.vue'
import LogoMark from './LogoMark.vue'
import SkinTag from './SkinTag.vue'

/** One title, on a poster: the belt in the light, whoever holds it, and how far that is from ordinary. */
const props = defineProps<{ axis: number; on?: boolean }>()
const { data, hotAxis } = useArena()
const axis = computed(() => data.axes[props.axis]!)
const top = computed(() => {
  const { holder, rows } = field(data, props.axis)
  const [one, two] = rows
  if (!one) return { holder: null, rivals: [], name: t('belt.nobody'), value: '', note: t('belt.nonumbers') }
  const value = headline(data, one, props.axis)
  if (!two) return { holder: null, rivals: [], name: one.name, value, note: t('belt.rival') }
  return holder
    ? { holder, rivals: [], name: holder.name, value, note: t('belt.lead', { times: ratio(times(one.loads![props.axis]!, average(rows, props.axis))) }) }
    : { holder: null, rivals: [one, two], name: t('belt.close'), value, note: t('belt.necks', { one: one.name, two: two.name }) }
})
/** The champion and the average, so the note has a picture. */
const bars = computed(() => {
  const { holder, rows } = field(data, props.axis)
  return holder && rows.length > 1 ? [holder.loads![props.axis]!, average(rows, props.axis)].map((v) => reach(data, v, props.axis)) : []
})
</script>

<template>
  <a
    class="belt-card" :class="{ on, vacant: !top.holder }" :href="link('rankings', on ? '' : axis.id)" :aria-current="on || undefined"
    :style="{ '--c': top.holder?.color ?? 'var(--muted)' }" @pointerenter="hotAxis = props.axis" @pointerleave="hotAxis = null"
  >
    <span class="lit" aria-hidden="true"><LogoMark v-if="top.holder" :fighter="top.holder" :data-face="null" /></span>
    <small>{{ t(`axis.${axis.id}.belt`) }}</small>
    <BeltPlate :holder="top.holder" :rivals="top.rivals" />
    <span class="slab">
      <b>{{ top.name }}</b>
      <SkinTag v-if="top.holder" :fighter="top.holder" />
      <em>{{ top.value }}</em>
    </span>
    <span v-if="bars.length" class="lead" aria-hidden="true"><i v-for="(fill, n) in bars" :key="n"><s :style="{ transform: `scaleX(${fill})` }" /></i></span>
    <span class="note">{{ top.note }}</span>
  </a>
</template>

<style>
.belts {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: .8rem;
}

/* The metal edge is the card itself. Everything else lies on ::before, cut a little smaller. */
.belt-card {
  --cut: 1.1rem;
  --edge: linear-gradient(150deg, color-mix(in srgb, var(--c) 45%, #fff), color-mix(in srgb, var(--c) 78%, #000) 24%, color-mix(in srgb, var(--c) 30%, #17131f) 52%, color-mix(in srgb, var(--c) 82%, #fff) 78%, color-mix(in srgb, var(--c) 60%, #000));
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: .7rem .75rem .6rem;
  color: var(--ink);
  text-align: center;
  text-decoration: none;
  filter: drop-shadow(0 .5rem .8rem rgb(0 0 0/.45));
}

.belt-card::before,
.belt-card::after,
.belt-card .lit {
  content: "";
  position: absolute;
  z-index: -1;
  clip-path: polygon(var(--cut) 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%, 0 var(--cut));
}

.belt-card::before {
  inset: 0;
  background: var(--edge);
}

/* Spotlights from above, and a floor for the belt to shine on. */
.belt-card .lit {
  --cut: 1.02rem;
  inset: 2px;
  overflow: hidden;
  background:
    radial-gradient(70% 34% at 50% 34%, color-mix(in srgb, var(--c) 62%, #fff) -30%, transparent 100%),
    repeating-conic-gradient(from -4deg at 50% -18%, color-mix(in srgb, var(--c) 26%, transparent) 0 5deg, transparent 8deg 15deg),
    linear-gradient(180deg, color-mix(in srgb, var(--c) 58%, #120e1c), color-mix(in srgb, var(--c) 22%, #120e1c) 56%, #100d18);
}

/* The champion's mark, as big as the poster. */
.belt-card .lit .logo {
  position: absolute;
  left: 50%;
  top: 40%;
  width: 118%;
  height: auto;
  aspect-ratio: 1;
  translate: -50% -50%;
  rotate: -12deg;
  opacity: .13;
  mix-blend-mode: luminosity;
}

/* A sheen that follows the pointer. */
.belt-card::after {
  inset: 2px;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(115deg, transparent 38%, rgb(255 255 255/.22) 47%, rgb(255 236 190/.32) 50%, rgb(255 255 255/.14) 54%, transparent 63%) calc(var(--mx, 50%) * -1 + 100%) 0/260% 100% no-repeat;
  opacity: 0;
}

.belt-card > small {
  max-width: 100%;
  color: color-mix(in srgb, var(--c) 22%, #fff);
  font: 800 .86rem/1.15 var(--shout);
  text-transform: uppercase;
  letter-spacing: .05em;
  text-shadow: 0 .1rem .3rem rgb(0 0 0/.6);
}

.belt-card .belt {
  width: calc(100% + 1.1rem);
  max-width: 17rem;
  margin: .3rem -.55rem 0;
  filter: drop-shadow(0 .7rem .5rem rgb(0 0 0/.55));
}

.belt-card .slab {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: .1rem;
  width: calc(100% + 1.5rem);
  container-type: inline-size;
  min-height: 4.5rem;
  margin-top: .3rem;
  padding: .4rem .6rem .35rem;
  background: linear-gradient(180deg, rgb(9 7 15/.82), rgb(9 7 15/.5));
  border-block: 1px solid color-mix(in srgb, var(--c) 55%, transparent);
}

.belt-card b {
  max-width: 100%;
  font: italic 900 min(1.55rem, 14cqi)/1 var(--shout);
  text-transform: uppercase;
  overflow-wrap: anywhere;
  color: color-mix(in srgb, var(--c) 52%, #fff);
  text-shadow: 0 .09em 0 color-mix(in srgb, var(--c) 60%, #000), 0 0 1.2rem color-mix(in srgb, var(--c) 70%, transparent);
}

.belt-card em {
  font: 900 min(1.25rem, 10.5cqi)/1.2 var(--shout);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.belt-card .lead {
  display: grid;
  gap: .3rem;
  width: 100%;
  margin-top: .6rem;
}

.lead i {
  height: .5rem;
  overflow: hidden;
  background: rgb(0 0 0/.35);
  transform: skewX(-20deg);
}

.lead s {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 60%, #000), color-mix(in srgb, var(--c) 80%, #fff));
  transform-origin: left;
}

.lead i + i {
  height: .3rem;
}

.lead i + i s {
  background: #a39bb5;
}

.belt-card .note {
  margin-top: .4rem;
  color: #cfc9dc;
  font-size: .8rem;
  line-height: 1.3;
  text-wrap: balance;
}

.belt-card.on {
  --edge: var(--teal);
  filter: drop-shadow(0 0 .9rem color-mix(in srgb, var(--teal) 75%, transparent));
}

@media (hover:hover) {
  .belt-card:hover {
    color: var(--ink);
    filter: drop-shadow(0 1rem 1.2rem rgb(0 0 0/.55)) drop-shadow(0 0 1rem color-mix(in srgb, var(--c) 60%, transparent));
  }

  .belt-card:hover::after {
    opacity: 1;
  }
}

@media (max-width:76rem) {
  .belts {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width:40rem) {
  .belts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .belt-card b {
    font-size: 1.2rem;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .belt-card {
    transition: transform .25s cubic-bezier(.3, 1.6, .5, 1), filter .25s;
  }

  .belt-card .belt,
  .belt-card .lit .logo {
    transition: transform .35s cubic-bezier(.3, 1.8, .5, 1), opacity .3s;
  }

  .belt-card::after {
    transition: opacity .25s;
  }

  .lead s {
    animation: fill .7s cubic-bezier(.2, .8, .2, 1) backwards;
  }

  @keyframes fill {
    from { transform: scaleX(0); }
  }

  @media (hover:hover) {
    .belt-card:hover {
      transform: translateY(-.4rem) scale(1.02);
    }

    .belt-card:hover .belt {
      transform: translateY(-.2rem) scale(1.1);
    }

    .belt-card:hover .lit .logo {
      opacity: .22;
      transform: scale(1.08);
    }
  }
}
</style>
