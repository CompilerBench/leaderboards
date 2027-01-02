<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BeltPlate from '../components/BeltPlate.vue'
import JobDetail from '../components/JobDetail.vue'
import LogoMark from '../components/LogoMark.vue'
import PuppetSprite from '../components/PuppetSprite.vue'
import RadarChart from '../components/RadarChart.vue'
import PlaceShot from '../components/PlaceShot.vue'
import MenaceMarks from '../components/MenaceMarks.vue'
import MoveIcon from '../components/MoveIcon.vue'
import SheetDialog from '../components/SheetDialog.vue'
import SkinPicker from '../components/SkinPicker.vue'
import SpeedLines from '../components/SpeedLines.vue'
import { useArena } from '../composables/useArena'
import { useTween } from '../composables/useTween'
import { link, visit } from '../lib/address'
import { aboutOf, beltsOf, called, counts, field, find, headline, kitOf, margin, place, reach, seed, shown, slug, team } from '../lib/arena'
import { deliver, poster, record, tally } from '../lib/poster'
import { parcel } from '../lib/packages'
import { match } from '../lib/score'
import { quip } from '../lib/showtime'
import { calm } from '../lib/storage'
import type { Fighter } from '../lib/types'
import type { Token } from '../lib/words'
import { count, decimal, t } from '../lib/words'
import { BIZARRE, perform } from '../motion/moves'
import type { Ending } from '../motion/moves'
import type { Cue } from '../motion/show'
import { createShow } from '../motion/particles'
import { direct, outlines, perform as stageIt } from '../motion/show'

/** One language. The page stays when `fighter` changes to another of its skins. */
const props = defineProps<{ fighter: Fighter; stage: number }>()
/** Somebody pressed a move: what lands when, and which effects go with it. */
const emit = defineEmits<{ move: [lands: number[], cues: Cue[]]; radar: [] }>()
const { data, hotAxis, eager, seat, recolor, announce } = useArena()
const me = computed(() => props.fighter)
const { lang } = props.fighter
/** How often somebody pressed the radar. */
const again = ref(0)
const skins = team(data, props.fighter)
const rank = data.ladder.find((r) => r.id === lang) ?? null
const spot = place(data, props.fighter)
const belts = beltsOf(data, props.fighter)
/** What it is, and how it does against others of its kind. */
const kinds = computed(() => me.value.skin.tags.map((tag) => ({ tag, dev: me.value.skin.dev?.includes(tag), at: seed(data, me.value, tag) })))
/** The best three places, for the top of the page. First of one is no feat. */
const best = computed(() => kinds.value.flatMap(({ tag, at }) => (at && at.total > 1 ? [{ tag, ...at }] : [])).toSorted((a, b) => a.n - b.n || b.total - a.total).slice(0, 3))
const traits = computed(() => Object.entries(data.tags).map(([question, tags]) => ({ question, kinds: kinds.value.filter((k) => tags.includes(k.tag)) })).filter((q) => q.kinds.length))
/** The fighter its compiler is written in. */
const maker = computed(() => (me.value.skin.made ? find(data, me.value.skin.made) : null))
const order = data.fighters.findIndex((f) => f.lang === lang)
const [prev, next] = [-1, 1].map((d) => data.fighters[(order + d + data.fighters.length) % data.fighters.length]!)
const total = useTween(() => [me.value.skin.score ?? 0], 1100, true)

const stats = computed(() => data.axes.map((axis, i) => {
  const mine = me.value.loads?.[i]
  const parts = (me.value.skin.parts?.[i] ?? []).map((value, n) => ({ id: axis.parts[n]!.id, value: shown(value, axis.parts[n]!.unit) }))
  if (typeof mine !== 'number') return { axis, i, parts, value: headline(data, me.value, i), fill: 0, heavy: '', note: t(me.value.loads ? 'tape.unmeasured' : 'page.unmeasured'), gold: false }
  // This skin against everybody else's best.
  const { rows } = field(data, i, data.fighters.map((f) => (f.lang === lang ? me.value : f)))
  const order = rows.map((f) => (f.lang === lang ? me.value : f)).toSorted((a, b) => a.loads![i]! - b.loads![i]!)
  const [first] = order
  const nth = order.indexOf(me.value) + 1
  const gold = data.holders[i] === me.value.id
  const ahead = { n: nth, name: first!.name }
  const note = gold ? t('page.holder') : nth === 1 ? t('page.top') : mine - first!.loads![i]! < 0.01 ? t('page.level', ahead) : t('page.behind', { ...ahead, times: margin(me.value, first!, i) })
  return { axis, i, parts, value: headline(data, me.value, i), fill: reach(data, mine, i), note, gold, heavy: counts(data, i, me.value) }
}))

const RESULT = [['page.wins', 'page.loses'], 'page.draw', 'page.sparring'] as const
const duels = computed(() => [...data.fighters.filter((f) => f.lang !== lang), ...skins.filter((f) => f.id !== me.value.id)].map((rival) => {
  const m = match(data, me.value, rival)
  return { rival, score: m?.score ?? null, how: t(!m ? RESULT[2] : m.winner === null ? RESULT[1] : RESULT[0][m.winner]) }
}).toSorted((a, b) => Number(a.score === null) - Number(b.score === null) || Math.abs((a.score ?? 0) - 50) - Math.abs((b.score ?? 0) - 50)))

