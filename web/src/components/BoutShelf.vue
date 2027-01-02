<script setup lang="ts">
import { computed } from 'vue'
import { useArena } from '../composables/useArena'
import { STAGES } from '../lib/places'
import { called, place, shelf } from '../lib/arena'
import { duel } from '../lib/stills'
import type { Fighter } from '../lib/types'
import { t } from '../lib/words'
import { sample } from '../motion/clip'
import type { Pose } from '../motion/clip'
import { perform } from '../motion/moves'
import FighterSprite from './FighterSprite.vue'
import SceneArt from './SceneArt.vue'
import ShotFrame from './ShotFrame.vue'

defineEmits<{ watch: [a: Fighter, b: Fighter] }>()
const { data } = useArena()
/** Squaring up, and what happens when you point at them. */
const GUARD: Pose = { uf: -34, lf: 62, ub: -10, lb: 74, lean: 5, tf: -6, tb: 8 }
const punch = perform('hook')
const POSES: [Pose, Pose][] = [[GUARD, { ...GUARD, uf: -48, ub: 6 }], [{ ...sample(punch, punch.lands[0]!), x: 0.7 }, { x: -0.06, lean: -22, uf: -84, lf: 30, ub: 62, lb: -30, tf: -30, sf: 26, tb: 8, y: 0.8, rot: -8 }]]
const bouts = computed(() => shelf(data).map(([a, b]) => ({ a, b, mirror: a.lang === b.lang })))
</script>

<template>
  <ul class="shelf">
    <li v-for="({ a, b, mirror }, n) in bouts" :key="`${a.id}-${b.id}`">
      <button type="button" data-punch :data-a="a.id" :data-b="b.id" @click="$emit('watch', a, b)">
        <span class="thumb">
          <ShotFrame :id="`${a.id} ${b.id} ${a.color} ${b.color}`" :take="() => duel(n % STAGES.length, 420, 250, [a, b], POSES)">
            <SceneArt :stage="n % STAGES.length" /><FighterSprite :fighter="a" /><FighterSprite :fighter="b" />
          </ShotFrame>
          <i>VS</i>
          <em>{{ mirror ? a.name : `#${place(data, a)} vs #${place(data, b)}` }}</em>
        </span>
        <b>{{ called(a, b) }} vs {{ called(b, a) }}</b><small>{{ t(mirror ? 'bout.shelf.mirror' : 'bout.shelf') }}</small>
      </button>
    </li>
  </ul>
</template>

<style>
.thumb .man:last-of-type {
  --way: -1;
}

.thumb .man {
  --side: var(--c)!important;
}

.thumb .man:last-of-type .rig {
  transform: scaleX(-1);
  transform-origin: 100px 0;
}

.shelf {
  list-style: none;
  margin: 0;
  padding: 3px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(15rem, 1fr);
  gap: .7rem;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

.shelf button {
  width: 100%;
  padding: 0 0 .6rem;
  border: 0;
  background: var(--card);
  color: var(--ink);
  text-align: left;
  font: inherit;
  cursor: var(--press);
  display: grid;
  gap: .1rem;
}

.shelf button > b,
.shelf button > small {
  padding: 0 .7rem;
}

.shelf button > small {
  color: var(--muted);
}

.shelf button > b {
  margin-top: .5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.thumb {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 42/25;
  overflow: hidden;
  isolation: isolate;
}

.thumb .scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.thumb .shot {
  display: flex;
  align-items: flex-end;
  justify-content: space-evenly;
}

.thumb .man {
  width: 34%;
  margin-bottom: 4%;
}

.thumb i {
  position: relative;
  font: italic 900 1.9rem/1 var(--shout);
  color: #fff;
  -webkit-text-stroke: .22rem #14101f;
  paint-order: stroke fill;
}

.thumb em {
  position: absolute;
  left: .4rem;
  top: .4rem;
  background: var(--teal);
  color: #221f29;
  font: 800 .72rem/1 var(--shout);
  text-transform: uppercase;
  padding: .25rem .35rem;
}


.shelf button:hover {
  outline: 2px solid var(--teal);
}

.shelf button {
  border-radius: .7rem;
}

.thumb {
  border-radius: .7rem .7rem 0 0;
}

.thumb em {
  border-radius: .25rem;
}

.shelf button {
  border: 1px solid var(--border);
  background: radial-gradient(15rem circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--teal) var(--shine, 0%), transparent), transparent 72%), linear-gradient(180deg, color-mix(in srgb, var(--card) 93%, #fff), var(--card) 5rem);
}

.shelf button {
  position: relative;
  outline: 0!important;
}

@media (hover:hover) {
  .shelf button:hover {
    --shine: 20%;
    border-color: var(--teal);
    box-shadow: 0 1rem 2rem rgb(0 0 0/.5), 0 0 1.6rem color-mix(in srgb, var(--glow) 55%, transparent);
  }

  .shelf button::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(9rem circle at var(--mx, 50%) var(--my, 0%), rgb(255 255 255/.34), transparent 70%), linear-gradient(115deg, transparent 32%, rgb(255 120 220/.2) 42%, rgb(120 220 255/.24) 50%, rgb(170 255 170/.16) 58%, transparent 68%) var(--mx, 50%) 0/220% 100%;
  }

  .shelf button:hover::after {
    opacity: 1;
  }
}

@media (prefers-reduced-motion:no-preference) {
  @media (hover:hover) {
    .shelf button {
      transition: transform .14s ease-out, box-shadow .2s, border-color .2s;
    }

    .shelf button:hover {
      transform: perspective(46rem) rotateX(calc(var(--ty, 0)*-13deg)) rotateY(calc(var(--tx, 0)*15deg)) translateY(-.25rem);
    }

    .shelf button::after {
      transition: opacity .2s;
    }

    /* Point at them and the first punch lands. */
    .shelf button:hover .two canvas {
      transform: scale(1.08);
    }

    .shelf button:hover .two canvas + canvas {
      opacity: 1;
    }

    .shelf button:hover .thumb i {
      scale: 0;
    }

    .thumb i {
      transition: scale .16s ease-in;
    }
  }
}

@supports (color:oklch(from red l c h)) {
  .thumb .man {
    --side: oklch(from var(--c) clamp(.64, l, .9) c h)!important;
  }
}
</style>
