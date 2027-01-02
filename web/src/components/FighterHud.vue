<script setup lang="ts">
import { computed } from 'vue'
import { useArena } from '../composables/useArena'
import type { Corner } from '../lib/types'
import { kitOf, team } from '../lib/arena'
import { t } from '../lib/words'
import SkinPicker from './SkinPicker.vue'
import MoveIcon from './MoveIcon.vue'

const props = defineProps<{ corner: Corner }>()
const { data, picks, bout, play, recolor, dress } = useArena()
const playing = computed(() => play.status.value !== 'off')
const meter = computed(() => play.meter[props.corner])

const fighter = computed(() => picks[props.corner])
const kit = computed(() => kitOf(fighter.value))
const life = computed(() => (playing.value ? play.life : bout.life.value)[props.corner])
/** The bars slide out of their frame, which costs no layout. An empty one takes its glow along. */
const slid = computed(() => ({ translate: `${(life.value ? 100 - life.value : 110) * (props.corner ? -1 : 1)}% 0` }))
const lit = (id: string) => (playing.value ? meter.value >= 100 && play.next[props.corner]?.id === id : bout.round.value?.attacker === props.corner && bout.round.value.special?.id === id)
</script>

<template>
  <div :class="[`p${corner + 1}`, { playing }]">
    <div class="who">
      <h2 :key="fighter.lang" class="name">{{ fighter.name }}</h2>
      <input
        type="color" class="paint" :value="fighter.color" :aria-label="t('hud.color', { name: fighter.name })" :title="t('hud.recolor', { name: fighter.name })"
        @input="recolor(fighter, ($event.target as HTMLInputElement).value)"
      >
      <SkinPicker v-if="!playing" :skins="team(data, fighter)" :on="fighter.id" :label="t('page.skins')" @pick="dress(corner, $event)" />
      <b v-if="playing && play.me.value === corner" class="you">{{ t('play.you') }}</b>
      <span v-if="playing" class="pips" aria-hidden="true"><i v-for="i in 2" :key="i" :class="{ won: play.wins[corner] >= i }" /></span>
      <button v-else-if="fighter.color !== fighter.own" type="button" class="unpaint" @click="recolor(fighter, fighter.own)">{{ t('hud.reset') }}</button>
    </div>
    <p class="life" :class="{ low: life < 35 }" role="meter" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(life)" :aria-label="t('hud.life', { name: fighter.name })">
      <!-- The pale bar hangs back for a moment, so you can see how much that one cost. -->
      <i class="cost" :style="slid" /><i class="left" :style="slid" /><b>{{ Math.round(life) }}</b>
    </p>
    <p v-if="playing" class="meter" :class="{ full: meter >= 100 }" role="meter" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(meter)" :aria-label="t('play.meter', { name: fighter.name })"><i :style="{ transform: `scaleX(${meter / 100})` }" /></p>
    <ul :key="fighter.lang" class="kit">
      <li v-for="m in kit" :key="m.id" :class="{ now: lit(m.id) }" :title="`${m.name}: ${m.feature}`">
        <MoveIcon :path="m.icon" /><span>{{ m.name }}</span>
      </li>
    </ul>
  </div>
</template>

<style>
.hud {
  grid-column: 1/-1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.4rem;
}

.hud > div {
  background: rgb(13 11 21/.78);
  border-radius: .6rem;
  padding: .25rem .5rem .35rem;
  min-width: 0;
  display: grid;
  grid-template: "who kit" auto "life life" auto "meter meter" auto / auto minmax(0, 1fr);
  gap: .22rem .6rem;
  align-items: center;
}

.hud > .p2 {
  grid-template: "kit who" auto "life life" auto "meter meter" auto / minmax(0, 1fr) auto;
}

.hud .who { grid-area: who; }
.hud .kit { grid-area: kit; }
.hud .life { grid-area: life; }
.hud .meter { grid-area: meter; }

.hud h2 {
  margin: 0 0 .4rem;
  font: italic 900 1.5rem/1.1 var(--shout);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.meter {
  height: .5rem;
  width: 62%;
  margin: 0;
  overflow: hidden;
  border-radius: .15rem;
  background: rgb(255 255 255/.1);
  transform: skewX(-16deg);
}

.p2 .meter {
  margin-left: auto;
  transform: skewX(16deg);
}

.meter i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #4f8dff, #8fd0ff);
  transform-origin: left;
}