/** Speed against the fastest anybody managed, on a log scale: a tenth of the speed is half a bar. */
const quickest = Object.fromEntries(Object.values(data.groups).flat().map((job) => [job, Math.min(...data.skins.flatMap((f) => f.skin.more?.jobs[job]?.[0] ?? []))]))
/** How much code a program is. Not known when several share a file. */
const wrote = (name: string) => (me.value.source?.programs[name] ? count(me.value.source.programs[name]) : '–')
const jobs = computed(() => {
  const more = me.value.skin.more
  return more ? Object.entries(data.groups).map(([group, names]) => ({ group, rows: names.map((name) => {
    const [warm, memory, first] = more.jobs[name]!
    return { name, tokens: wrote(name), warm: shown(warm, 'ms'), first: shown(first, 'ms'), memory: shown(memory, 'MiB'), fill: Math.max(0.02, 1 - Math.log10(warm / quickest[name]!) / 2) }
  }) })) : []
})
/** The job somebody opened. */
const job = ref<string | null>(null)
const detail = ref<InstanceType<typeof JobDetail>>()
const programs = [...Object.values(data.groups).flat(), ...data.chores]
/** The card the open program is on. */
const cards = ref<HTMLElement>()
const home = () => cards.value?.querySelector<HTMLElement>('tr.on')?.closest('table') ?? lastCard
let lastCard: HTMLElement | null = null
watch(job, () => { lastCard = home() }, { flush: 'post' })
const beside = (way: number) => programs[(programs.indexOf(job.value ?? '') + way + programs.length) % programs.length]!
/** Left and right for the program, up and down for the language. In the code the arrows scroll. */
function steer(e: KeyboardEvent) {
  const way = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]
  if (!way || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.target as Element).closest('pre')) return
  e.preventDefault()
  e.stopPropagation()
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') job.value = beside(way)
  else detail.value?.step(way)
}
const extras = computed(() => {
  const { more } = me.value.skin
  const { source } = me.value
  if (!more || !source) return []
  const cold = data.bonus.values[me.value.id]
  const kb = (n: number) => decimal(n / 1024, 1)
  const rows: [Token, string][] = [
    ['page.more.source', t('page.more.source.value', { lines: count(source.lines), bytes: kb(source.bytes), gzip: kb(source.gzip) })],
    ['page.more.release', more.release ? `${shown(more.release[0], 'ms')}, ${shown(more.release[1], 'MiB')}` : t('page.more.release.none')],
    ['page.more.still', shown(more.still, 'ms')],
    ['page.more.cores', decimal(more.cores, 1)],
  ]
  if (cold !== undefined) rows.push(['page.more.cold', shown(cold, 'MiB')])
  if (more.disk) {
    const [app, runtime] = more.disk
    rows.push(['page.more.ship', [1, 10, 100].map((n) => shown(app + runtime / n, 'MiB')).join(' · ')])
  }
  return rows
})
const packages = computed(() => me.value.skin.more?.packages.map((line) => ({ line, ...parcel(line) })) ?? [])

const hero = ref<InstanceType<typeof PuppetSprite>>()
const box = ref<HTMLElement>()
const sparks = ref<HTMLCanvasElement>()
const line = ref('')
const playing = ref(-1)
const said: string[] = []
let last: Ending | null = null
/** Which of the strange poses is on, if any. */
const bizarre = ref<Ending | null>(null)
let timers: number[] = []
const later = (ms: number, act: () => void) => { timers.push(window.setTimeout(act, ms)) }
function hush() {
  timers.forEach((n) => window.clearTimeout(n))
  timers = []
  if (bizarre.value) hero.value?.reset()
  bizarre.value = null
}

