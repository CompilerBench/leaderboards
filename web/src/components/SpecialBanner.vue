<script setup lang="ts">
import type { Special } from '../lib/bout'
import type { Fighter } from '../lib/types'
import type { Ultimate } from '../motion/ultimate'
import { t } from '../lib/words'
import FighterSprite from './FighterSprite.vue'
import SpeedLines from './SpeedLines.vue'

/** With the 3D stage the camera shows the fighter, so the banner is only the name. */
defineProps<{ fighter: Fighter; move: Special | null; corner: number; deep: boolean; ultimate?: Ultimate | null }>()
</script>

<template>
  <div class="special" :class="[`p${corner + 1}`, { film: deep, last: ultimate }]" aria-hidden="true">
    <SpeedLines kind="focus" />
    <div class="blade">
      <span v-if="!deep" class="who"><FighterSprite :fighter="fighter" /></span>
      <p><em v-if="ultimate">{{ t('ultimate') }} <i>{{ t(`ultimate.${ultimate}`) }}</i></em><small>{{ move?.feature ?? t('special.none') }}</small><b>{{ move?.name ?? t('special.bare') }}</b></p>
    </div>
  </div>
</template>

<style>
.special {
  position: absolute;
  inset: 0;
  z-index: 7;
  display: grid;
  align-items: center;
  overflow: hidden;
  background: rgb(8 6 16/.62);
  --side: var(--one);
  --from: -100%;
  --time: 1.7s;
}

.special.p2 {
  --side: var(--two);
  --from: 100%;
}

/* In a game nobody wants to wait that long. */
.special.quick {
  --time: 1.05s;
}

.blade {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2.8rem;
  height: 11.5rem;
  padding-inline: 7%;
  clip-path: polygon(0 24%, 100% 0, 100% 76%, 0 100%);
  background: repeating-linear-gradient(97deg, transparent 0 1.6rem, rgb(255 255 255/.09) 1.6rem 1.75rem, transparent 1.75rem 3.1rem) 0 0/200% 100%, linear-gradient(90deg, color-mix(in srgb, var(--side) 82%, #000), color-mix(in srgb, var(--side) 45%, #0d0b15));
}

.p2 .blade {
  flex-direction: row-reverse;
  text-align: right;
  clip-path: polygon(0 0, 100% 24%, 100% 100%, 0 76%);
}

.special .who {
  flex: none;
  width: 15rem;
}

.special p {
  position: relative;
  z-index: 1;
  margin: 0;
  color: #fff;
  text-shadow: 0 .15rem .6rem rgb(0 0 0/.5);
}

.special small {
  display: block;
  font: 600 1rem/1.2 var(--body);
  text-transform: uppercase;
  letter-spacing: .12em;
}

.special b {
  font: italic 900 clamp(1.8rem, 6cqw, 4.2rem)/.95 var(--shout);
  text-transform: uppercase;
}

/* A film title over the close-up: low, thin and leaning into the hit. */
.film {
  align-items: end;
  padding-bottom: 2.6rem;
  background: none;
}

.film .blade {
  height: auto;
  padding: 1.1rem 7% 1.3rem;
  background: linear-gradient(90deg, rgb(8 6 16/.92), color-mix(in srgb, var(--side) 38%, rgb(8 6 16/.86)) 60%, transparent);
  clip-path: polygon(0 12%, 100% 0, 100% 88%, 0 100%);
}

.film.p2 .blade {
  background: linear-gradient(270deg, rgb(8 6 16/.92), color-mix(in srgb, var(--side) 38%, rgb(8 6 16/.86)) 60%, transparent);
  clip-path: polygon(0 0, 100% 12%, 100% 100%, 0 88%);
}

.film small {
  color: color-mix(in srgb, var(--side) 60%, #fff);
}

/* One in five: this one will not stay in the ring. */
.special em {
  display: block;
  margin-bottom: .35rem;
  color: #ffe2a0;
  font: italic 900 clamp(1rem, 2.6cqw, 1.9rem)/1 var(--shout);
  letter-spacing: .06em;
  text-transform: uppercase;
  text-shadow: 0 0 1.1rem #ff9a3c, 0 .1rem .3rem rgb(0 0 0/.6);
}

.special em i {
  color: #fff;
  letter-spacing: 0;
}

/* Everything points at the fighter. */
.special .focus {
  fill: color-mix(in srgb, var(--side) 18%, #fff);
}

@media (max-width:54rem) {
  .special .who {
    width: 7.5rem;
  }

  .blade {
    height: 8rem;
    gap: .7rem;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .special:not(.film) {
    animation: dim var(--time) both;
  }

  .blade {
    animation: slice var(--time) cubic-bezier(.2, .9, .3, 1) both, rush .5s linear infinite;
  }

  .film .blade {
    animation: slice var(--time) cubic-bezier(.2, .9, .3, 1) both;
  }

  .special .who {
    animation: loom var(--time) cubic-bezier(.15, .8, .3, 1) both;
  }

  .special p {
    animation: shout var(--time) cubic-bezier(.15, .9, .3, 1) .05s both;
  }

  @keyframes dim {
    0%, 100% { background: transparent; }
    20%, 82% { background: rgb(8 6 16/.62); }
  }

  @keyframes slice {
    0% { translate: var(--from) 0; }
    16%, 88% { translate: 0 0; }
    100% { translate: calc(var(--from)*-1) 0; }
  }

  @keyframes rush {
    to { background-position: 3.1rem 0, 0 0; }
  }

  @keyframes loom {
    0% { translate: calc(var(--from)*1.4) 0; scale: 1.7; }
    30% { translate: 0 0; scale: 1.05; }
    85% { translate: calc(var(--from)*-.06) 0; scale: 1; }
  }

  @keyframes shout {
    0%, 10% { translate: calc(var(--from)*1.2) 0; }
    24% { translate: 0 0; }
  }
}
</style>
