<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import BeltCard from '../components/BeltCard.vue'
import LadderRow from '../components/LadderRow.vue'
import LogoMark from '../components/LogoMark.vue'
import BeltPlate from '../components/BeltPlate.vue'
import PuppetSprite from '../components/PuppetSprite.vue'
import SkinTag from '../components/SkinTag.vue'
import TradeMap from '../components/TradeMap.vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { categories, find, league, shown, slug, standings } from '../lib/arena'
import { victory } from '../lib/showtime'
import { decimal, t } from '../lib/words'
import type { Token } from '../lib/words'
import { VICTORIES } from '../motion/moves'

const props = defineProps<{ belt: string }>()
const { data } = useArena()
const at = computed(() => { const i = data.axes.findIndex((a) => a.id === props.belt); return i < 0 ? null : i })
const axis = computed(() => (at.value === null ? null : data.axes[at.value]!))
const waiting = computed(() => data.fighters.filter((f) => !f.loads))

/** One tag for each question, or none. */
/** More than six filters hide the ladder. The page of the categories has the rest. */
const FILTERS = ['runs', 'built', 'memory', 'style', 'types', 'compiler']
const questions = categories(data).filter((c) => FILTERS.includes(c.question))
const asked = reactive<Record<string, string>>(Object.fromEntries(questions.map((q) => [q.question, ''])))
const wanted = computed(() => Object.values(asked).filter(Boolean))
function clear() { for (const q of questions) asked[q.question] = '' }

const real = computed(() => (wanted.value.length ? league(data, wanted.value, at.value) : standings(data, at.value)))
const cheapest = computed(() => find(data, data.bonus.holder ?? ''))
const MAPS = ['expressiveness', 'dev-loop', 'memory', 'disk'] as const
const maps = computed(() => MAPS.filter((id) => data.best[data.axes.findIndex((a) => a.id === id)] !== null))

/** The ladder scrolls by itself, so the maps are never far down. Another ladder starts at its top. */
const ladder = ref<ComponentPublicInstance>()
watch([at, wanted], () => { (ladder.value?.$el as HTMLElement | undefined)?.scrollTo(0, 0) })