function talk(mood: 'taunt' | 'enter' = 'taunt') {
  hush()
  line.value = quip(data, me.value, duels.value[0]?.rival ?? me.value, mood, said)
  later(3400, () => { line.value = '' })
}
let show: ReturnType<typeof createShow> | null = null
/** The fireworks of a move, aimed at somebody who isn't there. */
function spray(cues: Cue[]) {
  const at = hero.value?.$el as HTMLElement | undefined
  if (!show || !at || !box.value || calm()) return
  show.clear()
  const [room, b] = [box.value.getBoundingClientRect(), at.getBoundingClientRect()]
  const from = { x: b.left + b.width / 2 - room.left, y: b.top + b.height * 0.42 - room.top }
  stageIt({
    ...show, wide: room.width, tall: room.height, shake: () => {}, slow: () => {}, outline: outlines(data, me.value),
  }, cues, { from, to: { x: from.x + room.width * 0.34, y: from.y }, floor: b.bottom - room.top, color: me.value.color, way: 1, power: 1, scale: b.width / 214 })
}
/** On a phone the fighter may have scrolled away. */
function bring() {
  const at = hero.value?.$el as HTMLElement | undefined
  at?.scrollIntoView?.({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' })
}
/** Pressing the radar makes it enter again. The seventh time, its owner strikes a pose. */
function press() {
  if (++again.value % 7) return
  // Never the same one twice in a row.
  const poses = Object.values(BIZARRE).filter((p) => p !== last)
  const next = last = poses[Math.floor(Math.random() * poses.length)]!
  hush()
  line.value = ''
  playing.value = -1
  bizarre.value = next
  hero.value?.act(next.start, next.loop)
  emit('move', [], direct(['spotlight', 'heartbeat', 'roller'], data.effects.combos, [500, 1300], 2600))
  bring()
  later(6000, hush)
}
/** The same moves they throw in a fight. */
const kit = computed(() => kitOf(me.value))
function demo(n: number) {
  const clip = perform(kit.value[n]!.script)
  hush()
  line.value = ''
  playing.value = n
  hero.value?.act(clip)
  const cues = direct(kit.value[n]!.fx, data.effects.combos, clip.lands, clip.ms)
  spray(cues)
  emit('move', clip.lands, cues)
  bring()
  later(calm() ? 600 : clip.ms, () => { playing.value = -1 })
}
function fight(rival: Fighter) {
  seat(me.value, rival)
  eager.value = true
  visit(link('arena'))
}
/** The picture is being drawn. */
const drawing = ref(false)
/** Its card as a PNG, to post somewhere. */
async function save() {
  drawing.value = true
  try {
    const file = `compilerbench-${skins.length > 1 ? me.value.id : lang}.png`
    const done = await deliver(await poster(data, me.value, props.stage), file)
    if (!done) throw new Error('No picture.')
    if (done === 'saved') announce(t('page.poster.done'), t('page.poster.done.text', { file }))
  } catch {
    announce(t('page.poster.failed'), t('page.poster.failed.text'))
  }
  drawing.value = false
}
const dress = (skin: Fighter) => { visit(link('fighter', slug(data, skin))) }
onMounted(() => {
  if (sparks.value) show = createShow(sparks.value)
  // The logo is still flying in from the last page. The moves start once it has landed.
  later(750, () => hero.value?.act(perform('flourish|bounce|crack|beckon')))
  later(1100, () => talk('enter'))
})
onBeforeUnmount(() => {
  hush()
  show?.clear()
})
</script>

<template>
  <article class="page dossier" :style="{ '--c': me.color, '--one': me.color }">
    <section class="hero">
      <div ref="box" class="front" :class="{ bizarre, acting: playing >= 0 || bizarre }">
        <PlaceShot :stage="stage" :w="1180" :h="440" />
        <nav class="flip" :aria-label="t('page.others')">
          <a :href="link('fighter', prev!.lang)"><i aria-hidden="true">‹</i><LogoMark :fighter="prev!" :data-face="null" /><span>{{ prev!.name }}</span></a>
          <a :href="link('fighter', next!.lang)"><span>{{ next!.name }}</span><LogoMark :fighter="next!" :data-face="null" /><i aria-hidden="true">›</i></a>
        </nav>
        <canvas ref="sparks" class="fx" aria-hidden="true" />
        <div class="solo">
          <Transition name="speak"><p v-if="line" :key="line" class="bubble from1" aria-hidden="true"><span>{{ line }}</span></p></Transition>
          <template v-if="bizarre"><SpeedLines kind="focus" /><MenaceMarks /></template>
          <PuppetSprite ref="hero" :fighter="me" :reach="() => (box?.clientWidth ?? 700) * .3" @click="talk()" />
        </div>
        <div class="bill">
          <div class="rank">
            <b>{{ spot ? `#${spot}` : t('page.unranked') }}</b>
            <SkinPicker :skins="skins" :on="me.id" :label="t('page.skins')" :title="t('page.skins.about')" @pick="dress" />
            <label class="tint" :title="t('page.color')"><span class="sr">{{ t('page.color') }}</span><input type="color" :value="me.color" @input="recolor(me, ($event.target as HTMLInputElement).value)"></label>
          </div>
          <h1 tabindex="-1" :style="{ '--long': me.name.length }">{{ me.name }}</h1>
          <p class="how" :title="me.skin.version">{{ aboutOf(me) }}</p>
          <ul v-if="best.length" class="kinds" :aria-label="t('cat.title')">
            <li v-for="{ tag, n, total: all } in best" :key="tag"><a :href="link('category', tag)" :title="t('cat.seed', { n, total: all })">{{ t(`tag.${tag}` as Token) }}<b>#{{ n }}</b></a></li>
          </ul>
          <div v-if="rank && me.loads" class="figures">
            <p class="score"><b>{{ decimal(total[0]!, 1) }}</b>{{ t('rank.score') }}</p>
            <div v-if="rank.skin === me.id" class="record">
              <p class="bouts" aria-hidden="true"><i v-for="(how, n) in record(rank)" :key="n" :class="how" /></p>
              <p><span v-for="[key, n] in tally(rank)" :key="key"><b>{{ n }}</b> {{ t(key) }}</span></p>
            </div>
          </div>
          <p v-else class="how">{{ t('page.nobouts') }}</p>
          <ul v-if="belts.length" class="trophies" :aria-label="t('page.belts')">
            <li v-for="{ axis, i } in belts" :key="i"><a :href="link('rankings', axis.id)" :title="headline(data, find(data, data.holders[i]!)!, i)"><BeltPlate :holder="me" /><b>{{ t(`axis.${axis.id}.belt`) }}</b></a></li>
          </ul>
          <div class="acts">
            <button v-if="duels[0]" type="button" class="go" data-punch @click="fight(duels[0].rival)"><span>{{ t('page.fight', { name: called(duels[0].rival, me) }) }}</span></button>
            <button type="button" class="go quiet poster" :disabled="drawing" :aria-label="t('page.poster')" @click="save()"><span>{{ t('page.poster') }}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3V15M6.500 10L12 15.500 17.500 10M4 20H20" /></svg></button>
          </div>
        </div>
        <div class="shape">
          <RadarChart :key="`${me.lang}${again}`" :fighters="[me]" graded :style="{ '--one': me.color, '--wait': again ? '0s' : '.16s' }" @click="press()" @enter="emit('radar')" />
        </div>
      </div>
      <div v-if="kit.length" class="arsenal">
        <h2>{{ t('page.moves') }}</h2>
        <p>{{ t('page.moves.about') }}</p>
        <ul class="moveset">
          <li v-for="(m, n) in kit" :key="m.id"><button type="button" :class="{ now: playing === n }" @click="demo(n)">
            <MoveIcon :path="m.icon" /><b>{{ m.name }}</b><small>{{ m.feature }}</small>
          </button></li>
        </ul>
      </div>
    </section>

    <h2 class="shelf-title">{{ t('page.rounds') }}</h2>
    <section class="sheet">
      <ol class="stats">
        <li v-for="s in stats" :key="s.i" :class="{ gold: s.gold, hot: hotAxis === s.i }" @pointerenter="hotAxis = s.i" @pointerleave="hotAxis = null">
          <span>{{ t(`axis.${s.axis.id}`) }}<small>{{ s.note }}</small></span><b>{{ s.value }}</b>
          <span class="meter"><s :style="{ transform: `scaleX(${s.fill})` }" /></span>
          <p v-if="s.parts.length" class="made"><span v-for="p in s.parts" :key="p.id">{{ t(`part.${p.id}` as Token) }} <b>{{ p.value }}</b></span><span v-if="s.heavy" class="heavy">{{ s.heavy }}</span></p>
        </li>
      </ol>
    </section>

    <template v-if="traits.length">
      <h2 class="shelf-title">{{ t('cat.title') }}</h2>
      <dl class="traits">
        <div v-for="q in traits" :key="q.question">
          <dt>{{ t(`cat.${q.question}` as Token) }}</dt>
          <dd class="kinds">
            <template v-for="{ tag, dev, at } in q.kinds" :key="tag">
              <a :href="link('category', tag)" :title="at ? t('cat.seed', at) : undefined">{{ dev ? t('cat.dev', { tag: t(`tag.${tag}` as Token) }) : t(`tag.${tag}` as Token) }}<b v-if="at">#{{ at.n }}</b></a>
              <a v-if="tag === 'hosted' && maker" class="maker" :href="link('fighter', maker.lang)"><LogoMark :fighter="maker" />{{ t('cat.made', { name: maker.name }) }}</a>
            </template>
          </dd>
        </div>
      </dl>
    </template>

    <template v-if="jobs.length">
      <h2 class="shelf-title">{{ t('page.jobs') }}</h2>
      <p class="about">{{ t('page.jobs.about') }} {{ t('page.jobs.tokens') }} {{ t('page.jobs.click') }}</p>
      <div ref="cards" class="workout">
        <table v-for="g in jobs" :key="g.group">
          <thead><tr><th scope="col">{{ t(`part.${g.group}` as Token) }}</th><th scope="col">{{ t('page.job.warm') }}</th><th scope="col">{{ t('page.job.first') }}</th><th scope="col">{{ t('page.job.memory') }}</th><th scope="col">{{ t('page.job.tokens') }}</th></tr></thead>
          <tbody><tr v-for="r in g.rows" :key="r.name" :class="{ on: job === r.name }" @click="job = job === r.name ? null : r.name">
            <th scope="row" :title="t(`job.${r.name}` as Token)"><button type="button" :aria-expanded="job === r.name">{{ r.name }}</button><i class="meter"><s :style="{ transform: `scaleX(${r.fill})` }" /></i></th><td>{{ r.warm }}</td><td>{{ r.first }}</td><td>{{ r.memory }}</td><td>{{ r.tokens }}</td>
          </tr></tbody>
        </table>
        <table class="chores">
          <thead><tr><th scope="col">{{ t('rules.chores') }}</th><th scope="col">{{ t('page.job.untimed') }}</th><th scope="col">{{ t('page.job.tokens') }}</th></tr></thead>
          <tbody><tr v-for="name in data.chores" :key="name" :class="{ on: job === name }" @click="job = job === name ? null : name">
            <th scope="row"><button type="button" :aria-expanded="job === name">{{ name }}</button></th><td>{{ t(`job.${name}` as Token) }}</td><td>{{ wrote(name) }}</td>
          </tr></tbody>
        </table>
      </div>
      <SheetDialog class="one-job" :open="!!job" :label="job ?? ''" :from="home" @update:open="job = null" @keydown="steer">
        <template #title><span :key="job ?? ''">{{ job }} <small>{{ t(`job.${job}` as Token) }}</small></span><i>{{ programs.indexOf(job ?? '') + 1 }} / {{ programs.length }}</i></template>
        <template #before><button v-if="job" type="button" class="go quiet turn prev" :aria-label="t('page.job.prev', { name: beside(-1) })" @click="job = beside(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L3 12L13 21V15.500L21 21V3L13 8.500Z" /></svg><span>{{ beside(-1) }}</span></button></template>
        <template #tools><button v-if="job" type="button" class="go quiet turn next" :aria-label="t('page.job.next', { name: beside(1) })" @click="job = beside(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3L21 12L11 21V15.500L3 21V3L11 8.500Z" /></svg><span>{{ beside(1) }}</span></button></template>
        <JobDetail v-if="job" ref="detail" :fighter="me" :job="job" class="roomy" />
      </SheetDialog>
    </template>
    <template v-if="extras.length || me.code || me.url">
      <h2 class="shelf-title">{{ t('page.more') }}</h2>
      <dl v-if="extras.length" class="extras"><div v-for="[key, value] in extras" :key="key"><dt>{{ t(key) }}</dt><dd>{{ value }}</dd></div>
        <div class="packages"><dt>{{ t('page.more.packages') }}</dt><dd v-if="!packages.length">{{ t('page.more.packages.none') }}</dd><dd v-for="p in packages" :key="p.line" :title="p.line"><b>{{ p.name }}</b> {{ p.version }}</dd></div>
      </dl>
      <p class="acts links">
        <a v-if="me.code" class="go quiet" :href="me.code" target="_blank" rel="noopener">{{ t('page.source') }}</a>
        <a v-if="me.url" class="go quiet" :href="me.url" target="_blank" rel="noopener">{{ t('page.website') }}</a>
      </p>
    </template>

    <h2 class="shelf-title">{{ t('page.duels') }}</h2>
    <ul class="duels">
      <li v-for="d in duels" :key="d.rival.id" :style="{ '--d': d.rival.color }">
        <LogoMark :fighter="d.rival" :data-face="null" />
        <span><a :href="link('fighter', slug(data, d.rival))">{{ called(d.rival, me) }}</a><small>{{ d.how }}</small></span>
        <span class="tug" :class="{ blank: d.score === null }"><s :style="{ transform: `scaleX(${(d.score ?? 50) / 100})` }" /></span>
        <b>{{ d.score === null ? '?' : d.score.toFixed(0) }}</b>
        <button type="button" class="go" data-punch :aria-label="t('page.fight', { name: called(d.rival, me) })" @click="fight(d.rival)">{{ t('controls.fight') }}</button>
      </li>
    </ul>
  </article>
</template>

<style>
.hero {
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--c) 60%, var(--border));
  border-radius: .9rem;
  box-shadow: 0 0 2.8rem color-mix(in srgb, var(--c) 34%, transparent);
}

