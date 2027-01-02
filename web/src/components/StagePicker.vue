<script setup lang="ts">
import { STAGES } from '../lib/places'
import { t } from '../lib/words'
import PlaceShot from './PlaceShot.vue'

defineProps<{ stage: number }>()
defineEmits<{ pick: [stage: number] }>()
</script>

<template>
  <div class="stages" role="group" :aria-label="t('stage.label')">
    <button v-for="n in STAGES" :key="n" type="button" :data-stage="n" :aria-pressed="stage === n" @click="$emit('pick', n)">
      <PlaceShot :stage="n" :w="210" :h="140" /><span>{{ t(`stage.${n}`) }}</span>
    </button>
  </div>
</template>

<style>
.stages {
  display: flex;
  gap: .4rem;
  margin-left: auto;
}

.stages button {
  position: relative;
  width: 4.3rem;
  height: 2.9rem;
  padding: 0;
  border: 2px solid var(--border);
  background: none;
  cursor: var(--press);
  overflow: hidden;
}

.stages .scene {
  width: 100%;
  height: 100%;
}

.stages span {
  position: absolute;
  inset: auto 0 0;
  background: rgb(13 11 21/.84);
  color: #e4e0ea;
  padding: .1rem .1rem .15rem;
  font: 600 .58rem/1.15 var(--body);
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.stages [aria-pressed=true] {
  border-color: var(--teal);
}

.stages button:hover {
  border-color: var(--ink);
}

@media (max-width:76rem) {
  .stages {
    margin-left: 0;
  }
}

@media (max-width:54rem) {
  .stages {
    order: 4;
    flex: 1 1 100%;
    min-width: 0;
  }

  .stages button {
    flex: 1;
    min-width: 0;
  }
}

.stages button {
  background: var(--bg);
}

.stages [aria-pressed=true] {
  box-shadow: 0 0 .9rem color-mix(in srgb, var(--teal) 55%, transparent);
}

@media (hover:hover) {
  .stages button:hover {
    border-color: var(--teal);
    box-shadow: 0 0 1.1rem color-mix(in srgb, var(--teal) 60%, transparent);
  }
}

@media (prefers-reduced-motion:no-preference) {
  .stages button {
    transition: border-color .16s, box-shadow .16s, background-color .16s, transform .16s;
  }

  @media (hover:hover) {
    .stages button:hover .scene,
    .stages button:hover canvas {
      scale: 1.14;
    }

    .stages .scene {
      transition: scale .3s;
    }
  }
}
</style>
