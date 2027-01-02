<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useArena } from '../composables/useArena'
import { counts, headline, margin, reach, shown, verdict } from '../lib/arena'
import type { Token } from '../lib/words'
import { count, t } from '../lib/words'

const { data, picks, bout, hotAxis } = useArena()
const list = ref<HTMLOListElement>()
const tape = ref<HTMLOListElement>()
/** The narrow column has no room for the word. The panel below spells it out. */
const cell = (n: 0 | 1, i: number) => (data.axes[i]!.id === 'expressiveness' && picks[n].skin.parts?.[i] ? count(picks[n].skin.parts[i]![0]!) : headline(data, picks[n], i))
const width = (n: 0 | 1, i: number) => `${reach(data, picks[n].loads?.[i], i) * 100}%`
const won = (i: number) => {
  const w = bout.wins.value.get(i)
  return w === undefined ? '' : `won${w + 1}`
}
/** Axes whose round is settled. */
const done = (i: number) => !bout.sparring.value && i < bout.landed.value
const tag = (i: number) => {
  if (bout.axis.value === i && !done(i)) return t('round', { n: i + 1 })
  if (!done(i)) return ''
  const v = verdict(data, picks[0], picks[1], i)
  if (v !== '=') return t(`axis.${data.axes[i]!.id}.win`, { times: margin(picks[0], picks[1], i) })
  return t(picks.some((f) => f.loads?.[i] === null) ? 'tape.unmeasured' : 'tape.close')
}
/** What the round is made of: the one you point at, or the one being fought. */
const open = computed(() => hotAxis.value ?? bout.axis.value ?? 0)
const inside = computed(() => data.axes[open.value]!.parts.map((part, n) => {
  const [a, b] = picks.map((f) => f.skin.parts?.[open.value]?.[n])
  const best = a !== undefined && b !== undefined && Math.max(a, b) > Math.min(a, b) * 1.02 ? (a < b ? 'won1' : 'won2') : ''
  return { id: part.id, best, one: a === undefined ? '?' : shown(a, part.unit), two: b === undefined ? '?' : shown(b, part.unit) }
}))
/** Why this round can weigh more than the others. */
const heavy = computed(() => counts(data, open.value, ...picks))
const fighting = computed(() => bout.axis.value !== null)

/** The light that walks down the card, one round at a time. */
const spot = ref({ top: '0px', height: '0px' })
async function aim() {
  await nextTick()
  const row = tape.value?.children[bout.axis.value ?? -1] as HTMLElement | undefined
  if (row) spot.value = { top: `${row.offsetTop}px`, height: `${row.offsetHeight}px` }
}
let sizes: ResizeObserver | null = null
onMounted(() => {
  if (!window.ResizeObserver || !tape.value) return
  sizes = new ResizeObserver(() => void aim())
  sizes.observe(tape.value)
})
onBeforeUnmount(() => sizes?.disconnect())
watch(bout.axis, aim)
watch(bout.log, async () => {
  await nextTick()
  list.value?.scrollTo?.({ top: list.value.scrollHeight, behavior: 'smooth' })
})
</script>

<template>
  <div class="feed">
    <h2>{{ t('tape.title') }}</h2>
    <div class="card">
      <i class="spot" :class="[{ on: fighting }, bout.axis.value === null ? '' : won(bout.axis.value)]" :style="spot" aria-hidden="true" />
      <ol ref="tape" class="tape" :class="{ fighting }">
        <li
          v-for="({ id }, i) in data.axes" :key="id" :class="[won(i), { now: bout.axis.value === i, done: done(i), hot: hotAxis === i }]"
          :aria-current="bout.axis.value === i ? 'step' : undefined" @pointerenter="hotAxis = i" @pointerleave="hotAxis = null"
        >
          <b :key="picks[0].id" :class="{ long: cell(0, i).length > 10 }">{{ cell(0, i) }}</b>
          <span>{{ t(`axis.${id}`) }}</span>
          <b :key="`${picks[1].id}-2`" :class="{ long: cell(1, i).length > 10 }">{{ cell(1, i) }}</b>
          <u class="p1"><s :style="{ width: width(0, i) }" /></u><u class="p2"><s :style="{ width: width(1, i) }" /></u>
          <small :class="{ open: tag(i) }"><i>{{ tag(i) || '&nbsp;' }}</i></small>
        </li>
      </ol>
    </div>
    <div class="inside">
      <h3>{{ t('tape.inside', { axis: t(`axis.${data.axes[open]!.id}`) }) }}</h3>
      <ul :key="open"><li v-for="p in inside" :key="p.id" :class="p.best"><b>{{ p.one }}</b><span>{{ t(`part.${p.id}` as Token) }}</span><b>{{ p.two }}</b></li></ul>
      <p v-if="heavy">{{ heavy }}</p>
    </div>
    <h2>{{ t('tape.log') }}</h2>
    <ol ref="list" class="log" tabindex="0" :aria-label="t('tape.log')">
      <li v-for="(line, n) in bout.log.value" :key="`${n}${line}`">{{ line }}</li>
    </ol>
  </div>