.p2 .meter i {
  transform-origin: right;
}

.meter.full i {
  background: linear-gradient(90deg, #ffc648, #fff3c4);
}

.meter.full {
  box-shadow: 0 0 .9rem #ffc648;
}

.you {
  padding: .1rem .45rem;
  border-radius: .25rem;
  background: var(--side);
  color: #14101f;
  font: 800 .74rem/1.3 var(--shout);
  text-transform: uppercase;
}

.pips {
  display: flex;
  gap: .3rem;
  margin-left: auto;
}

.p2 .pips {
  margin: 0 auto 0 0;
}

.pips i {
  width: .95rem;
  height: .95rem;
  rotate: 45deg;
  background: rgb(255 255 255/.12);
  box-shadow: inset 0 0 0 1px rgb(255 255 255/.3);
}

.pips .won {
  background: linear-gradient(135deg, #fff3c4, #ffc648);
  box-shadow: 0 0 .7rem #ffc648;
}

.hud .p1 h2 {
  color: var(--one);
}

.hud .p2 h2 {
  color: var(--two);
  text-align: right;
}






/* As many as fit between the name and the middle. The rest wrap out of sight. */
.kit {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 1rem .2rem;
  height: 1.55rem;
  overflow: hidden;
  margin: 0;
  padding: 0;
}

.p2 .kit {
  justify-content: flex-start;
}

.kit li {
  display: flex;
  align-items: center;
  gap: .3rem;
  height: 1.55rem;
  padding: 0 .22rem;
  border: 1px solid rgb(255 255 255/.14);
  border-radius: .3rem;
  background: rgb(255 255 255/.05);
  color: #d5cfe2;
  font-size: .74rem;
  line-height: 1.2;
  white-space: nowrap;
}

/* Only icons: the stage calls a move by name. When you play, the loaded one says its name here. */
.kit span {
  position: absolute;
  clip-path: inset(50%);
}

.playing .kit .now {
  order: -1;
}

.playing .kit .now span {
  position: static;
  clip-path: none;
}

.kit li.now {
  color: #fff;
  border-color: currentColor;
}

.p1 .kit li.now {
  background: color-mix(in srgb, var(--one) 45%, transparent);
  box-shadow: 0 0 .8rem var(--one);
}

.p2 .kit li.now {
  background: color-mix(in srgb, var(--two) 45%, transparent);
  box-shadow: 0 0 .8rem var(--two);
}

@media (max-width:54rem) {
  .hud {
    gap: .5rem;
  }

  .hud h2 {
    font-size: 1.15rem;
  }

  /* Thumbs are busy: only what a fight needs. */
  .hud .playing :is(.paint, .kit) {
    display: none;
  }

  .hud .playing .who {
    grid-column: 1/-1;
  }
}

.hud > div {
  border: 1px solid rgb(255 255 255/.1);
}




.who {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.who h2 {
  margin: 0!important;
  min-width: 0;
}

/* A narrow plate still has to hold a long name and its skins on one line. */
.hud > div {
  container-type: inline-size;
}

@container (max-width:22rem) {
  .who {
    gap: .35rem;
  }

  .who h2 {
    flex: none;
    font-size: 1.2rem;
  }

  .who .paint {
    width: 1.2rem;
    height: 1.2rem;
  }

  .hud .who .skins {
    gap: .2rem;
    margin: 0;
  }

  .who .skins button {
    padding: .1rem .35rem;
    font-size: .74rem;
  }
}

.p2 .who {
  flex-direction: row-reverse;
}

.paint {
  flex: none;
  width: 1.5rem;
  height: 1.5rem;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 2px solid rgb(255 255 255/.35);
  border-radius: 50%;
  overflow: hidden;
  cursor: var(--press);
  background: none;
}

.paint::-webkit-color-swatch-wrapper {
  padding: 0;
}

.paint::-webkit-color-swatch {
  border: 0;
  border-radius: 50%;
}

.paint::-moz-color-swatch {
  border: 0;
  border-radius: 50%;
}

.paint:hover,
.paint:focus-visible {
  border-color: #fff;
  box-shadow: 0 0 .8rem currentColor;
}

.unpaint {
  border: 0;
  background: none;
  color: #c9c3d8;
  font: 600 .76rem/1 var(--body);
  text-decoration: underline;
  padding: .3rem;
  cursor: var(--press);
  white-space: nowrap;
}

.unpaint:hover {
  color: #fff;
}

.life {
  position: relative;
  height: .85rem;
  margin: 0;
  overflow: hidden;
  border-radius: .2rem;
  background: rgb(255 255 255/.1);
  transform: skewX(-16deg);
}

.p2 .life {
  transform: skewX(16deg);
}

/* Both bars drain from the outside in. */
.life i {
  position: absolute;
  inset: 0;
}

.life .cost {
  background: #f0dfc0;
}

.life .left {
  background: linear-gradient(180deg, color-mix(in srgb, var(--side) 58%, #fff), var(--side) 42%, color-mix(in srgb, var(--side) 66%, #000));
  box-shadow: 0 0 .8rem color-mix(in srgb, var(--side) 60%, transparent);
}

.hud .p1 {
  --side: var(--one);
}

.hud .p2 {
  --side: var(--two);
}

.life b {
  position: absolute;
  inset: 0 .55rem;
  font: 800 .74rem/.85rem var(--shout);
  font-variant-numeric: tabular-nums;
  color: #fff;
  text-shadow: 0 0 .25rem #000, 0 0 .25rem #000;
  transform: skewX(16deg);
}

.p2 .life b {
  text-align: right;
  transform: skewX(-16deg);
}

@media (prefers-reduced-motion:no-preference) {
  .life .left {
    transition: translate .16s cubic-bezier(.2, .9, .3, 1), background .4s;
  }

  .life .cost {
    transition: translate .7s cubic-bezier(.5, 0, .2, 1) .45s;
  }

  .meter.full {
    animation: low .5s ease-in-out infinite alternate;
  }

  .life.low .left {
    animation: low .9s ease-in-out infinite alternate;
  }

  .hud .name {
    animation: flip-in .38s cubic-bezier(.2, 1.3, .4, 1);
  }

  .kit li {
    transition: background .25s, box-shadow .25s, color .25s, scale .25s cubic-bezier(.2, 1.6, .4, 1);
    animation: flip-in .34s cubic-bezier(.2, 1.3, .4, 1) backwards;
  }

  .kit li:nth-child(2) { animation-delay: .06s; }
  .kit li:nth-child(3) { animation-delay: .12s; }
  .kit li:nth-child(n+4) { animation-delay: .18s; }

  @keyframes low {
    to { filter: brightness(1.35) saturate(1.2); }
  }

  @keyframes flip-in {
    from { transform: perspective(20rem) rotateX(-80deg); opacity: 0; }
  }
}
.hud .skins {
  flex-wrap: nowrap;
  margin-left: .3rem;
}

.p2 .skins {
  margin: 0 .3rem 0 0;
}

@media (max-width:54rem) {
  .hud .who {
    position: relative;
    z-index: 1;
    flex-wrap: wrap;
    gap: .3rem .5rem;
  }

  .hud .who h2 {
    flex: 0 1 auto;
    max-width: calc(100% - 1.6rem);
    font-size: 1rem;
  }

  .hud .skins {
    order: 1;
    width: 100%;
    margin: 0;
  }

  .p2 .skins {
    justify-content: flex-end;
  }

  .hud .skins button {
    position: relative;
    min-height: 1.75rem;
    padding: .1rem .35rem;
  }

  /* What a thumb can hit is bigger than what it sees. */
  .hud .skins button::after,
  .unpaint::after {
    content: "";
    position: absolute;
    inset: -.5rem -.1rem;
  }

  .unpaint {
    position: relative;
  }

  .hud .who .paint {
    width: 2.5rem;
    height: 2.5rem;
    margin: -.65rem;
    border: .65rem solid transparent;
    border-radius: 0;
    box-shadow: none;
  }

  .paint::-webkit-color-swatch {
    border: 2px solid rgb(255 255 255/.35);
  }

  .paint::-moz-color-swatch {
    border: 2px solid rgb(255 255 255/.35);
  }
}
</style>