/** Second, first, third: the way a podium stands. */
const podium = computed(() => [1, 0, 2].filter((n) => data.ladder[n]).map((n) => ({ n, rank: data.ladder[n]!, fighter: find(data, data.ladder[n]!.skin)! })))
const champion = computed(() => find(data, data.ladder[0]?.id ?? ''))
const stars = ref<InstanceType<typeof PuppetSprite>[]>([])
let timer = 0
onMounted(() => {
  timer = window.setTimeout(() => stars.value.forEach((star, i) => {
    const pose = VICTORIES[victory(data, podium.value[i]!.fighter)]!
    star.act(pose.start, pose.loop)
  }), 700)
})
onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <div class="page rankings">
    <header class="title">
      <h1 tabindex="-1">{{ t('rank.title') }}</h1>
      <p>{{ t('rank.pitch') }}</p>
      <!-- Leads to the guide for adding a language. -->
      <a class="go dare" :href="data.join" target="_blank" rel="noopener" :title="t('roster.join')">
        <small v-if="champion">{{ t('rank.dare', { name: champion.name }) }}</small>
        <b>{{ t('rank.dare.go') }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H20M13 5L20 12L13 19" /></svg></b>
      </a>
    </header>

    <ol v-if="podium.length" class="podium">
      <li v-for="{ n, rank, fighter } in podium" :key="fighter.id" :class="`step${n + 1}`" :style="{ '--c': fighter.color }">
        <a :href="link('fighter', slug(data, fighter))">
          <PuppetSprite ref="stars" :fighter="fighter" />
          <span class="block"><i>{{ n + 1 }}</i><b>{{ fighter.name }}</b><SkinTag :fighter="fighter" /><em>{{ decimal(rank.score, 1) }}</em><small>{{ rank.wins }}-{{ rank.losses }}-{{ rank.draws }}</small></span>
        </a>
      </li>
    </ol>

    <h2 class="shelf-title">{{ t('rank.belts') }}</h2>
    <div class="belts"><BeltCard v-for="(_, i) in data.axes" :key="i" :axis="i" :on="at === i" /></div>

    <h2 class="shelf-title">{{ axis ? t(`axis.${axis.id}`) : t('rank.ladder') }}<a v-if="axis" class="chip" :href="link('rankings')">{{ t('rank.back') }}</a></h2>
    <p class="about" :key="belt">{{ axis ? t(`axis.${axis.id}.about`) : t('rank.about') }}</p>
    <div v-if="data.ladder.length" class="sieve" role="group" :aria-label="t('rank.filter')">
      <label v-for="{ question, tags } in questions" :key="question" :class="{ on: asked[question] }"><span :title="t(`cat.${question}.about` as Token)">{{ t(`cat.${question}` as Token) }}</span>
        <select v-model="asked[question]"><option value="">{{ t('cat.any') }}</option><option v-for="tag in tags" :key="tag" :value="tag">{{ t(`tag.${tag}` as Token) }}</option></select>
      </label>
      <button v-if="wanted.length" type="button" class="chip" @click="clear()">{{ t('rank.clear') }}</button>
      <a class="all" :href="link('category')">{{ t('cat.back') }}</a>
    </div>
    <TransitionGroup ref="ladder" tag="ol" name="rungs" class="rungs">
      <LadderRow v-for="r in real.list" :key="r.fighter.lang" v-bind="r" :axis="at" :best="real.best" />
    </TransitionGroup>
    <p v-if="!real.list.length" class="about">{{ t(wanted.length ? 'rank.nobody' : 'rank.empty') }}</p>

    <!-- It is worth no points, so it doesn't stand between the belts and the ladder they sort. -->
    <a v-if="cheapest" class="belt-card extra-belt" :href="link('fighter', slug(data, cheapest))" :style="{ '--c': cheapest.color }"><span class="lit" aria-hidden="true"><LogoMark :fighter="cheapest" :data-face="null" /></span><BeltPlate :holder="cheapest" /><span><small>{{ t('bonus.belt') }}</small><b>{{ cheapest.name }}</b> <SkinTag :fighter="cheapest" /> <em>{{ shown(data.bonus.values[cheapest.id]!, 'MiB') }}</em><i>{{ t('bonus.about') }}</i></span></a>

    <template v-if="waiting.length">
      <h2 class="shelf-title">{{ t('rank.waiting') }}</h2>
      <ul class="bench">
        <li v-for="f in waiting" :key="f.id"><a :href="link('fighter', slug(data, f))"><LogoMark :fighter="f" />{{ f.name }}<small>{{ t('roster.unranked') }}</small></a></li>
        <li><a class="open" :href="data.join" target="_blank" rel="noopener">{{ t('rank.open') }}</a></li>
      </ul>
    </template>

    <template v-if="data.real.length > 1">
      <h2 class="shelf-title">{{ t('rank.maps') }}</h2>
      <p class="about">{{ t('rank.maps.about') }}</p>
      <div class="maps"><TradeMap v-for="id in maps" :key="id" :axis="id" /></div>
    </template>
  </div>
</template>

<style>
.rankings .title {
  grid-template-columns: auto minmax(0, 1fr) auto;
}

.dare {
  display: grid;
  justify-items: center;
  gap: .2rem;
  min-height: 0;
  padding: .45rem 1.1rem .5rem;
  --plate: #c93329;
  --btn-ink: #fff;
}

.dare small {
  font: 600 .75rem/1.2 var(--body);
  text-transform: none;
}

.dare b {
  display: flex;
  align-items: center;
  gap: .35rem;
  font: italic 900 1.08rem/1 var(--shout);
}

.dare svg {
  width: .95rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 3.6;
}

.podium {
  list-style: none;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 15em));
  justify-content: center;
  align-items: end;
  gap: .5em;
}