/* Who it is. What it throws comes under it, in the same card. */
.front {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.06fr) minmax(0, 1.42fr);
  align-items: end;
  min-height: 27.5rem;
  overflow: hidden;
}

.arsenal {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  gap: .7rem 1.2rem;
  padding: .9rem 1.1rem 1.1rem;
  border-top: 2px solid color-mix(in srgb, var(--c) 58%, #0f0c18);
  background: color-mix(in srgb, var(--c) 14%, #0c0a14);
}

.arsenal h2 {
  margin: 0;
  font-size: 1.35rem;
}

.arsenal > p {
  margin: 0;
  color: #cfcad8;
  font-size: .82rem;
  line-height: 1.35;
}

.hero .scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.front::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--c) 58%, #0f0c18) 30.2% 31.2%, color-mix(in srgb, var(--c) 26%, #100d1a) 31.2%);
}

/* The colours turn strange along with everything else. */
.front.bizarre .shot {
  filter: hue-rotate(95deg) saturate(1.9) contrast(1.25) brightness(.8);
}

.front > div {
  position: relative;
  z-index: 2;
}

/* Whoever throws something stands in front of the words about it. */
.front > .solo {
  z-index: 3;
}

.flip {
  position: absolute;
  z-index: 3;
  inset: .8rem auto auto .8rem;
  display: flex;
  justify-content: space-between;
  gap: .5rem;
  /* Over the picture, clear of the chart. */
  width: 29%;
}

