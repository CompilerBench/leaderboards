<script setup lang="ts">
import { computed, ref } from 'vue'
import { useArena } from '../composables/useArena'
import { link } from '../lib/address'
import { beltsOf, headline, reach, slug, standings } from '../lib/arena'
import { GLYPHS } from '../lib/radar'
import { decimal, t } from '../lib/words'
import LogoMark from './LogoMark.vue'

/** The standings beside the ring, overall or for one round. */
const { data, picks } = useArena()
const CUP = 'M7 4H17V9A5 5 0 0 1 7 9ZM7 5.500H4V7A3.500 3.500 0 0 0 7.500 10.500M17 5.500H20V7A3.500 3.500 0 0 1 16.500 10.500M12 14V17.500M8 20.500H16M9.500 17.500H14.500V20.500H9.500Z'
const at = ref<number | null>(null)
const rows = computed(() => standings(data, at.value).list)
const waiting = computed(() => data.fighters.filter((f) => !f.loads))
const tabs = computed(() => [{ at: null, name: t('rank.overall'), glyph: CUP }, ...data.axes.map((a, i) => ({ at: i, name: t(`axis.${a.id}`), glyph: GLYPHS[a.id] ?? CUP }))])
</script>

<template>
  <aside class="ranks" :aria-label="t('rank.title')">
    <div class="pin">
      <h2>{{ t('rank.title') }}<small :key="at ?? -1" class="by">{{ rows.length ? tabs.find((tab) => tab.at === at)!.name : '' }}</small></h2>
      <div v-if="rows.length" class="tabs" role="group" :aria-label="t('rank.title')">
        <button v-for="tab in tabs" :key="tab.name" type="button" :aria-pressed="at === tab.at" :aria-label="tab.name" :title="tab.name" @click="at = tab.at"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="tab.glyph" /></svg></button>
      </div>
      <p v-else class="none">{{ t('rank.empty') }}</p>
      <TransitionGroup tag="ol" name="rungs">
        <li v-for="{ fighter: f, rank, place } in rows" :key="f.lang" :class="[`at${place}`, { in1: picks[0].lang === f.lang, in2: picks[1].lang === f.lang }]" :style="{ '--c': f.color }">
          <a :href="link('fighter', slug(data, f))">
            <LogoMark :fighter="f" :data-face="null" class="ghost" />
            <i>{{ place }}</i><LogoMark :fighter="f" />
            <span>
              <b>{{ f.name }}<svg v-for="{ axis } in beltsOf(data, f)" :key="axis.id" viewBox="0 0 24 24" role="img" :aria-label="t('belt.holds', { belt: t(`axis.${axis.id}.belt`) })"><title>{{ t('belt.holds', { belt: t(`axis.${axis.id}.belt`) }) }}</title><path :d="GLYPHS[axis.id]" /></svg></b>
              <s><u :style="{ transform: `scaleX(${at === null ? rank.score / 100 : reach(data, f.loads![at], at)})` }" /></s>
            </span>
            <em :class="{ long: at !== null && headline(data, f, at).length > 10 }">{{ at === null ? decimal(rank.score, 1) : headline(data, f, at) }}</em>
          </a>
        </li>
        <li v-for="f in waiting" :key="f.lang" class="waits" :style="{ '--c': f.color }"><a :href="link('fighter', slug(data, f))"><i>–</i><LogoMark :fighter="f" /><span><b>{{ f.name }}</b></span><em>{{ t('roster.unranked') }}</em></a></li>
      </TransitionGroup>
      <a class="all" :href="link('rankings')">{{ t('rank.all') }} ›</a>
      <a v-if="rows.length && data.measured.ci_run" class="from" :href="data.measured.ci_run" target="_blank" rel="noopener">{{ t('rules.measured.ci') }} · {{ data.measured.date }} ↗</a>
      <a class="go join" :href="data.join" target="_blank" rel="noopener">{{ t('roster.join') }}</a>
    </div>
  </aside>
</template>

<style>
.ranks {
  background: linear-gradient(180deg, color-mix(in srgb, var(--glow) 18%, var(--card)), var(--card) 26rem);
  border-right: 1px solid var(--border);
}

/* The list stays in view. The panel behind it goes all the way down. */
.ranks .pin {
  position: sticky;
  top: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: .6rem;
  height: calc(100dvh - 3.6rem);
  padding: .8rem .8rem 1.1rem;
}

.ranks h2 {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: .6rem;
  margin: 0;
  font: italic 900 1.4rem/1.1 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
}

.ranks .by {
  color: var(--muted);
  font: 700 .8rem/1.2 var(--body);
  text-transform: none;
}

.ranks .none {
  margin: 0;
  color: var(--muted);
  font-size: .82rem;
  line-height: 1.4;
}

/* One strip of buttons, not seven boxes. */
.ranks .tabs {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: .2rem;
  border-radius: .5rem;
  background: rgb(0 0 0/.36);
  box-shadow: inset 0 1px 3px rgb(0 0 0/.5), 0 1px 0 rgb(255 255 255/.06);
}

