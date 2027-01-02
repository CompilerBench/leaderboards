<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import LadderRow from '../components/LadderRow.vue'
import PageTrail from '../components/PageTrail.vue'
import TabStrip from '../components/TabStrip.vue'
import LogoMark from '../components/LogoMark.vue'
import { useArena } from '../composables/useArena'
import { link, visit } from '../lib/address'
import { categories, find, league, members, slug } from '../lib/arena'
import { count, t } from '../lib/words'
import type { Token } from '../lib/words'

/** All categories, or the ladder of one. An `id` nobody has shows them all. */
const props = defineProps<{ id: string }>()
const { data, seat, eager } = useArena()
const groups = categories(data).map(({ question, tags }) => ({ question, cards: tags.map((tag) => {
  const all = members(data, tag)
  const ranked = league(data, [tag]).list.map((r) => r.fighter)
  // Whoever has no numbers yet stands at the end.
  return { tag, size: all.length, faces: [...ranked, ...all.filter((f) => !ranked.some((r) => r.lang === f.lang))].slice(0, 3), champion: ranked[0] ?? null }
}) }))
const group = computed(() => groups.find((g) => g.cards.some((c) => c.tag === props.id)) ?? null)

/** A long word has to fit on a phone in one piece. */
const longest = computed(() => Math.max(...t(`tag.${props.id}` as Token).split(/[\s-]/).map((word) => word.length)))
/** Which round sorts it. Null is the overall score. */
const at = ref<number | null>(null)
watch(() => props.id, () => { at.value = null })
const board = computed(() => league(data, [props.id], at.value))
/** Two of them, drawn by lot, in the skins that belong here. They go straight into the ring. */
function draw() {
  const hat = league(data, [props.id]).list.map((r) => r.fighter)
  const [one, two] = [0, 1].map(() => hat.splice(Math.floor(Math.random() * hat.length), 1)[0]!)
  seat(one!, two!)
  eager.value = true
  visit(link('arena'))
}
/** What the compilers of this category are written in, when it isn't their own language. */
const makers = computed(() => {
  const made = board.value.list.flatMap((r) => r.fighter.skin.made ?? [])
  return [...new Set(made)].map((id) => ({ maker: find(data, id)!, n: made.filter((m) => m === id).length })).toSorted((a, b) => b.n - a.n)
})
const waiting = computed(() => members(data, props.id).filter((f) => !f.loads))
</script>

