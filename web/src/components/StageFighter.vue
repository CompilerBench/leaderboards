<script setup lang="ts">
import { ref, watch } from 'vue'
import { calm } from '../lib/storage'
import type { Corner, Fighter } from '../lib/types'
import type { Clip, Pose } from '../motion/clip'
import { DEFEATS, ENTRANCES, VICTORIES } from '../motion/moves'
import PuppetSprite from './PuppetSprite.vue'

const props = withDefaults(defineProps<{
  fighter: Fighter
  corner: Corner
  /** What to do this round. A new object plays from the start. */
  clip?: Clip | null
  pose?: 'win' | 'ko' | null
  /** Which victory or defeat. */
  look?: string
  /** How to walk on, and a count that goes up each time this fighter should. */
  walk?: string
  entrance?: number
  /** How far away the opponent stands, in pixels. */
  reach?: () => number
  /** Hears every pose, so the 3D fighter can copy it. */
  body?: (p: Pose, distance: number) => void
  /** The 3D fighter is up, so nobody sees the drawing. */
  solid?: boolean
  /** Somebody plays this one. It is asked for a pose every frame. */
  drive?: ((dt: number) => Pose) | null
}>(), { drive: null, clip: null, pose: null, look: '', walk: 'drop', entrance: 0, reach: () => 300 })

const puppet = ref<InstanceType<typeof PuppetSprite>>()
watch(() => props.entrance, () => { if (!calm()) puppet.value?.act(ENTRANCES[props.walk] ?? ENTRANCES.drop!) }, { flush: 'post' })
watch(() => props.clip, (c) => { if (c) puppet.value?.act(c) })
watch(() => props.drive, (by) => puppet.value?.drive(by ?? null))
watch(() => props.pose, (pose) => {
  if (!pose) return puppet.value?.reset()
  const ending = pose === 'win' ? VICTORIES[props.look] ?? VICTORIES.flex! : DEFEATS[props.look] ?? DEFEATS.flat!
  puppet.value?.act(ending.start, ending.loop)
})
</script>

<template>
  <div class="fighter" :class="[`p${corner + 1}`, pose, pose && `as-${look}`]" :style="{ '--c': fighter.color }">
    <PuppetSprite ref="puppet" :fighter="fighter" :way="corner ? -1 : 1" :reach="reach" :body="body" :solid="solid">
      <i v-if="pose === 'ko' && look === 'flag'" class="flag" />
    </PuppetSprite>
    <span v-if="pose === 'ko' && look === 'dizzy'" class="stars"><i>★</i><i>★</i><i>★</i></span>
    <span v-if="pose === 'ko' && look === 'ghost'" class="soul"><PuppetSprite :fighter="fighter" /></span>
    <slot />
  </div>
</template>

<style>
.fighter {
  position: relative;
  grid-row: 3;
  justify-self: center;
  width: min(100%, 13.4rem);
  align-self: end;
  margin-bottom: 1.7rem;
  cursor: var(--press);
}

.fighter.p1 {
  grid-column: 1;
}

.fighter.p1,
.fighter.p1 .puppet {
  --side: var(--one);
}

.fighter.p2 {
  grid-column: 3;
}

.fighter.p2,
.fighter.p2 .puppet {
  --side: var(--two);
}

.fighter.ko .core {
  filter: saturate(.55) brightness(.8);
}

/* Only in the drawing. The 3D fighter holds a real one. */
.deep .flag {
  display: none;
}

/* Rises out of the raised fist, which is the front one. */
.flag {
  position: absolute;
  left: 88%;
  top: -42%;
  width: .3rem;
  height: 6rem;
  border-radius: 1rem;
  background: #cfc6b8;
}

.flag::after {
  content: "";
  position: absolute;
  left: 100%;
  width: 3.6rem;
  height: 2.4rem;
  background: #f4f1ec;
  clip-path: polygon(0 0, 100% 12%, 84% 50%, 100% 92%, 0 100%);
}

.p2 .flag {
  left: 8%;
}

.p2 .flag::after {
  left: auto;
  right: 100%;
  transform: scaleX(-1);
}

.stars {
  position: absolute;
  inset: -14% 10% auto;
  height: 3rem;
}

.stars i {
  position: absolute;
  left: calc(50% - .7rem);
  font: 900 1.5rem/1 var(--shout);
  color: #ffd98a;
}

.stars i:nth-child(1) {
  translate: -3rem 0;
}

.stars i:nth-child(3) {
  translate: 3rem 0;
}

.soul {
  position: absolute;
  inset: -34% 18% auto;
  opacity: .34;
  filter: grayscale(.8) brightness(1.7);
}

@media (hover:hover) {
  .fighter:hover .rig,
  .fighter:hover .core {
    filter: drop-shadow(0 0 .5rem var(--side));
  }
}

@media (max-width:54rem) {
  .fighter {
    width: 8.2rem;
    margin: 5.2rem 0 1.1rem;
  }

  .fighter.p2 {
    grid-column: 2;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .stars i {
    animation: circle 1.5s linear infinite;
  }

  .stars i:nth-child(2) {
    animation-delay: -.5s;
  }

  .stars i:nth-child(3) {
    animation-delay: -1s;
  }

  .soul {
    animation: ascend 4.4s ease-in-out .7s infinite both;
  }

  @keyframes circle {
    0%, 100% { translate: -4.4rem 0; scale: .8; }
    25% { translate: 0 .9rem; scale: 1.2; }
    50% { translate: 4.4rem 0; scale: .8; }
    75% { translate: 0 -.7rem; scale: .5; }
  }

  @keyframes ascend {
    0% { transform: translateY(9rem) scale(.5); opacity: 0; }
    30% { opacity: .4; }
    100% { transform: translate(1rem, -3rem) scale(1); opacity: 0; }
  }
}
</style>