.flip span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flip a {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: .5rem;
  padding: .35rem .7rem;
  border: 1px solid var(--border);
  border-radius: .5rem;
  background: rgb(13 11 21/.8);
  color: var(--ink);
  font: 700 .9rem/1 var(--shout);
  text-decoration: none;
}

.flip .logo {
  width: 1.5rem;
  height: 1.5rem;
}

.flip i {
  font: 800 1.4rem/.8 var(--shout);
}

.flip a:hover {
  border-color: var(--teal);
  box-shadow: 0 0 1.1rem var(--glow);
}

.solo {
  width: min(17rem, 70%);
  margin: 0 0 2rem 11%;
}

.solo .puppet {
  cursor: var(--press);
}

.solo .bubble {
  position: absolute;
  left: 40%;
  top: -3.6rem;
}

.bill {
  align-self: center;
  container-type: inline-size;
  padding: 1.4rem 0 1.4rem 3.7rem;
}

.bill h1 {
  margin: 0;
  font: italic 900 min(5.4rem, calc(100cqi / (var(--long, 6) * .69)))/.95 var(--shout);
  text-transform: uppercase;
  color: color-mix(in srgb, var(--c) 55%, #fff);
  text-shadow: 0 .06em 0 color-mix(in srgb, var(--c) 55%, #000), 0 0 2rem color-mix(in srgb, var(--c) 60%, transparent);
}

.rank {
  display: flex;
  align-items: center;
  gap: .7rem;
  flex-wrap: wrap;
  margin: 0 0 .7rem;
  font: 900 1.7rem/1 var(--shout);
  color: #ffd977;
}

.how {
  margin: .6rem 0 0;
  color: #cfcad8;
}

.figures {
  display: flex;
  align-items: flex-end;
  gap: 1.3rem;
  margin: 1rem 0;
  color: #cfcad8;
  font-size: .82rem;
  font-weight: 600;
  line-height: 1.3;
}

.figures p {
  margin: 0;
}

.score b {
  display: block;
  color: var(--ink);
  font: 900 3.3rem/.9 var(--shout);
  font-variant-numeric: tabular-nums;
}

.record {
  flex: 1;
  min-width: 0;
}

.record span {
  display: inline-block;
}

.record span:not(:last-child) {
  margin-right: .8rem;
}

.record b {
  color: var(--ink);
}

/* One bar for every other language on the ladder. */
.bouts {
  display: flex;
  gap: 3px;
  height: 1.3rem;
  padding-bottom: .35rem;
  box-sizing: content-box;
}

.bouts i {
  flex: 1;
  border-radius: 2px;
  background: rgb(255 255 255/.16);
}

.bouts .won {
  background: color-mix(in srgb, var(--c) 70%, #fff);
}

.bouts .drawn {
  background: #8d86a3;
}

.acts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .6rem .7rem;
  margin-top: 1rem;
}

.acts .go {
  display: inline-grid;
  place-content: center;
  padding: .6rem .8rem;
  font-size: .84rem;
}

.poster svg {
  display: none;
  width: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
}

.links {
  margin-top: .8rem;
}

.poster:disabled {
  opacity: .6;
  cursor: progress;
}

.go.quiet {
  --plate: color-mix(in srgb, var(--border) 88%, #fff);
  color: var(--ink);
}

.tint {
  display: flex;
  align-items: center;
  gap: .5rem;
  color: #cfcad8;
  font-size: .9rem;
}

.tint input {
  width: 1.8rem;
  height: 1.8rem;
  min-height: 0;
  padding: .12rem;
  border: 1px solid var(--border);
  border-radius: .4rem;
  background: var(--bg);
  cursor: var(--press);
}

.trophies {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 6.6rem));
  gap: .5rem .6rem;
}

.trophies a {
  display: grid;
  justify-items: center;
  gap: .3rem;
  color: var(--ink);
  text-decoration: none;
}

.trophies .belt {
  width: 4.6rem;
  filter: drop-shadow(0 .3rem .3rem rgb(0 0 0/.5));
}

.trophies b {
  font: 800 .68rem/1.15 var(--shout);
  text-align: center;
  text-transform: uppercase;
  text-wrap: balance;
}

/* The shape of a language, next to its name. */
.shape {
  align-self: stretch;
  padding: .5rem .6rem .5rem 0;
}

.shape .radar {
  height: 100%;
  min-height: 0;
}

.stats {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 25rem), 1fr));
  gap: .6rem;
}

