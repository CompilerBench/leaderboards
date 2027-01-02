<script setup lang="ts">
import PageTrail from '../components/PageTrail.vue'
import TabStrip from '../components/TabStrip.vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import JobDetail from '../components/JobDetail.vue'
import LogoMark from '../components/LogoMark.vue'
import { useArena } from '../composables/useArena'
import { link, visit } from '../lib/address'
import { beside, feats, programs, shown } from '../lib/arena'
import { steer } from '../lib/steer'
import { count, t } from '../lib/words'
import type { Token } from '../lib/words'

/** All programs, or one: how everybody did at it, and how they wrote it. An `id` that is no program shows them all. */
const props = defineProps<{ id: string }>()
const { data } = useArena()
const groups = [...Object.entries(data.groups), ['', data.chores] as const].map(([part, jobs]) => ({ name: (part ? `part.${part}` : 'rules.chores') as Token, timed: !!part, cards: jobs.map((job) => {
  const all = feats(data, job)
  return { job, faces: all.slice(0, 3).map((r) => r.f), best: all[0] && (part ? shown(all[0].n, 'ms') : count(all[0].n)) }
}) }))
const all = programs(data)
const group = computed(() => groups.find((g) => g.cards.some((c) => c.job === props.id)) ?? null)
const detail = ref<InstanceType<typeof JobDetail>>()

function key(e: KeyboardEvent) {
  if (!group.value) return
  // Up and down scroll the page, except for somebody who is in the list.
  const inside = e.target instanceof Element && e.target.closest('.job')
  steer(e, (way) => visit(link('program', beside(data, props.id, way))), inside ? (way) => detail.value?.step(way) : undefined)
}
onMounted(() => window.addEventListener('keydown', key))
onBeforeUnmount(() => window.removeEventListener('keydown', key))
</script>

<template>
  <div class="page category program">
    <template v-if="!group">
      <header class="title"><h1 tabindex="-1">{{ t('page.jobs') }}</h1><p>{{ t('prog.pitch') }}</p></header>
      <div class="shelves">
        <section v-for="g in groups" :key="g.name">
          <h2 class="shelf-title">{{ t(g.name) }} <small v-if="!g.timed">{{ t('page.job.untimed') }}</small></h2>
          <ul class="corners">
            <li v-for="c in g.cards" :key="c.job" :style="{ '--c': c.faces[0]?.color }"><a :href="link('program', c.job)" :data-row="c.job">
              <span class="name"><b :data-name="c.job">{{ c.job }}</b><small>{{ t(`job.${c.job}` as Token) }}</small></span>
              <span class="faces" :title="c.faces[0] && t('cat.leads', { name: c.faces[0].name })"><LogoMark v-for="f in c.faces" :key="f.id" :fighter="f" :data-face="null" /></span>
              <i :title="t(g.timed ? 'page.job.warm' : 'page.job.tokens')">{{ c.best }}</i>
            </a></li>
          </ul>
        </section>
      </div>
    </template>

    <template v-else>
      <PageTrail :steps="[{ name: t('nav.program'), href: link('program') }, { name: t(group.name) }]" />
      <header class="title"><h1 tabindex="-1" :data-name="id" :style="{ '--long': id.length }">{{ id }}</h1><p>{{ t(`job.${id}` as Token) }}</p></header>
      <div class="tabs-and-turns">
        <TabStrip :aria-label="t(group.name)" :now="id" :tabs="group.cards.map((c) => ({ id: c.job, name: c.job, href: link('program', c.job) }))" />
        <span class="turns">
          <a class="go quiet turn prev" :href="link('program', beside(data, id, -1))" :aria-label="t('page.job.prev', { name: beside(data, id, -1) })"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L3 12L13 21V15.500L21 21V3L13 8.500Z" /></svg><span>{{ beside(data, id, -1) }}</span></a>
          <i>{{ all.indexOf(id) + 1 }} / {{ all.length }}</i>
          <a class="go quiet turn next" :href="link('program', beside(data, id, 1))" :aria-label="t('page.job.next', { name: beside(data, id, 1) })"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3L21 12L11 21V15.500L3 21V3L11 8.500Z" /></svg><span>{{ beside(data, id, 1) }}</span></a>
        </span>
      </div>
      <JobDetail v-if="feats(data, id).length" ref="detail" :job="id" class="roomy" />
      <p v-else class="about">{{ t('rank.empty') }}</p>
    </template>
  </div>
</template>

<style>
/* The list of programs is the list of categories, with the best result where that one counts heads. */
.program .corners a {
  grid-template-columns: minmax(0, 1fr) auto 4.4rem;
}

.program .corners i {
  white-space: nowrap;
}

.tabs-and-turns {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 1rem;
  margin-bottom: .7rem;
}

.tabs-and-turns .strip {
  flex: 1;
  min-width: 0;
  margin-bottom: 0;
}

.program .turns {
  display: flex;
  align-items: center;
  gap: .7rem;
  margin-left: auto;
}

.program .turn span {
  margin: 0;
  color: inherit;
  font-size: inherit;
}

.program .turns i {
  color: var(--muted);
  font: 700 .8rem/1 var(--body);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.program .job.roomy {
  --tall: max(27rem, 100dvh - 15.5rem);
}

@media (max-width:45rem) {
  .tabs-and-turns .strip {
    flex: 1 0 100%;
  }

  .program .turns {
    flex: 1 0 100%;
    margin: .6rem 0 0;
  }
}
</style>
