<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BattleFeed from '../components/BattleFeed.vue'
import BattleStage from '../components/BattleStage.vue'
import BeltCard from '../components/BeltCard.vue'
import BoutShelf from '../components/BoutShelf.vue'
import ControlBar from '../components/ControlBar.vue'
import RankPanel from '../components/RankPanel.vue'
import StagePicker from '../components/StagePicker.vue'
import { useArena } from '../composables/useArena'
import { calm } from '../lib/storage'
import type { Fighter } from '../lib/types'
import { t } from '../lib/words'

defineProps<{ stage: number }>()
defineEmits<{ stage: [n: number]; random: [] }>()
const { data, seat, enter, eager, bout, play, cancel } = useArena()
const show = ref<HTMLElement>()
/** Long enough for both to walk on. */
const WALK_MS = 1500
let timer = 0

function start(wait: number) {
  window.clearTimeout(timer)
  timer = window.setTimeout(() => { if (bout.status.value === 'idle' && play.status.value === 'off') bout.fight() }, wait)
}
function watchBout(a: Fighter, b: Fighter) {
  seat(a, b)
  enter(0)
  enter(1)
  // On a phone the frame around the ring is gone, and only the ring itself has a place on the page.
  const ring = show.value?.getClientRects().length ? show.value : show.value?.firstElementChild
  ring?.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' })
  start(calm() ? 0 : WALK_MS)
}
onMounted(() => {
  if (eager.value) start(calm() ? 0 : WALK_MS)
  eager.value = false
})
onBeforeUnmount(() => {
  window.clearTimeout(timer)
  cancel()
  play.quit()
  bout.reset()
})
</script>

<template>
  <div class="game">
    <RankPanel />
    <div class="floor">
      <div class="marquee">
        <h1 tabindex="-1">{{ t('arena.title') }}</h1>
        <p>{{ t('arena.pitch') }}</p>
      </div>
      <div ref="show" class="show">
        <BattleStage :stage="stage" />
        <BattleFeed />
        <ControlBar @random="$emit('random')"><StagePicker :stage="stage" @pick="$emit('stage', $event)" /></ControlBar>
      </div>
      <h2 class="shelf-title">{{ t('arena.belts') }}</h2>
      <div class="belts"><BeltCard v-for="(_, i) in data.axes" :key="i" :axis="i" /></div>
      <h2 class="shelf-title">{{ t('arena.bouts') }}</h2>
      <BoutShelf @watch="watchBout" />
      <p class="fine">{{ t('arena.fine') }}</p>
    </div>
  </div>
</template>