.ranks .tabs button {
  display: grid;
  place-items: center;
  height: 1.9rem;
  min-height: 0;
  padding: 0;
  border: 0;
  border-radius: .35rem;
  background: none;
  color: var(--muted);
  cursor: var(--press);
}

.ranks .tabs svg,
.ranks li b svg {
  fill: none;
  stroke: currentcolor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ranks .tabs svg {
  width: 1.1rem;
  height: 1.1rem;
}

.ranks .tabs button:hover {
  color: var(--ink);
  background: rgb(255 255 255/.08);
}

.ranks .tabs [aria-pressed=true] {
  background: linear-gradient(180deg, color-mix(in srgb, var(--teal) 78%, #fff), var(--teal));
  color: #14101f;
  box-shadow: 0 0 .9rem color-mix(in srgb, var(--teal) 55%, transparent);
}

.ranks ol {
  position: relative;
  flex: 1;
  min-height: 0;
  display: grid;
  align-content: start;
  gap: .4rem;
  margin: 0 -.4rem;
  padding: .3rem .4rem 1rem;
  list-style: none;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  mask: linear-gradient(#000 calc(100% - 1.2rem), transparent);
}

.ranks li a {
  position: relative;
  display: grid;
  grid-template-columns: 1.5rem 2.1rem minmax(0, 1fr) auto;
  align-items: center;
  gap: .55rem;
  padding: .42rem .75rem .42rem .5rem;
  border-radius: .55rem;
  background: linear-gradient(100deg, color-mix(in srgb, var(--c) 34%, #15111f), #15111f 78%);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 30%, transparent), inset 0 1px 0 rgb(255 255 255/.12);
  color: var(--ink);
  text-decoration: none;
  overflow: hidden;
}

/* Its own logo, huge and faint, under the number. */
.ranks .ghost {
  position: absolute;
  right: -1.1rem;
  top: 50%;
  width: 5.4rem;
  height: 5.4rem;
  transform: translateY(-2.7rem) rotate(-12deg);
  opacity: .2;
  mask: linear-gradient(90deg, transparent, #000 80%);
}

.ranks .ghost rect {
  fill: none;
}

.ranks li i {
  position: relative;
  justify-self: center;
  color: #a39cb8;
  font: italic 900 1.15rem/1 var(--shout);
}

.ranks a > .logo:not(.ghost) {
  width: 2.1rem;
  height: 2.1rem;
  filter: drop-shadow(0 .15rem .3rem rgb(0 0 0/.45));
}

.ranks li span {
  position: relative;
  min-width: 0;
}

.ranks li b {
  display: flex;
  align-items: center;
  gap: .22rem;
  overflow: hidden;
  white-space: nowrap;
  font: 800 .95rem/1.2 var(--shout);
}

/* The belts it holds. */
.ranks li b svg {
  flex: none;
  width: .85rem;
  height: .85rem;
  color: #ffd977;
  filter: drop-shadow(0 0 .25rem rgb(255 198 72/.7));
}

.ranks li b svg:first-of-type {
  margin-left: .2rem;
}

.ranks li s {
  display: block;
  height: .26rem;
  margin-top: .24rem;
  border-radius: .2rem;
  background: rgb(255 255 255/.1);
  overflow: hidden;
}

.ranks li u {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 70%, #000), color-mix(in srgb, var(--c) 66%, #fff));
  transform-origin: left;
}

.ranks li em {
  position: relative;
  font: 900 1.02rem/1 var(--shout);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px .4rem #000;
}

.ranks li .long {
  font-size: .72rem;
}

/* Gold, silver and bronze wear a medal. */
.ranks :is(.at1, .at2, .at3) i {
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.75rem;
  padding-right: .1rem;
  color: #2b1d05;
  font-size: 1rem;
  background: linear-gradient(160deg, var(--shine), var(--metal) 60%);
  clip-path: polygon(50% 0, 100% 24%, 100% 76%, 50% 100%, 0 76%, 0 24%);
}

.ranks .at1 {
  --shine: #fff3c4;
  --metal: #ffb92e;
}

.ranks .at2 {
  --shine: #fff;
  --metal: #a9b4c9;
}

.ranks .at3 {
  --shine: #ffd9b8;
  --metal: #c9793f;
}

/* A light runs over the three medals, one after the other. */
.ranks :is(.at1, .at2, .at3) a::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 300%;
  background: linear-gradient(105deg, transparent 40%, color-mix(in srgb, var(--shine) 48%, transparent) 50%, transparent 60%);
  transform: translateX(-86.667%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.ranks :is(.at2, .at3) a {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--metal) 75%, transparent), inset 0 1px 0 rgb(255 255 255/.25), 0 0 .8rem color-mix(in srgb, var(--metal) 22%, transparent);
}

/* The champion gets the big card. */
.ranks .at1 a {
  grid-template-columns: 1.6rem 3rem minmax(0, 1fr) auto;
  padding-block: .8rem;
  background: radial-gradient(9rem 6rem at 16% 40%, color-mix(in srgb, var(--c) 62%, transparent), transparent), linear-gradient(100deg, color-mix(in srgb, var(--c) 42%, #15111f), #1b1510 90%);
  box-shadow: inset 0 0 0 1.5px #ffcf66, inset 0 1px 0 rgb(255 255 255/.3), 0 0 1.1rem rgb(255 190 60/.28);
}

.ranks .at1 a > .logo:not(.ghost) {
  width: 3rem;
  height: 3rem;
}

.ranks .at1 .ghost {
  width: 7.5rem;
  height: 7.5rem;
  transform: translateY(-3.75rem) rotate(-12deg);
}

.ranks .at1 b {
  font-size: 1.2rem;
}

.ranks .at1 em:not(.long) {
  color: #ffe08a;
  font-size: 1.35rem;
}

.ranks .waits a {
  background: none;
  box-shadow: inset 0 0 0 1px rgb(255 255 255/.12);
}

.ranks .waits .logo {
  opacity: .6;
}

.ranks .waits em {
  color: var(--muted);
  font: 600 .72rem/1 var(--body);
}

/* Whoever is in the ring right now wears their corner. */
.ranks li:is(.in1, .in2) a::before {
  content: "";
  position: absolute;
  inset: 18% auto 18% 0;
  width: .25rem;
  border-radius: 0 .2rem .2rem 0;
  background: var(--one);
  box-shadow: 0 0 .7rem var(--one);
}

.ranks li.in2 a::before {
  background: var(--two);
  box-shadow: 0 0 .7rem var(--two);
}

.ranks li a:hover {
  filter: brightness(1.18);
}

.ranks .all {
  align-self: center;
  color: var(--teal);
  font: 700 .86rem/1.3 var(--body);
  text-decoration: none;
}

.ranks .from {
  align-self: center;
  color: var(--muted);
  font: 500 .74rem/1.3 var(--body);
  text-decoration: none;
}

.ranks :is(.all, .from):hover {
  text-decoration: underline;
}

.ranks .join {
  text-align: center;
}

@media (max-width:54rem) {
  .ranks {
    grid-area: 5/1;
    min-width: 0;
    margin: .8rem .8rem 0;
    border: 1px solid var(--border);
    border-radius: .6rem;
  }

  .ranks .pin {
    position: static;
    height: auto;
  }

  .ranks ol {
    max-height: 25rem;
  }

  .ranks .tabs button {
    height: 2.75rem;
  }

  .ranks :is(.all, .from) {
    margin-block: -.3rem;
    padding: .75rem 1rem;
  }
}

/* These run all day, so they only move and fade: anything else is painted again for every frame. */
@media (prefers-reduced-motion:no-preference) {
  .ranks li a {
    transition: transform .18s cubic-bezier(.3, 1.6, .5, 1), filter .18s;
  }

  .ranks li a:hover {
    transform: translateX(.25rem);
  }

  .ranks :is(.at1, .at2, .at3) a::after {
    animation: medal-shine 6s ease-in-out infinite;
  }

  .ranks .at2 a::after {
    animation-delay: .5s;
  }

  .ranks .at3 a::after {
    animation-delay: 1s;
  }

  .ranks .at1 {
    position: relative;
  }

  .ranks .at1::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: .55rem;
    box-shadow: inset 0 0 0 1.5px #ffe7a3, inset 0 1px 0 rgb(255 255 255/.4), 0 0 2rem rgb(255 190 60/.3);
    opacity: 0;
    pointer-events: none;
    transition: transform .18s cubic-bezier(.3, 1.6, .5, 1);
    animation: champion-glow 2.4s ease-in-out infinite alternate;
  }

  .ranks .at1:hover::after {
    transform: translateX(.25rem);
  }

  .ranks .at1 .ghost {
    animation: champion-ghost 7s ease-in-out infinite alternate;
  }

  /* Gold dust. */
  .ranks .at1 a > span::before {
    content: "";
    position: absolute;
    left: -5rem;
    top: 100%;
    width: .16rem;
    height: .16rem;
    border-radius: 50%;
    color: #ffd977;
    box-shadow: .4rem .3rem, 2.2rem 1.4rem, 4.1rem .5rem, 6.3rem 1.8rem, 8.2rem .9rem, 10.4rem 1.5rem, 12.1rem .4rem, 3.2rem 2.6rem, 7.4rem 2.9rem, 11.2rem 2.5rem;
    animation: gold-dust 3.4s linear infinite;
  }

  @keyframes medal-shine {
    0%, 62% { transform: translateX(-86.667%); }
    86%, 100% { transform: translateX(26.667%); }
  }

  @keyframes champion-glow {
    to { opacity: 1; }
  }

  @keyframes champion-ghost {
    to { transform: translateY(-3.75rem) rotate(4deg) scale(1.12); }
  }

  @keyframes gold-dust {
    from { transform: translateY(0); opacity: 0; }
    25% { opacity: .9; }
    to { transform: translateY(-6.5rem); opacity: 0; }
  }

  .ranks li u {
    transition: transform .5s cubic-bezier(.2, .8, .2, 1);
  }
}
</style>