<template>
  <div class="page category">
    <template v-if="!group">
      <header class="title"><h1 tabindex="-1">{{ t('cat.title') }}</h1><p>{{ t('cat.pitch') }}</p></header>
      <div class="shelves">
        <section v-for="g in groups" :key="g.question" :data-row="`q-${g.question}`">
          <h2 class="shelf-title"><a :href="link('compare', g.question)"><b :data-name="`q-${g.question}`">{{ t(`cat.${g.question}` as Token) }}</b> <small>{{ t(`cat.${g.question}.about` as Token) }}</small><em aria-hidden="true">›</em></a></h2>
          <ul class="corners">
            <li v-for="c in g.cards" :key="c.tag" :style="{ '--c': c.champion?.color }"><a :href="link('category', c.tag)" :data-row="c.tag">
              <span class="name"><b :data-name="c.tag">{{ t(`tag.${c.tag}` as Token) }}</b><small>{{ t(`tag.${c.tag}.about` as Token) }}</small></span>
              <span class="faces" :title="c.champion ? t(c.size > 1 ? 'cat.leads' : 'cat.alone', { name: c.champion.name }) : undefined"><LogoMark v-for="f in c.faces" :key="f.id" :fighter="f" :data-face="null" /></span>
              <i :title="t('cat.size', { n: count(c.size) })">{{ count(c.size) }}</i>
            </a></li>
          </ul>
        </section>
      </div>
    </template>

    <template v-else>
      <PageTrail :steps="[{ name: t('cat.title'), href: link('category') }, { name: t(`cat.${group.question}` as Token), href: link('compare', group.question) }]" />
      <header class="title"><h1 tabindex="-1" :data-name="id" :style="{ '--long': longest }">{{ t(`tag.${id}` as Token) }}</h1><p>{{ t(`tag.${id}.about` as Token) }}</p>
        <button v-if="board.list.length > 1" type="button" class="go lot" data-punch :title="t('cat.random.about')" @click="draw()"><span>{{ t('cat.random') }}</span></button>
      </header>
      <TabStrip :aria-label="t(`cat.${group.question}` as Token)" :now="id" :tabs="group.cards.map((c) => ({ id: c.tag, name: t(`tag.${c.tag}` as Token), href: link('category', c.tag), size: c.size }))" />
      <nav v-if="makers.length" class="kin" :aria-label="t('cat.compiler.about')">
        <span>{{ t('cat.compiler.about') }}</span>
        <a v-for="{ maker, n } in makers" :key="maker.id" class="chip" :href="link('fighter', maker.lang)"><LogoMark :fighter="maker" />{{ maker.name }}<i>{{ count(n) }}</i></a>
      </nav>
      <template v-if="board.list.length">
        <div class="kin rounds" role="group" :aria-label="t('page.job.sort')">
          <span>{{ t('page.job.sort') }}</span>
          <button type="button" class="chip" :aria-pressed="at === null" @click="at = null">{{ t('rank.overall') }}</button>
          <button v-for="(a, i) in data.axes" :key="a.id" type="button" class="chip" :aria-pressed="at === i" @click="at = i">{{ t(`axis.${a.id}`) }}</button>
        </div>
        <p class="about">{{ at === null ? t('cat.about') : t(`axis.${data.axes[at]!.id}.about`) }}</p>
        <TransitionGroup tag="ol" name="rungs" class="rungs">
          <LadderRow v-for="r in board.list" :key="r.fighter.lang" v-bind="r" :axis="at" :best="board.best" :made="id === 'hosted'" />
        </TransitionGroup>
      </template>
      <template v-if="waiting.length">
        <h2 class="shelf-title">{{ t('rank.waiting') }}</h2>
        <ul class="bench"><li v-for="f in waiting" :key="f.id"><a :href="link('fighter', slug(data, f))"><LogoMark :fighter="f" />{{ f.name }}<small>{{ t('roster.unranked') }}</small></a></li></ul>
      </template>
    </template>
  </div>
</template>

<style>
.category .shelf-title small {
  color: var(--muted);
  font: 500 .84rem/1.3 var(--body);
  text-transform: none;
}

/* A panel for each question. They flow in columns, so it doesn't matter how many tags one has. */
.shelves {
  columns: 23rem;
  column-gap: .9rem;
  margin-top: .9rem;
}

.shelves section {
  break-inside: avoid;
  margin: 0 0 .9rem;
  padding: .75rem .7rem .6rem;
  border: 1px solid var(--border);
  border-radius: .7rem;
  background: color-mix(in srgb, var(--card) 70%, transparent);
}

.shelves .shelf-title {
  gap: .5rem;
  margin: 0 .2rem .55rem;
  font-size: 1.02rem;
}

/* The name of a category leads to its tags side by side. */
.shelves .shelf-title::after {
  display: none;
}

.shelves .shelf-title a {
  flex: 1;
  display: flex;
  align-items: baseline;
  gap: .4rem;
  color: inherit;
  text-decoration: none;
}

.shelves .shelf-title b {
  font-weight: inherit;
}

.shelves .shelf-title em {
  margin-left: auto;
  color: var(--muted);
  font: 700 1.3rem/.8 var(--body);
}

@media (hover:hover) {
  .shelves .shelf-title a:hover {
    color: var(--teal);
  }

  .shelves .shelf-title a:hover em {
    color: var(--teal);
  }
}

