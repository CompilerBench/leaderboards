<script setup lang="ts">
import { computed } from 'vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { beltsOf, find, headline, howOf, margin, reach, slug, standing } from '../lib/arena'
import type { Fighter, Rank } from '../lib/types'
import { decimal, t } from '../lib/words'
import LogoMark from './LogoMark.vue'
import SkinTag from './SkinTag.vue'

/** One line of a ladder: by overall score, or by one round when `axis` is set. Without a `rank` it says where they stand overall. With `made` it says what the compiler is written in. */
const props = defineProps<{ fighter: Fighter; rank: Rank | null; place: string; axis: number | null; best: Fighter | null; made?: boolean }>()
const { data } = useArena()
const belts = computed(() => beltsOf(data, props.fighter))
const bar = computed(() => (props.axis === null ? (props.fighter.skin.score ?? 0) / 100 : reach(data, props.fighter.loads![props.axis], props.axis)))
const gap = computed(() => (props.axis === null || !props.best || props.best === props.fighter ? t('rank.best') : t('rank.behind', { times: margin(props.fighter, props.best, props.axis) })))
</script>

<template>
  <li class="rung" :class="{ first: place === '1' }" :style="{ '--c': fighter.color }">
    <a :href="link('fighter', slug(data, fighter))">
      <i class="place">{{ place }}</i>
      <LogoMark :fighter="fighter" />
      <span class="id"><b>{{ fighter.name }}</b><small><SkinTag :fighter="fighter" /> {{ made && fighter.skin.made ? t('cat.made', { name: find(data, fighter.skin.made)!.name }) : howOf(fighter) }}</small></span>
      <span class="worn"><em v-for="{ axis: a, i } in belts" :key="i" :class="{ hot: i === axis }" :title="t('belt.holds', { belt: t(`axis.${a.id}.belt`) })">{{ t(`axis.${a.id}.belt`) }}</em></span>
      <span class="record"><b>{{ rank ? `${rank.wins}-${rank.losses}-${rank.draws}` : standing(data, fighter) }}</b><small>{{ t(rank ? 'rank.record' : 'rank.overall') }}</small></span>
      <span class="meter"><s :style="{ transform: `scaleX(${bar})` }" /></span>
      <span class="total"><b :class="{ long: axis !== null && headline(data, fighter, axis).length > 10 }">{{ axis === null ? decimal(fighter.skin.score ?? 0, 1) : headline(data, fighter, axis) }}</b><small>{{ axis === null ? t('rank.score') : gap }}</small></span>
    </a>
  </li>
</template>

<style>
.rungs {
  position: relative;
  list-style: none;
  display: grid;
  align-content: start;
  gap: .4rem;
  max-height: max(20rem, 66dvh);

  /* Room for the glow of a row, and for the step it takes to the side. */
  margin: 0 -1.2rem;
  padding: .4rem 1.2rem 2.4rem;
  overflow: hidden auto;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--teal) 60%, transparent) transparent;
  mask: linear-gradient(#000 calc(100% - 2.6rem), transparent);
}

.rung a {
  display: grid;
  grid-template-columns: 2.6rem 2.6rem minmax(9rem, 1.1fr) minmax(0, 1.4fr) 5rem minmax(6rem, 1.6fr) 6.6rem;
  align-items: center;
  gap: .9rem;
  padding: .5rem 1.1rem .5rem .6rem;
  border: 1px solid var(--border);
  border-left: .28rem solid var(--c);
  border-radius: .6rem;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 22%, var(--card)), var(--card) 42%);
  color: var(--ink);
  text-decoration: none;
}

.rung .place {
  font: italic 900 1.7rem/1 var(--shout);
  text-align: center;
  color: var(--muted);
}

.rung.first .place {
  color: #ffd977;
}

.rung .logo {
  width: 2.6rem;
  height: 2.6rem;
}

.rung small {
  display: block;
  color: var(--muted);
  font-size: .76rem;
  line-height: 1.3;
}

.rung .id b {
  font: 800 1.2rem/1.15 var(--shout);
}

.worn {
  display: flex;
  flex-wrap: wrap;
  gap: .3rem;
}

.worn em {
  padding: .22rem .5rem;
  border-radius: .3rem;
  background: linear-gradient(180deg, #ffe39a, #c9912f);
  color: #2b1c05;
  font: 800 .72rem/1 var(--shout);
  text-transform: uppercase;
  white-space: nowrap;
}

.worn .hot {
  box-shadow: 0 0 1rem #ffcf62;
}

.rung .record,
.rung .total {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.rung .record b {
  font: 700 1rem/1.2 var(--shout);
}

.rung .total b {
  font: 900 1.35rem/1.1 var(--shout);
}

.meter {
  display: block;
  height: .6rem;
  border-radius: .3rem;
  background: rgb(0 0 0/.4);
  overflow: hidden;
}

.meter s {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 70%, #000), color-mix(in srgb, var(--c) 82%, #fff));
  transform-origin: left;
}

@media (hover:hover) {
  .rung a:hover {
    color: var(--ink);
    border-color: color-mix(in srgb, var(--c) 75%, #fff);
    box-shadow: 0 0 1.4rem color-mix(in srgb, var(--c) 40%, transparent);
  }
}

@media (max-width:64rem) {
  .rung a {
    grid-template-columns: 2rem 2.4rem minmax(0, 1fr) auto;
    gap: .3rem .7rem;
    padding: .55rem .8rem .55rem .4rem;
  }

  .rung .record {
    display: none;
  }

  .rung .worn {
    grid-column: 3/-1;
    grid-row: 2;
  }

  .rung .worn:empty {
    display: none;
  }

  .rung .total {
    grid-column: 4;
    grid-row: 1;
  }

  .rung .meter {
    grid-column: 3/-1;
    height: .4rem;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .rung a {
    transition: transform .2s cubic-bezier(.3, 1.6, .5, 1), box-shadow .2s, border-color .2s;
  }

  .rung .meter s {
    transition: transform .6s cubic-bezier(.2, .8, .2, 1);
  }

  .rung .logo {
    transition: transform .25s cubic-bezier(.3, 1.8, .5, 1);
  }

  @media (hover:hover) {
    .rung a:hover {
      transform: translateX(.5rem);
    }

    .rung a:hover .logo {
      transform: rotate(-8deg) scale(1.14);
    }
  }

  /* Changing the order makes everybody climb or drop to their new place. */
  .rungs-move {
    transition: transform .6s cubic-bezier(.4, 0, .1, 1.1);
  }
}

/* Startup shows two numbers, and they stay on one line. */
.rung .total .long {
  font-size: .7rem;
  white-space: nowrap;
}
</style>
