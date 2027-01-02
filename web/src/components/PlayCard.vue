<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useArena } from '../composables/useArena'
import { called, other } from '../lib/arena'
import { t } from '../lib/words'

/** The end of a game. It says out loud that nothing happened to the ladder. */
const { play, picks, leave } = useArena()
const mine = play.me.value
const won = play.wins[mine] > play.wins[other(mine)]
const peak = play.level.value >= play.top
const winner = won ? mine : other(mine)
const name = computed(() => called(picks[winner], picks[other(winner)]))
const text = computed(() => (won ? t(peak ? 'play.won.last' : 'play.won.text', { name: called(picks[mine], picks[other(mine)]) }) : t('play.lost.text')))
const first = ref<HTMLButtonElement>()
onMounted(() => window.setTimeout(() => first.value?.focus({ preventScroll: true }), 350))
</script>

<template>
  <div class="end-card" role="alertdialog" :aria-label="t('play.result')" :class="winner ? 'p2' : 'p1'">
    <h2>{{ t('play.wins', { name }) }}</h2>
    <p>{{ text }}</p>
    <div>
      <button v-if="won && !peak" ref="first" type="button" class="fight" @click="play.climb"><span>{{ t('play.next', { level: t(`play.level.${play.level.value + 1}` as 'play.level.1') }) }}</span></button>
      <button v-else ref="first" type="button" class="fight" data-punch @click="play.again"><span>{{ t('controls.rematch') }}</span></button>
      <button type="button" class="quit" @click="leave">{{ t('play.quit') }}</button>
    </div>
    <small>{{ t('play.promise') }}</small>
  </div>
</template>

<style>
.end-card {
  --side: var(--one);
  position: absolute;
  z-index: 9;
  inset: 8.6rem 0 auto;
  margin: 0 auto;
  width: min(30rem, calc(100% - 1.5rem));
  padding: .9rem 1.4rem .8rem;
  background: linear-gradient(160deg, color-mix(in srgb, var(--side) 30%, #14101f), #14101f 62%);
  border: 1px solid color-mix(in srgb, var(--side) 60%, #fff 10%);
  border-radius: .9rem;
  box-shadow: 0 1.2rem 3rem rgb(0 0 0/.6), 0 0 2rem color-mix(in srgb, var(--side) 35%, transparent);
  color: #f3eefc;
  text-align: center;
}

.end-card.p2 {
  --side: var(--two);
}

.end-card h2 {
  margin: 0;
  font: italic 900 2.1rem/1.05 var(--shout);
  text-transform: uppercase;
  color: color-mix(in srgb, var(--side) 70%, #fff);
}

.end-card p {
  margin: .3rem 0 .8rem;
}

.end-card div {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .6rem;
}

.end-card small {
  display: block;
  margin-top: .8rem;
  color: #bdb6cc;
}

@media (prefers-reduced-motion:no-preference) {
  .end-card {
    animation: deal .5s cubic-bezier(.2, 1.3, .4, 1) both;
  }

  @keyframes deal {
    from { transform: perspective(50rem) rotateX(-50deg) translateY(4rem); opacity: 0; }
  }
}
</style>
