<script setup lang="ts">
import type { Fighter } from '../lib/types'
import SkinTag from './SkinTag.vue'

defineProps<{ skins: Fighter[]; on: string; label: string }>()
defineEmits<{ pick: [skin: Fighter] }>()
</script>

<template>
  <div v-if="skins.length > 1" class="skins" role="group" :aria-label="label">
    <button v-for="s in skins" :key="s.id" type="button" :aria-pressed="s.id === on" :data-skin="s.id" :style="{ '--g': s.skin.color }" @click="$emit('pick', s)"><SkinTag :fighter="s" /></button>
  </div>
</template>

<style>
.skins {
  display: flex;
  flex-wrap: wrap;
  gap: .3rem;
}

.skins button {
  padding: .16rem .55rem;
  border: 1px solid rgb(255 255 255/.22);
  border-radius: .3rem;
  background: rgb(14 11 22/.62);
  cursor: var(--press);
  opacity: .72;
}

.skins button:hover,
.skins button:focus-visible {
  opacity: 1;
  border-color: var(--g);
}

.skins [aria-pressed=true] {
  opacity: 1;
  border-color: var(--g);
  background: color-mix(in srgb, var(--g) 26%, #0e0b16);
  box-shadow: 0 0 .7rem color-mix(in srgb, var(--g) 50%, transparent), inset 0 0 0 1px var(--g);
}

@media (prefers-reduced-motion:no-preference) {
  .skins button {
    transition: opacity .16s, border-color .16s, background-color .16s, box-shadow .16s, translate .16s;
  }

  .skins button:hover {
    translate: 0 -1px;
  }
}
</style>
