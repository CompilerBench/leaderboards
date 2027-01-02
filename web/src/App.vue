<script setup lang="ts">
import { computed, provide, ref, watch, watchEffect } from 'vue'
import AppBar from './components/AppBar.vue'
import ArtDefs from './components/ArtDefs.vue'
import SoundToggle from './components/SoundToggle.vue'
import ToastNote from './components/ToastNote.vue'
import { ArenaKey, createArena } from './composables/useArena'
import { createRoute } from './composables/useRoute'
import { useSound } from './composables/useSound'
import { useTheme } from './composables/useTheme'
import { called, find, programs } from './lib/arena'
import { t } from './lib/words'
import type { Token } from './lib/words'
import type { RawData } from './lib/types'
import ArenaPage from './pages/ArenaPage.vue'
import ComparePage from './pages/ComparePage.vue'
import FighterPage from './pages/FighterPage.vue'
import CategoryPage from './pages/CategoryPage.vue'
import ProgramPage from './pages/ProgramPage.vue'
import RankingsPage from './pages/RankingsPage.vue'
import RulesPage from './pages/RulesPage.vue'
import english from './words/english.json'

const props = defineProps<{ raw: RawData }>()
const arena = createArena(props.raw)
provide(ArenaKey, arena)
const { stage, pick, roam } = useTheme()
const { route } = createRoute(arena.data)
const menu = ref(false)
const sound = useSound(arena, stage)
const fighter = computed(() => (route.value.page === 'fighter' ? find(arena.data, route.value.id) : null))
watch(fighter, (f) => { if (f) sound.meet(f) })
watch(() => route.value.page, (page) => { if (page === 'arena') arena.remind() })
// The same titles engine/page.py writes, in the language you read.
watchEffect(() => {
  const at = route.value
  const name = fighter.value?.name ?? (at.page === 'rankings' ? t(at.belt && `axis.${at.belt}` in english ? (`axis.${at.belt}` as Token) : 'rank.title') : at.page === 'category' ? t(`tag.${at.id}` in english ? (`tag.${at.id}` as Token) : 'cat.title') : at.page === 'compare' ? t(at.id in arena.data.tags ? (`cat.${at.id}` as Token) : 'cat.title') : at.page === 'program' ? (programs(arena.data).includes(at.id) ? at.id : t('page.jobs')) : at.page === 'rules' ? t('rules.title') : arena.chosen.value ? t('title.fight', { one: called(arena.picks[0], arena.picks[1]), two: called(arena.picks[1], arena.picks[0]) }) : '')
  document.title = name ? `${name} | CompilerBench` : `CompilerBench | ${t('title.arena')}`
})
</script>

<template>
  <ArtDefs />
  <div class="app" :style="{ '--p1': arena.colors.value[0], '--p2': arena.colors.value[1] }" @pointerover="sound.hover" @click="sound.click">
    <AppBar v-model:open="menu" :route="route">
      <SoundToggle v-if="sound.able" :on="sound.on.value" @toggle="sound.toggle" />
    </AppBar>
    <main :inert="menu">
      <RankingsPage v-if="route.page === 'rankings'" :belt="route.belt" />
      <ComparePage v-else-if="route.page === 'compare' && route.id in arena.data.tags" :id="route.id" @radar="sound.radar" />
      <CategoryPage v-else-if="route.page === 'category' || route.page === 'compare'" :id="route.page === 'category' ? route.id : ''" />
      <ProgramPage v-else-if="route.page === 'program'" :id="route.id" />
      <RulesPage v-else-if="route.page === 'rules'" />
      <FighterPage v-else-if="fighter" :key="fighter.lang" :fighter="fighter" :stage="stage" @move="(lands, cues) => sound.demo(fighter!, lands, cues)" @radar="sound.radar" />
      <ArenaPage v-else :stage="stage" @stage="pick" @random="roam" />
    </main>
    <ToastNote />
  </div>
</template>