.stats li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: .3rem 1rem;
  padding: .5rem .9rem .65rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: var(--card);
  font-weight: 600;
}

.stats small {
  display: block;
  color: var(--muted);
  font-size: .82rem;
}

.stats b {
  font: 900 1.4rem/1 var(--shout);
  font-variant-numeric: tabular-nums;
}

.stats .meter {
  grid-column: 1/-1;
}

.stats .gold {
  border-color: #c9912f;
  background: linear-gradient(90deg, rgb(255 200 90/.16), var(--card));
}

.stats .gold small {
  color: #ffd977;
}

.stats .hot {
  border-color: var(--teal);
  box-shadow: 0 0 1rem color-mix(in srgb, var(--glow) 50%, transparent);
}

.traits {
  margin: 0;
  padding: .2rem .9rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: var(--card);
  columns: 26rem 2;
  column-gap: 2.4rem;
}

.traits > div {
  display: grid;
  grid-template-columns: 9.5rem minmax(0, 1fr);
  align-items: center;
  gap: .3rem 1rem;
  padding: .5rem 0;
  break-inside: avoid;
}

.traits dt {
  color: var(--muted);
  font-size: .88rem;
  font-weight: 600;
}

.traits .kinds {
  margin: 0;
}

.moveset {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-column: 1/-1;
  grid-template-columns: repeat(auto-fit, minmax(10.4rem, 1fr));
  gap: .6rem;
}

.moveset button {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-content: center;
  align-items: center;
  gap: .1rem .8rem;
  width: 100%;
  height: 100%;
  padding: .8rem;
  border: 1px solid var(--border);
  border-radius: .7rem;
  background: radial-gradient(9rem circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--c) var(--shine, 0%), transparent), transparent 72%), var(--card);
  color: var(--ink);
  text-align: left;
  cursor: var(--press);
}

