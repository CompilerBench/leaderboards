<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { called } from '../lib/arena'
import { copy } from '../lib/storage'
import { t } from '../lib/words'
import PlayPad from './PlayPad.vue'

/** Random draws the fighters here. The stage belongs to the whole page, so the page draws that. */
const emit = defineEmits<{ random: [] }>()
const { picks, picking, select, cancel, bout, play, shuffle, remember, invite, announce } = useArena()
const label = computed(() => t(({ idle: 'controls.fight', running: 'controls.skip', done: 'controls.rematch' } as const)[bout.status.value]))
const playing = computed(() => play.status.value !== 'off')
/** Whoever just watched their language lose gets an offer. */
const grudge = computed(() => {
  const winner = bout.outcome.value?.winner ?? null
  if (winner === null) return null
  const loser = winner ? 0 : 1
  return { winner: called(picks[winner], picks[loser]), loser: called(picks[loser], picks[winner]) }
})

async function share() {
  remember()
  if (await copy(invite())) announce(t('share.done'), t('share.done.text', { one: called(picks[0], picks[1]), two: called(picks[1], picks[0]) }))
  else announce(t('share.failed'), t('share.failed.text'))
}

/** Shortcuts only work while the pointer or focus is on the game, and never while typing. */
function press(e: KeyboardEvent) {
  const key = e.key.toLowerCase()
  if (!/^[frmps]$/.test(key) || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
  if (e.target instanceof Element && e.target.closest('input[type=search],select,dialog')) return
  const game = document.querySelector('.game')
  if (!game?.matches(':hover') && !game?.contains(document.activeElement)) return
  const button = document.querySelector<HTMLElement>(`:is(.controls, .bar) [data-key=${key.toUpperCase()}]`) // Sound sits in the top bar.
  if (!button) return
  button.classList.add('down')
  window.setTimeout(() => button.classList.remove('down'), 140)
  button.click()
}
onMounted(() => document.addEventListener('keydown', press))
onBeforeUnmount(() => document.removeEventListener('keydown', press))
</script>

<template>
  <div v-if="playing" class="controls playing"><PlayPad /></div>
  <div v-else class="controls">
    <button type="button" class="fight" :data-punch="bout.status.value === 'running' ? undefined : ''" data-key="F" aria-keyshortcuts="F" :disabled="!!picking" @click="bout.fight"><span :key="label">{{ label }}</span></button>
    <button type="button" class="play" data-punch :class="{ grudge }" data-key="P" aria-keyshortcuts="P" :disabled="!!picking" @click="play.start()">
      <span v-if="grudge" key="grudge"><small>{{ t('play.pity', grudge) }}</small>{{ t('play.revenge', grudge) }}</span>
      <span v-else key="plain">{{ t('play.start') }}</span>
    </button>
    <button type="button" class="pick" data-key="S" aria-keyshortcuts="S" :aria-expanded="!!picking" aria-controls="select" @click="picking ? cancel() : select()">{{ t('select.open') }}</button>
    <button type="button" class="random" data-key="R" aria-keyshortcuts="R" @click="shuffle(), emit('random')">{{ t('controls.random') }}</button>
    <button type="button" class="share" @click="share">{{ t('controls.share') }}</button>
    <slot />
    <!-- Only inside a post: the whole site. -->
    <a class="whole" :href="link('arena')" target="_blank" rel="noopener">Compiler<b>Bench</b></a>
  </div>
</template>

<style>
.controls {
  grid-column: 1/-1;
  display: flex;
  flex-wrap: wrap;
  gap: .6rem;
  align-items: center;
  padding: .7rem .9rem .85rem;
  border-top: 3px solid var(--border);
}

.controls[hidden] {
  display: none;
}

.play span {
  display: inline-grid;
  line-height: 1.15;
  vertical-align: middle;
  text-align: left;
}

.play small {
  font: 600 .72rem/1.2 var(--body);
  text-transform: none;
  letter-spacing: 0;
  opacity: .85;
}

.play.grudge {
  --plate: #a8650f;
}

/* One row on a laptop, also with the longer line about losing, and in languages with longer words. */
@media (min-width:76.01rem) and (max-width:112rem) {
  .controls {
    gap: .3rem;
    padding-inline: .6rem;
  }

  .controls > [data-key]::after {
    display: none;
  }

  .controls > button {
    padding-inline: .7rem;
    font-size: .8rem;
  }

  .controls .fight {
    min-width: 6.4rem;
    padding-inline: .8rem;
    font-size: 1rem;
  }

  .controls:has(.grudge) > button,
  :root:not([lang=en]) .controls > button {
    padding-inline: .55rem;
    font-size: .74rem;
  }

  .controls:has(.grudge) .fight {
    min-width: 0;
  }

  .controls .stages {
    gap: .2rem;
  }

  .controls .stages button {
    width: 3.05rem;
  }

  .controls .stages span {
    font-size: .5rem;
  }
}

@media (min-width:76.01rem) and (max-width:80rem) {
  :root .controls > button {
    padding-inline: .5rem;
    font-size: .74rem;
  }

  .controls .fight {
    min-width: 0;
  }
}

@media (max-width:76rem) {
  .controls {
    grid-row: 2;
  }
}

@media (max-width:54rem) {
  .controls {
    grid-row: 3!important;
  }
}

.controls {
  border-top: 1px solid var(--border);
  background: linear-gradient(180deg, color-mix(in srgb, var(--glow) 9%, var(--card)), var(--card));
}

@media (prefers-reduced-motion:no-preference) {
  .fight span {
    display: inline-block;
    animation: turn .3s cubic-bezier(.2, 1.5, .4, 1);
  }

  .play.grudge {
    animation: beg 1.6s ease-in-out 1.2s 3;
  }

  @keyframes beg {
    50% { --halo: 1.6rem; scale: 1.04; }
  }

  @keyframes turn {
    from { transform: perspective(12rem) rotateX(90deg); }
  }
}
</style>