.podium li {
  position: relative;
}

.podium li::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: -5em -20% 0;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--c) 48%, transparent), transparent);
}

.podium a {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  color: var(--ink);
  text-decoration: none;
}

.podium .puppet {
  width: 7.2em;
  z-index: 1;
  margin-bottom: .75em;
}

.podium .step1 .puppet {
  width: 9.4em;
}

.podium .step3 .puppet {
  width: 6.4em;
}

/* The top of the block, seen from slightly above. */
.block::before {
  content: "";
  position: absolute;
  inset: -1.5em 0 auto;
  height: 1.5em;
  clip-path: polygon(7% 0, 93% 0, 100% 100%, 0 100%);
  background: radial-gradient(60% 130% at 50% 60%, rgb(0 0 0/.42), transparent), linear-gradient(180deg, color-mix(in srgb, var(--c) 52%, #0f0c18), color-mix(in srgb, var(--c) 82%, #fff));
}

.block {
  position: relative;
  width: 100%;
  display: grid;
  justify-items: center;
  align-content: start;
  padding: .45em .5em .5em;
  min-height: 7.7em;
  border: 1px solid color-mix(in srgb, var(--c) 60%, var(--border));
  border-bottom: 0;
  border-top: .16em solid color-mix(in srgb, var(--c) 62%, #fff);
  background: linear-gradient(180deg, color-mix(in srgb, var(--c) 48%, #14101f), var(--card));
}

.step1 .block {
  min-height: 9em;
}

/* The text has to fit into the lowest one, or it stands as high as the one before it. */
.step3 .block {
  min-height: 0;
  padding-block: .3em;
  line-height: 1.3;
}

.block i {
  font: italic 900 2.2em/1 var(--shout);
  color: #e3eaf5;
}

.step3 .block i {
  font-size: 1.75em;
  color: #f0a06a;
}

.step1 .block i {
  font-size: 3em;
  color: #ffd977;
  text-shadow: 0 0 1.4em rgb(255 190 60/.7);
}

.block b {
  font: 800 1.25em/1.2 var(--shout);
  text-transform: uppercase;
}

.block em {
  font: 700 1.05em/1.2 var(--shout);
}

.block small {
  color: var(--ink);
  opacity: .8;
  font-variant-numeric: tabular-nums;
}

/* One line where there is room for it, so the ladder starts sooner. */
.rankings .about {
  max-width: none;
  margin-bottom: .6rem;
}

/* Four questions above the ladder. What you leave open doesn't matter. */
.sieve {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem .6rem;
  margin: 0 0 .5rem;
}

.sieve label {
  display: flex;
  align-items: center;
  gap: .5rem;
  padding-left: .7rem;
  border: 1px solid var(--border);
  border-radius: .45rem;
  background: var(--card);
  color: var(--muted);
  font: 600 .82rem/1 var(--body);
}

.sieve span {
  white-space: nowrap;
}

.sieve label.on {
  border-color: var(--teal);
  box-shadow: 0 0 .9rem color-mix(in srgb, var(--glow) 45%, transparent);
}

.sieve select {
  min-height: 2.3rem;
  padding: 0 .5rem;
  border: 0;
  border-radius: .45rem;
  background: none;
  color: var(--ink);
  font: 700 .95rem/1 var(--shout);
}

.sieve option {
  background: var(--card);
}

.sieve .chip {
  min-height: 2.3rem;
  background: none;
  color: var(--ink);
}

.sieve .all {
  margin-left: auto;
  font-size: .88rem;
}

.bench {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: .6rem;
}

.bench a {
  display: flex;
  align-items: center;
  gap: .6rem;
  min-height: 3.2rem;
  padding: .4rem 1rem .4rem .5rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: var(--card);
  color: var(--ink);
  font: 700 1.05rem/1 var(--shout);
  text-decoration: none;
}

.bench .open {
  padding-inline: 1rem;
  border-style: dashed;
  background: none;
  color: var(--muted);
}

.bench a:hover {
  border-color: var(--teal);
  box-shadow: 0 0 1.1rem color-mix(in srgb, var(--glow) 50%, transparent);
}

.bench small {
  color: var(--muted);
  font: 500 .78rem/1 var(--body);
}

@media (max-width:42rem) {
  /* The question stands above the answer, and a tap on either opens the list. */
  .sieve label {
    display: grid;
    flex: 1 1 calc(50% - .6rem);
    min-width: 0;
    padding: 0;
  }

  .sieve label > * {
    grid-area: 1 / 1;
    min-width: 0;
  }

  .sieve span {
    align-self: start;
    padding: .55rem .7rem 0;
    font-size: .76rem;
    overflow: hidden;
    text-overflow: ellipsis;
    pointer-events: none;
  }

  .sieve select {
    min-height: 3.2rem;
    padding: 1.3rem .5rem .3rem .45rem;
  }
}

@media (max-width:60rem) {
  .rankings .title {
    grid-template-columns: minmax(0, 1fr);
  }

  .dare {
    justify-self: start;
    margin: .5rem 0 1.5rem .3rem;
  }
}

@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .dare svg {
    transition: translate .2s;
  }

  .dare:hover svg {
    translate: .35rem;
  }
}

/* A taller window gets a bigger podium. From 900 pixels up, half of the first row of the ladder still shows. */
@media (min-width:42.01rem) {
  .podium {
    font-size: clamp(1rem, 5vh - 1.73rem, 1.45rem);
  }
}

@media (max-width:42rem) {
  .podium .puppet {
    width: 6rem;
  }

  .podium .step1 .puppet {
    width: 7.6rem;
  }

  .podium .step3 .puppet {
    width: 5.4rem;
  }

  .block b {
    font-size: .95rem;
  }
}

@media (max-width:23rem) {
  .block b {
    max-width: 100%;
    font-size: .8rem;
    overflow-wrap: anywhere;
  }
}

@media (prefers-reduced-motion:no-preference) {
  .podium li {
    animation: rise .7s cubic-bezier(.2, 1.3, .4, 1) both;
  }

  .podium .step2 {
    animation-delay: .12s;
  }

  .podium .step1 {
    animation-delay: .26s;
  }

  @keyframes rise {
    from { transform: translateY(9rem); }
  }

  .about {
    animation: unroll .35s ease-out;
  }

  @keyframes unroll {
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0 -1% 0 0); }
  }
}
.belt-card.extra-belt {
  flex-direction: row;
  gap: 1.2rem;
  margin-top: .9rem;
  padding: .7rem 1.4rem;
  text-align: left;
}

.extra-belt .belt {
  flex: none;
  width: 11rem;
  margin: 0;
}

/* The words lie across the light here, so the light is turned down. */
.belt-card.extra-belt .lit {
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 34%, #120e1c), color-mix(in srgb, var(--c) 12%, #120e1c) 45%, color-mix(in srgb, var(--c) 26%, #120e1c));
}

.extra-belt .lit .logo {
  left: 88%;
  top: 50%;
  width: 16rem;
}

.extra-belt small {
  display: block;
  color: color-mix(in srgb, var(--c) 22%, #fff);
  font: 800 .86rem/1.3 var(--shout);
  text-transform: uppercase;
  letter-spacing: .05em;
}

.extra-belt em {
  margin-left: .4rem;
}

.extra-belt i {
  display: block;
  margin-top: .2rem;
  font-style: normal;
  font-size: .88rem;
  color: #cfc9dc;
}

@media (max-width:40rem) {
  .belt-card.extra-belt {
    gap: .8rem;
    padding: .7rem .9rem;
  }

  .extra-belt .belt {
    width: 7rem;
  }
}
</style>