</template>

<style>
.log:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}

.feed h2 {
  font: 800 .95rem/1.2 var(--shout);
  text-transform: uppercase;
  margin: 0;
  display: flex;
  justify-content: space-between;
}

.feed {
  display: flex;
  flex-direction: column;
  gap: .45rem;
  padding: .8rem .9rem;
  border-left: 3px solid var(--border);
  height: 33rem;
  min-width: 0;
}

.tape {
  list-style: none;
  margin: 0 0 .3rem;
  padding: 0;
}

.tape li {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: .1rem .4rem;
  padding: .2rem .35rem;
  font-size: .84rem;
  align-items: baseline;
}

.tape b {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Two numbers in the room of one. */
.tape .long {
  font-size: .66rem;
  letter-spacing: -.01em;
}

.tape span {
  grid-column: 2;
  color: var(--muted);
  text-align: center;
  font-size: .7rem;
}

.tape b:nth-of-type(2) {
  text-align: right;
}

.tape u {
  height: .35rem;
  background: var(--bg);
  text-decoration: none;
  grid-column: 1/3;
  display: flex;
  justify-content: flex-end;
  margin-right: -.2rem;
}

.tape s {
  display: block;
  height: 100%;
  background: var(--one);
}

.tape li {
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
}

.tape .p1 {
  grid-column: 1/-1;
  margin-right: 50%;
}

.tape .p2 {
  grid-column: 1/-1;
  grid-row: 2;
  margin: 0 0 0 calc(50% + 2px);
  justify-content: flex-start;
}

.tape .p1 {
  grid-row: 2;
  margin-right: calc(50% + 2px);
}

.tape .p2 s {
  background: var(--two);
}

.log {
  list-style: none;
  margin: 0;
  padding: .1rem 0 0;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  font-size: .88rem;
  line-height: 1.4;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

.log li {
  padding: .24rem 0;
  color: var(--muted);
}

.log li:last-child {
  color: var(--ink);
}

@media (max-width:76rem) {
  .feed {
    height: auto;
    border-left: 0;
    border-top: 3px solid var(--border);
  }

  .log {
    height: 7rem;
    flex: none;
  }
}

@media (max-width:54rem) {
  .feed {
    grid-row: 4;
    margin-top: .9rem;
  }
}

.tape li {
  border-radius: .4rem;
}

.tape u,
.tape s {
  border-radius: 2px;
}

.feed {
  border-left: 1px solid var(--border);
}

.tape li {
  cursor: var(--aim);
}

.tape li.hot {
  background: color-mix(in srgb, var(--teal) 13%, transparent);
}

@media (prefers-reduced-motion:no-preference) {
  .tape li {
    transition: border-color .16s, box-shadow .16s, background-color .16s, transform .16s;
  }

  .tape s {
    transition: width .45s cubic-bezier(.2, .8, .3, 1);
  }
}
.card {
  position: relative;
}

.tape li {
  position: relative;
  margin-inline: -.35rem;
  padding: .24rem .85rem;
}

/* The light sits behind the rows. Arrows on both sides point at the round being fought. */
.spot {
  position: absolute;
  z-index: 0;
  inset-inline: -.9rem;
  opacity: 0;
  background: linear-gradient(90deg, color-mix(in srgb, var(--one) 50%, transparent), color-mix(in srgb, var(--glow) 26%, transparent) 50%, color-mix(in srgb, var(--two) 50%, transparent));
  border-block: 1px solid color-mix(in srgb, var(--glow) 60%, #fff);
}

.spot.on {
  opacity: 1;
}

.spot::before,
.spot::after {
  content: "";
  position: absolute;
  top: calc(50% - .5rem);
  left: 0;
  border: .5rem solid transparent;
  border-left-color: #fff;
}

.spot::after {
  left: auto;
  right: 0;
  border-color: transparent #fff transparent transparent;
}

/* A row of its own: a long verdict must not push the numbers aside. */
.tape small {
  grid-column: 1/-1;
  text-align: center;
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
}

.tape small.open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.tape small i {
  overflow: hidden;
  min-height: 0;
  font: 800 .72rem/1.25 var(--shout);
  text-transform: uppercase;
  letter-spacing: 0;
  color: var(--ink);
}

.tape .now span {
  color: #fff;
}

.fighting li:not(.now, .done) {
  opacity: .5;
}

.tape .won1 b:nth-of-type(1),
.tape .won1 small i {
  color: color-mix(in srgb, var(--one) 72%, #fff);
}

.tape .won2 b:nth-of-type(2),
.tape .won2 small i {
  color: color-mix(in srgb, var(--two) 72%, #fff);
}

.tape .won1 .p2,
.tape .won2 .p1,
.tape .won1 b:nth-of-type(2),
.tape .won2 b:nth-of-type(1) {
  opacity: .5;
}

.tape .now b {
  opacity: 1!important;
}

/* A notch on the winner's side stays after the round. */
.tape .won1::before,
.tape .won2::after {
  content: "";
  position: absolute;
  inset-block: .2rem;
  left: 0;
  width: .22rem;
  border-radius: 1rem;
  background: var(--one);
  box-shadow: 0 0 .6rem var(--one);
}

.tape .won2::after {
  left: auto;
  right: 0;
  background: var(--two);
  box-shadow: 0 0 .6rem var(--two);
}

/* On the row being fought the arrow says who took it. The notch comes when the light moves on. */
.tape .now::before,
.tape .now::after,
.spot.won1::after,
.spot.won2::before {
  display: none;
}

.spot.won1::before {
  border-width: .7rem;
  top: calc(50% - .7rem);
  border-left-color: color-mix(in srgb, var(--one) 55%, #fff);
}

.spot.won2::after {
  border-width: .7rem;
  top: calc(50% - .7rem);
  border-right-color: color-mix(in srgb, var(--two) 55%, #fff);
}

@media (prefers-reduced-motion:no-preference) {
  .spot {
    transition: top .5s cubic-bezier(.3, 1.3, .4, 1), height .3s, opacity .3s;
  }

  .spot.on::before,
  .spot.on::after {
    animation: nudge .5s ease-in-out infinite alternate;
  }

  .spot::after {
    --nudge: -.25rem;
  }

  .tape li {
    transition: opacity .35s, background-color .16s;
  }

  .tape u,
  .tape b,
  .tape span {
    transition: opacity .35s, color .35s;
  }

  .tape b {
    animation: roll-in .36s cubic-bezier(.2, 1.2, .4, 1);
  }

  .tape small {
    transition: grid-template-rows .3s cubic-bezier(.2, .9, .3, 1), opacity .3s;
  }

  .tape .won1::before,
  .tape .won2::after {
    animation: notch .4s cubic-bezier(.2, 1.8, .4, 1);
  }

  .log li {
    animation: call-in .35s cubic-bezier(.2, 1, .3, 1);
  }

  @keyframes nudge {
    to { translate: var(--nudge, .25rem) 0; }
  }

  @keyframes roll-in {
    from { transform: translateY(.7em); opacity: 0; }
  }

  @keyframes notch {
    from { scale: 3 0; }
  }

  @keyframes call-in {
    from { transform: translateX(1.4rem); opacity: 0; color: var(--teal); }
  }
}

/* Always as tall as the biggest round, so the log below never jumps. */
.inside {
  min-height: 7.4rem;
  padding: .4rem .5rem .45rem;
  border: 1px solid var(--border);
  border-radius: .45rem;
  background: rgb(0 0 0/.18);
}

.inside h3 {
  margin: 0 0 .2rem;
  text-align: center;
  font: 800 .72rem/1.3 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
}

.inside ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.inside li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: .5rem;
  align-items: baseline;
  font-size: .74rem;
  line-height: 1.5;
}

.inside p {
  margin: .25rem 0 0;
  text-align: center;
  font-size: .74rem;
  font-weight: 700;
  color: #ffd977;
}

.inside b {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.inside b:last-child {
  text-align: right;
}

.inside span {
  color: var(--muted);
}

.inside .won1 b:first-child {
  color: color-mix(in srgb, var(--one) 72%, #fff);
}

.inside .won2 b:last-child {
  color: color-mix(in srgb, var(--two) 72%, #fff);
}

@media (prefers-reduced-motion:no-preference) {
  .inside ul {
    animation: tell .22s ease-out;
  }

  @keyframes tell { from { clip-path: inset(0 50%); } to { clip-path: inset(0 -1%); } }
}
</style>
