<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useArena } from '../composables/useArena'
import { useCamera } from '../composables/useCamera'
import { useRing } from '../composables/useRing'
import { useSpeech } from '../composables/useSpeech'
import { useUltimate } from '../composables/useUltimate'
import { other } from '../lib/arena'
import type { Corner } from '../lib/types'
import PlayCard from './PlayCard.vue'
import FighterHud from './FighterHud.vue'
import RadarChart from './RadarChart.vue'
import { t } from '../lib/words'
import SceneArt from './SceneArt.vue'
import SelectPanel from './SelectPanel.vue'
import SkillTag from './SkillTag.vue'
import SpecialBanner from './SpecialBanner.vue'
import SpeechBubble from './SpeechBubble.vue'
import StageFighter from './StageFighter.vue'
import StageLoader from './StageLoader.vue'

const props = defineProps<{ stage: number }>()
const arena = useArena()
const { picks, corner, picking, select, entrances, walks, enter, bout, play } = arena
const CORNERS: Corner[] = [0, 1]
const cam = ref<HTMLElement>()
const root = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const solid = ref<HTMLCanvasElement>()
const speech = useSpeech(arena)
const { lines, poke } = speech
const ring = useRing(arena, speech, () => props.stage, cam, solid)
const { deep, behind } = ring
const { reach } = useCamera(arena, cam, canvas, ring)
useUltimate(arena, root)
const bodies = CORNERS.map(ring.pose)
const special = computed(() => {
  const c = play.cut.value
  if (c) return { fighter: picks[c.corner], corner: c.corner, move: c.move, deep: deep.value }
  const r = bout.cut.value
  if (!r || r.attacker === null) return null
  return { fighter: picks[r.attacker], corner: r.attacker, move: r.special, deep: deep.value, ultimate: bout.finale.value?.name ?? null }
})
const playing = computed(() => play.status.value !== 'off')
const drives = CORNERS.map(play.pose)
const swing = (n: Corner) => (bout.round.value?.attacker === n && !bout.cut.value ? bout.round.value : null)
/** The damage number floats off the one who got hit, once it has landed. */
const ouch = (n: Corner) => (bout.landed.value === bout.played.value ? swing(other(n))?.margin : '')

onMounted(() => CORNERS.forEach(enter))
</script>

<template>
  <div ref="root" class="stage" :class="{ dark: special, busy: bout.status.value === 'running', deep, playing, behind, picking }">
    <div ref="cam" class="cam">
      <Transition name="curtain"><SceneArt :key="stage" :stage="stage" /></Transition>
      <canvas ref="solid" class="solid" aria-hidden="true" />
      <StageLoader />
      <div class="hud"><FighterHud v-for="n in CORNERS" :key="n" :corner="n" /></div>
      <p v-if="playing" class="count" :class="{ gone: play.status.value === 'done' }"><b :aria-label="t('play.clock')" :class="{ late: play.clock.value <= 10 }">{{ play.clock.value }}</b><small>{{ t(`play.level.${play.level.value}` as 'play.level.0') }}</small></p>
      <p v-else class="call" role="status"><b :key="bout.call.value.head">{{ bout.call.value.head }}</b> <small :key="bout.call.value.line">{{ bout.call.value.line }}</small></p>
      <!-- Clicking a fighter swaps that one. The button below does the same for keyboards. -->
      <StageFighter
        v-for="n in CORNERS" :key="n" :corner="n" :fighter="picks[n]" :entrance="entrances[n]" :walk="walks[n]" :reach="reach" :body="bodies[n]" :solid="deep"
        :clip="bout.scene.value?.clips[n]" :pose="bout.pose(n)" :drive="playing ? drives[n] : null" :look="bout.pose(n) ? bout.styles[bout.pose(n)!] : ''"
        @click="playing || select(n, false)" @pointerenter="picking || (corner = n); poke(n)"
      >
        <b v-if="play.status.value === 'ready' && play.me.value === n" class="here">{{ t('play.you') }}</b>
        <!-- A new key per round restarts it when the same fighter swings twice. -->
        <strong v-if="ouch(n)" :key="`m${bout.played.value}`" class="pop" :class="{ small: !swing(other(n))?.big }">{{ ouch(n) }}</strong>
      </StageFighter>
      <SpeechBubble v-for="n in CORNERS" :key="`s${n}`" :corner="n" :line="lines[n]" />
      <RadarChart v-if="!playing" :fighters="picks" :now="bout.axis.value" @paint="ring.chart" />
      <Transition name="select"><SelectPanel v-if="picking" /></Transition>
      <canvas ref="canvas" class="sparks" aria-hidden="true" />
    </div>
    <template v-for="n in CORNERS" :key="`t${n}`"><SkillTag v-if="swing(n)?.special" :key="bout.played.value" :corner="n" :special="swing(n)!.special!" :big="!swing(n)!.scored || swing(n)!.big" /></template>
    <template v-for="n in CORNERS" :key="`g${n}`"><SkillTag v-if="play.tags[n]" :key="play.tags[n]!.n" :corner="n" :special="play.tags[n]!.move" big /></template>
    <SpecialBanner v-if="special" :key="play.cut.value?.n ?? bout.played.value" :class="{ quick: playing }" v-bind="special" />
    <PlayCard v-if="play.status.value === 'done'" />
    <b v-if="play.word.value" :key="play.word.value" class="splash" role="status">{{ play.word.value }}</b>
    <b v-if="bout.splash.value" :key="bout.splash.value" class="splash" aria-hidden="true">{{ bout.splash.value }}</b>
  </div>