.moveset .icon {
  grid-row: 1/3;
  width: 2.2rem;
  height: 2.2rem;
  color: color-mix(in srgb, var(--c) 70%, #fff);
}

.front > .fx {
  position: absolute;
  inset: 0;
  z-index: 4;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.moveset b {
  font: 800 1.1rem/1.15 var(--shout);
}

.moveset small {
  color: var(--muted);
  font: 500 .82rem/1.3 var(--body);
}

.moveset .now {
  border-color: color-mix(in srgb, var(--c) 70%, #fff);
  box-shadow: 0 0 1.6rem color-mix(in srgb, var(--c) 60%, transparent);
}

.duels {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(27rem, 1fr));
  gap: .5rem;
}

.duels li {
  display: grid;
  grid-template-columns: 2.2rem minmax(6rem, 1fr) minmax(4rem, 1.2fr) 2.4rem auto;
  align-items: center;
  gap: .8rem;
  padding: .5rem .8rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: var(--card);
}

.duels a {
  color: var(--ink);
  font: 700 1.05rem/1.2 var(--shout);
  text-decoration: none;
}

.duels a:hover {
  color: var(--teal);
}

.duels small {
  display: block;
  color: var(--muted);
  font-size: .8rem;
}

.duels > li > b {
  font: 800 1.2rem/1 var(--shout);
  text-align: right;
}

.duels .go {
  padding: .5rem .9rem;
  min-height: 2.2rem;
  font-size: .85rem;
}

/* Two colours pulling on one rope. The mark in the middle is even. */
.tug {
  position: relative;
  display: block;
  height: .7rem;
  border-radius: .3rem;
  overflow: hidden;
  background: color-mix(in srgb, var(--d) 75%, #14101f);
}

.tug.blank {
  filter: grayscale(1) brightness(.6);
}

.tug s {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--c) 85%, #fff);
  transform-origin: left;
}

.tug::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #fff;
}

@media (max-width:54rem) {
  .flip {
    right: .8rem;
    width: auto;
  }

  .front,
  .arsenal {
    grid-template-columns: minmax(0, 1fr);
  }

  .front::after {
    background: linear-gradient(176deg, transparent 20rem, color-mix(in srgb, var(--c) 58%, #0f0c18) 20.1rem 20.5rem, color-mix(in srgb, var(--c) 26%, #100d1a) 20.6rem);
  }

  .shape {
    padding: 0 .4rem 1rem;
  }

  .shape .radar {
    height: auto;
  }

  .solo {
    width: 11rem;
    margin: 8rem auto .5rem;
  }

  .bill {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: .8rem;
    padding: 1.6rem 1.2rem .6rem;
  }

  /* One line for the rank, the colour and the buttons, so the radar starts sooner. Skins get the next one. */
  .bill > * {
    order: 2;
    width: 100%;
  }

  .bill .rank {
    display: contents;
  }

  .bill .acts {
    order: 0;
    flex: 1 1 0;
    min-width: 0;
    flex-wrap: nowrap;
    justify-content: flex-end;
    gap: .5rem;
    margin: 0 .15rem 0 0;
  }

  .bill .skins {
    order: 1;
    width: 100%;
    margin-top: .7rem;
  }

  .bill h1 {
    margin-top: .6rem;
  }

  .acts .go {
    min-width: 0;
    min-height: 2rem;
    padding: .3rem .65rem;
    font-size: .74rem;
  }

  .acts .go span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.3;
  }

  /* They look small, and a thumb still hits them. */
  .acts .go::after {
    content: "";
    position: absolute;
    inset: -.4rem -.2rem;
  }

  .acts .poster {
    flex: none;
  }

  .poster svg {
    display: block;
  }

  .poster span {
    display: none;
  }

  .solo .puppet {
    scroll-margin-top: 9rem;
  }

  .duels {
    grid-template-columns: minmax(0, 1fr);
  }

  .duels li {
    grid-template-columns: 2.2rem minmax(0, 1fr) 2.2rem auto;
  }

  .duels .tug {
    grid-column: 1/-1;
    grid-row: 2;
  }

  /* Room for a thumb. A short name is no target, so its whole card is the link. */
  .flip a,
  .bill .skins button,
  .duels .go {
    min-height: 2.75rem;
  }

  .tint {
    margin: -.5rem;
    padding: .5rem;
  }

  .duels li {
    position: relative;
  }

  .duels li a::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  .duels .go {
    z-index: 1;
  }
}

@media (prefers-reduced-motion:no-preference) {
  /* During a move everything else steps back, out of focus. */
  .bill,
  .shape {
    transition: transform .45s cubic-bezier(.2, .8, .2, 1), filter .45s, opacity .45s;
  }

  .acting :is(.bill, .shape) {
    transform: scale(.88);
    filter: blur(5px);
    opacity: .5;
    transition-duration: .22s;
  }

  /* Nobody sees its lights now, and blurring them again for every frame is slow. */
  .acting:not(.bizarre) .radar * {
    animation-play-state: paused;
  }

  .bill > * {
    animation: swing-in .5s cubic-bezier(.2, 1.2, .4, 1) both;
  }

  .bill > :nth-child(2) {
    animation-delay: .07s;
  }

  .bill > :nth-child(3) {
    animation-delay: .14s;
  }

  .bill > :nth-child(n+4) {
    animation-delay: .21s;
  }

  @keyframes swing-in {
    from { transform: translateX(16rem) skewX(-12deg); }
  }

  .stats .meter s,
  .tug s {
    transition: transform .7s cubic-bezier(.2, .8, .2, 1);
  }

  .stats li,
  .moveset button,
  .flip a,
  .duels li {
    transition: transform .2s cubic-bezier(.3, 1.6, .5, 1), box-shadow .2s, border-color .2s, background-color .2s;
  }

  @media (hover:hover) {
    .moveset button:hover {
      --shine: 34%;
      transform: translateY(-.25rem);
    }

    .flip a:first-child:hover {
      transform: translateX(-.25rem);
    }

    .flip a:last-child:hover {
      transform: translateX(.25rem);
    }
  }
}
.bill .skins {
  gap: .4rem;
}

.bill .skins button {
  padding: .3rem .65rem;
  font-size: .9rem;
}

.stats .made {
  grid-column: 1/-1;
  display: flex;
  flex-wrap: wrap;
  gap: 0 .9rem;
  margin: .2rem 0 0;
  font-size: .76rem;
  line-height: 1.5;
  color: var(--muted);
}

.stats .made .heavy {
  color: #ffd977;
  font-weight: 700;
}

.stats .made b {
  font: 600 .76rem/1.5 var(--body);
  color: var(--ink);
}

.workout {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-flow: dense;
  gap: .8rem;
}

@media (max-width:68rem) {
  .workout {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width:46rem) {
  .workout {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* No times, so what it does stands there instead. */

.workout .chores :is(td, th):nth-child(2) {
  color: var(--muted);
  text-align: left;
  white-space: normal;
}

.workout .chores td:last-child {
  color: var(--ink);
}

/* Some languages have long words for these. */
@media (max-width:68rem) {
  .workout thead th:first-child {
    font-size: .9rem;
    overflow-wrap: anywhere;
  }
}

/* The very first answer is one click away. The rest needs the room. */
@media (max-width:30rem) {
  .workout table:not(.chores) :is(th, td):nth-child(3) {
    display: none;
  }

  .workout table {
    padding-inline: .5rem;
    border-spacing: .35rem 0;
  }

  .workout thead th:not(:first-child) {
    font-size: .66rem;
    white-space: normal;
  }
}

.workout .chores tbody tr {
  height: 2.3rem;
}

.workout tbody tr {
  cursor: var(--press);
}

.workout tbody button {
  min-height: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: var(--press);
}

.workout tbody tr:is(:hover, .on) :is(button, td) {
  color: var(--teal);
}

.popup h2 small {
  text-transform: none;
}

/* The program stands in the middle. Beside it are the two it can turn into. */
.one-job header {
  gap: 1rem;
  margin-bottom: .2rem;
}

.one-job h2 {
  text-align: center;
}

.one-job h2 i {
  display: block;
  margin-top: .2rem;
  color: var(--muted);
  font: 700 .74rem/1 var(--body);
  letter-spacing: .08em;
  font-variant-numeric: tabular-nums;
}

.turn.go {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .6rem;
  width: 10.4rem;
  min-height: 2.5rem;
  margin: 0;
  padding: .3rem .9rem;
  font-size: .95rem;
}

.turn span {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
}

.turn.next svg {
  order: 1;
}

.turn svg,
.job .step svg {
  flex: none;
  width: 1.15rem;
  height: 1.15rem;
  fill: var(--teal);
  filter: drop-shadow(0 0 4px var(--glow));
}

@media (prefers-reduced-motion:no-preference) {
  @media (hover:hover) {
    :is(.turn, .step):hover svg {
      animation: arrow-nudge .5s ease-in-out infinite alternate;
    }
  }

  .prev { --to: -.3rem 0; }
  .next { --to: .3rem 0; }
  .step.up { --to: 0 -.18rem; }
  .step.down { --to: 0 .2rem; }

  @keyframes arrow-nudge {
    to { translate: var(--to); }
  }
}

/* On a phone the title has the first line, and the buttons the second. */
@media (max-width:45rem) {
  .one-job header {
    flex-wrap: wrap;
    gap: .5rem;
    margin-bottom: .6rem;
  }

  .one-job h2 {
    order: -2;
    flex: 1 0 calc(100% - 4rem);
    text-align: left;
  }

  .one-job .shut {
    order: -1;
  }

  .turn.go {
    flex: 1;
    width: auto;
    min-width: 0;
  }
}

.one-job h2 > span {
  display: block;
}

.job.roomy {
  --tall: min(44rem, 100dvh - 8rem);
  margin-top: .7rem;
}

.workout table {
  padding: .5rem .8rem .7rem;
  border: 1px solid var(--border);
  border-radius: .6rem;
  background: var(--card);
  border-spacing: .5rem 0;
  font-size: .84rem;
  font-variant-numeric: tabular-nums;
}

.workout thead th {
  padding: .2rem 0 .3rem;
  font: 600 .72rem/1.3 var(--body);
  color: var(--muted);
}

.workout thead th:first-child {
  font: 800 1rem/1.3 var(--shout);
  text-transform: uppercase;
  color: var(--teal);
}

.workout th {
  text-align: left;
  font-weight: 600;
}

.workout td,
.workout thead th:not(:first-child) {
  text-align: right;
  white-space: nowrap;
}

.workout td {
  color: var(--muted);
}

.workout td:nth-of-type(1) {
  color: var(--ink);
}

.workout .meter {
  display: block;
  width: 5rem;
  margin: .1rem 0 .35rem;
}

.extras {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .3rem 1.4rem;
  margin: 0;
}

.extras .packages {
  grid-column: 1/-1;
  display: flex;
  flex-wrap: wrap;
  gap: .35rem;
}

.extras .packages dt {
  width: 100%;
}

.extras .packages dd[title] {
  padding: .1rem .55rem;
  border: 1px solid var(--border);
  border-radius: .4rem;
  background: var(--card);
  color: var(--muted);
  font-size: .82rem;
}

.extras .packages b {
  color: var(--ink);
}

@media (max-width:58rem) {
  .extras {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width:30rem) {
  .extras {
    grid-template-columns: minmax(0, 1fr);
  }
}

.extras div {
  padding: .5rem 0;
  border-top: 1px solid var(--border);
}

.extras dt {
  font-size: .8rem;
  color: var(--muted);
}

.extras dd {
  margin: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
}
</style>
