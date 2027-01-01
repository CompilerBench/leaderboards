<script setup lang="ts">
import { useArena } from '../composables/useArena'
import type { Token } from '../lib/words'
import { t } from '../lib/words'

const { data } = useArena()
const { measured, big, knockout } = data
/** Where the show starts right now. Rounded, and the two sides always add up to 100. */
const lines = big !== null && knockout !== null ? { big: Math.round(big), small: 100 - Math.round(big), ko: Math.round(knockout), rest: 100 - Math.round(knockout) } : null
</script>

<template>
  <div class="page rules">
    <header class="title">
      <h1 tabindex="-1">{{ t('rules.title') }}</h1>
      <p>{{ t('rules.pitch') }}</p>
    </header>

    <h2 class="shelf-title">{{ t('rules.rounds') }}</h2>
    <ol class="cards">
      <li v-for="(a, i) in data.axes" :key="a.id"><i>{{ i + 1 }}</i><h3>{{ t(`axis.${a.id}`) }}</h3><p>{{ t(`axis.${a.id}.about`) }}</p><b>{{ t(`axis.${a.id}.belt`) }}</b></li>
    </ol>

    <h2 class="shelf-title">{{ t('rules.jobs') }}</h2>
    <p class="about">{{ t('rules.jobs.about') }}</p>
    <dl class="programs">
      <div v-for="(jobs, group) in data.groups" :key="group"><dt>{{ t(`part.${group}` as Token) }}</dt><dd v-for="job in jobs" :key="job"><b>{{ job }}</b>{{ t(`job.${job}` as Token) }}</dd></div>
      <div><dt>{{ t('rules.chores') }}</dt><dd v-for="job in data.chores" :key="job"><b>{{ job }}</b>{{ t(`job.${job}` as Token) }}</dd></div>
    </dl>

    <div class="columns">
      <section>
        <h2 class="shelf-title">{{ t('rules.winner') }}</h2>
        <p>{{ t('rules.winner.1') }}</p>
        <p>{{ t('rules.winner.2') }}</p>
        <p>{{ t('rules.winner.3') }}</p>
        <p>{{ t('rules.winner.4') }} <template v-if="lines">{{ t('rules.winner.now', lines) }}</template></p>
      </section>
      <section>
        <h2 class="shelf-title">{{ t('rules.join') }}</h2>
        <p>{{ t('rules.join.1') }}</p>
        <p>{{ t('rules.join.2') }}</p>
        <p><a class="go" :href="data.join" target="_blank" rel="noopener">{{ t('roster.join') }}</a></p>
      </section>
      <section>
        <h2 class="shelf-title">{{ t('rules.measured') }}</h2>
        <dl>
          <div><dt>{{ t('rules.measured.date') }}</dt><dd>{{ measured.date }}</dd></div>
          <div><dt>{{ t('rules.measured.machine') }}</dt><dd>{{ t('rules.measured.machine.value', { cpu: measured.cpu, n: measured.cpus }) }}</dd></div>
          <div><dt>{{ t('rules.measured.system') }}</dt><dd>{{ measured.system }}, {{ measured.arch }}</dd></div>
          <div><dt>{{ t('rules.measured.where') }}</dt><dd><a v-if="measured.ci_run" :href="measured.ci_run" target="_blank" rel="noopener">{{ t('rules.measured.ci') }}</a><template v-else>{{ t('rules.measured.home') }}</template></dd></div>
        </dl>
      </section>
    </div>
  </div>
</template>

<style>
.cards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(max(18rem, 30%), 1fr));
  gap: .8rem;
}

.cards li {
  position: relative;
  overflow: hidden;
  padding: 1rem 1.2rem;
  border: 1px solid var(--border);
  border-radius: .8rem;
  background: linear-gradient(180deg, color-mix(in srgb, var(--card) 92%, #fff), var(--card) 5rem);
}

.cards i {
  position: absolute;
  right: .3rem;
  top: -.6rem;
  font: italic 900 6rem/1 var(--shout);
  color: color-mix(in srgb, var(--teal) 16%, transparent);
}

.cards h3 {
  margin: 0 0 .3rem;
  font: 800 1.35rem/1.2 var(--shout);
  color: var(--teal);
}

.cards p,
.columns p {
  color: var(--muted);
  margin: 0 0 .7rem;
}

.cards b {
  font: 800 .95rem/1 var(--shout);
  color: #ffd977;
}

.columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  gap: 0 2.4rem;
}

.columns .go {
  display: inline-block;
}

.columns dl {
  margin: 0;
}

.columns dt {
  color: var(--muted);
  font-size: .85rem;
}

.columns dd {
  margin: 0 0 .7rem;
  font-weight: 600;
}
.programs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr));
  gap: .8rem;
  margin: 0;
}

.programs > div {
  padding: .8rem 1rem .9rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: var(--card);
}

.programs dt {
  font: 800 1.05rem/1.4 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
}

.programs dd {
  margin: .3rem 0 0;
  font-size: .9rem;
  line-height: 1.4;
  color: var(--muted);
}

.programs b {
  margin-right: .45rem;
  color: var(--ink);
}
</style>