</template>

<style>
.stage {
  position: relative;
  container-type: inline-size;
  height: 33rem;
  overflow: hidden;
  isolation: isolate;
}

.cam {
  position: relative;
  display: grid;
  grid-template: auto auto 1fr/minmax(0, 1.15fr) minmax(0, 1.9fr) minmax(0, 1.15fr);
  height: 100%;
  padding: .8rem 1rem 0;
  isolation: isolate;
}

.cam > .scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  scale: 1.06;
}

/* An ultimate, over the whole window. It lets every click through. */
.storm {
  position: fixed;
  inset: 0;
  z-index: 50;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
}

.storm.still {
  animation: still 1.1s ease-in-out both;
}

@keyframes still {
  0%, 100% { opacity: 0; }
  30%, 70% { opacity: .85; }
}

/* The 3D stage. Until it is ready, or if it never is, the drawn one shows. */
.solid {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  opacity: 0;
}

.deep .solid {
  opacity: 1;
}

.deep .bubble {
  display: none;
}

.deep .puppet .man,
.deep .puppet::after,
.deep .cam > .scene {
  visibility: hidden;
}

.sparks {
  position: absolute;
  inset: 0;
  z-index: 5;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.call {
  grid-area: 2/1/auto/-1;
  justify-self: center;
  margin: .5rem 0 0;
  padding: .4rem .9rem .45rem;
  background: rgb(13 11 21/.78);
  border-radius: .6rem;
  color: #e4e0ea;
  text-align: center;
  line-height: 1.3;
  min-width: 16rem;
  max-width: 100%;
}

.call b {
  display: block;
  font: italic 900 1.7rem/1.1 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
  text-shadow: 0 0 1rem color-mix(in srgb, var(--teal) 60%, transparent);
}

.call small {
  color: #c5c0cf;
  font-size: .8rem;
}

.pop {
  position: absolute;
  z-index: 4;
  left: 50%;
  font: italic 900 1.5rem/1 var(--shout);
  white-space: nowrap;
}

.pop {
  top: 14%;
  translate: -50% 0;
  font-size: clamp(2.2rem, 7cqw, 4.2rem);
  color: #fff3c4;
  -webkit-text-stroke: .28rem #2a0f12;
  paint-order: stroke fill;
  text-shadow: 0 0 1.4rem #ff7a3c, 0 .2rem 0 #2a0f12;
}

.count {
  grid-area: 2/1/auto/-1;
  justify-self: center;
  margin: .3rem 0 0;
  text-align: center;
  text-shadow: 0 .1rem .5rem #000;
  color: #e4e0ea;
}

.count.gone {
  visibility: hidden;
}

.count b {
  display: block;
  font: italic 900 3.2rem/1 var(--shout);
  font-variant-numeric: tabular-nums;
  color: #fff;
  -webkit-text-stroke: .25rem #14101f;
  paint-order: stroke fill;
}

.count .late {
  color: #ff8a70;
}

.here {
  position: absolute;
  left: 50%;
  top: -26%;
  translate: -50% 0;
  padding: .2rem .7rem .9rem;
  background: var(--side);
  color: #14101f;
  font: 900 1.1rem/1.1 var(--shout);
  text-transform: uppercase;
  clip-path: polygon(0 0, 100% 0, 100% 68%, 62% 68%, 50% 100%, 38% 68%, 0 68%);
}

/* Between the fighters. On a phone, under them. */
.stage .radar {
  grid-area: 3/2;
}

/* The chart steps back while people fight in front of it. */
.busy .radar {
  scale: .66;
  translate: 0 -14%;
  opacity: .85;
}

/* In 3D it goes up behind them instead. This one stays where it was, unseen, for the pointer and for screen readers. */
.behind .radar {
  scale: none;
  translate: none;
  opacity: 0;
}

.splash {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: grid;
  place-content: center;
  text-align: center;
  font: italic 900 clamp(4rem, 17cqw, 11rem)/.9 var(--shout);
  text-transform: uppercase;
  color: #f6f0ff;
  -webkit-text-stroke: .35rem #14101f;
  paint-order: stroke fill;
  text-shadow: 0 0 2.4rem var(--glow), 0 .5rem 0 #14101f;
  pointer-events: none;
}

/* The big moment belongs to one fighter. The rest of the page steps aside. */
.deep.dark .hud,
.deep.dark .call,
.deep.dark .count,
.deep.dark .radar {
  opacity: 0;
}

.pop.small {
  scale: .62;
}

@media (max-width:54rem) {
  .stage {
    grid-row: 2;
    height: auto;
    /* Not even scrollIntoView may push the picture out of its frame. */
    overflow: clip;
  }

  .playing .fighter {
    width: 6rem;
  }

  .cam {
    height: auto;
    grid-template: auto auto auto auto/1fr 1fr;
    padding: .6rem .6rem 0;
  }

  .call {
    min-width: 0;
  }

  .stage .radar {
    grid-area: 4/1/5/-1;
    max-height: 15rem;
  }

  .busy .radar,
  .behind .radar {
    scale: none;
    translate: none;
    opacity: 1;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .cam > .scene {
    transform: translateX(calc(var(--px, 0)*-1.4rem));
    transition: transform .25s ease-out, filter .4s;
  }

  /* The room goes quiet while people fight, so the light comes from them. */
  /* A new stage rolls in over the old one. */
  .curtain-enter-active {
    animation: unveil .6s cubic-bezier(.6, 0, .2, 1);
    z-index: 0;
  }

  .curtain-leave-active {
    animation: hold .6s;
  }

  @keyframes unveil {
    from { clip-path: polygon(0 0, 0 0, -20% 100%, 0 100%); }
    to { clip-path: polygon(0 0, 122% 0, 100% 100%, 0 100%); }
  }

  @keyframes hold {
    from { visibility: visible; }
  }

  .solid {
    transition: opacity .5s;
  }

  .stage .radar {
    transition: scale .5s cubic-bezier(.3, 1.3, .5, 1), translate .5s cubic-bezier(.3, 1.3, .5, 1), opacity .4s;
  }

  .busy .scene {
    filter: brightness(.72) saturate(1.1);
  }

  .dark .scene {
    filter: brightness(.45);
  }

  .stage .feature {
    transition: opacity .3s;
  }

  .pop {
    animation: ouch 1.5s cubic-bezier(.2, 1.1, .4, 1) both;
  }

  @keyframes ouch {
    from { scale: 2.6; opacity: 0; }
    14% { scale: 1; opacity: 1; }
    70% { transform: translateY(-.7rem); opacity: 1; }
    to { transform: translateY(-2.6rem); opacity: 0; }
  }

  .here {
    animation: hop .5s ease-in-out infinite alternate;
  }

  @keyframes hop {
    to { transform: translateY(-.6rem); }
  }

  .call b {
    animation: slam .32s cubic-bezier(.2, 1.4, .4, 1);
  }

  .call small {
    display: inline-block;
    animation: roll-in .34s cubic-bezier(.2, 1.2, .4, 1) .06s backwards;
  }

  .splash {
    animation: stamp .55s cubic-bezier(.2, 1.4, .4, 1) both;
  }

  @keyframes slam {
    from { scale: 1.9; opacity: 0; }
  }

  @keyframes stamp {
    0% { scale: 3.2; rotate: -7deg; opacity: 0; }
    60% { scale: .94; rotate: 1deg; opacity: 1; }
  }
}
</style>