/* As wide as its words, because it travels to the name in the list and back. */
.category .title h1 {
  justify-self: start;
}

.corners {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: .35rem;
}

.corners a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 2.1rem;
  align-items: center;
  gap: .6rem;
  padding: .5rem .7rem .55rem;
  border: 1px solid transparent;
  border-left: .24rem solid var(--c, var(--teal));
  border-radius: .45rem;
  background: linear-gradient(100deg, color-mix(in srgb, var(--c, var(--teal)) 24%, var(--card)), var(--card) 62%) border-box;
  color: var(--ink);
  text-decoration: none;
}

.corners .name {
  display: grid;
  gap: .12rem;
}

.corners b {
  justify-self: start;
  font: italic 900 1.12rem/1.1 var(--shout);
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.corners small {
  color: var(--muted);
  font-size: .8rem;
  line-height: 1.3;
}

.corners i {
  color: color-mix(in srgb, var(--c, var(--teal)) 40%, #fff);
  font: italic 900 1.25rem/1 var(--shout);
  text-align: right;
}

/* The leader is the big one. */
.corners .faces {
  display: flex;
  align-items: center;
  gap: .22rem;
}

.corners .logo {
  flex: none;
  width: 1.4rem;
  height: 1.4rem;
}

.corners .logo:first-child {
  width: 2rem;
  height: 2rem;
}

.kin {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .45rem;
  margin: .2rem 0 .7rem;
}

.kin span {
  margin-right: .3rem;
  color: var(--muted);
  font-size: .88rem;
}

.kin .chip {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  min-height: 2.2rem;
  border-color: var(--border);
  background: var(--card);
  color: var(--ink);
}

.kin .logo {
  width: 1.3rem;
  height: 1.3rem;
}

.kin .chip i {
  color: var(--muted);
  font: 600 .78rem/1 var(--body);
}

.kin .chip[aria-current],
.kin .chip[aria-pressed=true] {
  border-color: var(--teal);
  background: color-mix(in srgb, var(--teal) 24%, var(--card));
}

.category .about {
  max-width: none;
  margin-bottom: .6rem;
}

@media (max-width:42rem) {
  .category h1 {
    font-size: min(2.6rem, calc((100vw - 1.6rem) / var(--long, 1) * 1.34));
  }
}

.category .title {
  grid-template-columns: auto minmax(0, 1fr) auto;
}

@media (max-width:42rem) {
  .category .title {
    grid-template-columns: minmax(0, 1fr);
  }

  .lot {
    justify-self: start;
    margin: .3rem 0 .6rem;
  }
}

/* On the page of a language. */
.kinds {
  list-style: none;
  margin: .45rem 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: .3rem;
}

.kinds a {
  display: flex;
  align-items: center;
  gap: .4rem;
  padding: .28rem .55rem;
  border: 1px solid color-mix(in srgb, var(--c) 55%, var(--border));
  border-radius: .35rem;
  background: rgb(10 8 18/.55);
  color: var(--ink);
  font: 600 .8rem/1.15 var(--body);
  text-decoration: none;
}

.kinds .logo {
  width: 1.15rem;
  height: 1.15rem;
  margin: -.1rem 0;
}

.kinds b {
  color: color-mix(in srgb, var(--c) 35%, #fff);
  font: italic 800 .84rem/1 var(--shout);
}

@media (hover:hover) {
  .corners a:hover {
    border-color: color-mix(in srgb, var(--c, var(--teal)) 75%, #fff);
    box-shadow: 0 0 1.4rem color-mix(in srgb, var(--c, var(--teal)) 40%, transparent);
  }

  .kinds a:hover {
    background: color-mix(in srgb, var(--c) 45%, #0a0812);
  }
}

@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .corners a {
    transition: transform .2s cubic-bezier(.3, 1.6, .5, 1), box-shadow .2s, border-color .2s;
  }

  .corners a:hover {
    transform: translateX(.2rem);
  }
}
</style>
