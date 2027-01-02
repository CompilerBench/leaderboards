import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { t } from '../lib/words'
import type { Ref } from 'vue'
import type { Band } from '../audio'
import type { Sound } from '../audio/spells'
import { direct, flair } from '../motion/show'
import type { Cue } from '../motion/show'
import { BARE } from '../motion/moves'
import { POSE_S, specialLands } from '../play/duel'
import { find, run } from '../lib/files'
import { keep, recall } from '../lib/storage'
import type { Fighter } from '../lib/types'
import type { Arena } from './useArena'

const TOUCHABLE = 'button,a,label,select'

type Make = (ctx: AudioContext) => Band
let wait: Promise<Make | null> | null = null
/** The sound code is a file of its own, for those who want to hear something. */
function fetchBand(): Promise<Make | null> {
  if (import.meta.env.DEV) return (wait ??= import('../audio').then((m) => m.createBand))
  return (wait ??= run(find('sound')).then((ok) => {
    if (!ok) wait = null // the next click tries again
    return (window as { CompilerBenchSound?: Make }).CompilerBenchSound ?? null
  }))
}

/** Off until somebody asks for it. Nothing is loaded or created before that. */
export function useSound(arena: Arena, stage: Ref<number>) {
  const { bout, play: game, picks, entrances, announce } = arena
  const able = 'AudioContext' in window
  const on = ref(false)
  let ctx: AudioContext | null = null
  let band: Band | null = null

  /** The sounds these two could need. Making them takes a moment, so it happens before the bell. */
  const needs = (f: Fighter) => Object.values(f.moves).flatMap(({ fx }) => direct(fx, arena.data.effects.combos, [], 0)).map(({ name }): [Sound, number] => [`fx-${name}`, 0])
  const moves = () => picks.flatMap(needs)

  async function start() {
    // Made and woken before anything loads: some browsers only allow it during the click itself.
    const mine = (ctx ??= new AudioContext())
    void mine.resume()
    const make = await fetchBand()
    if (mine.state === 'closed') return
    if (!make) return silent()
    band ??= make(mine)
    if (!on.value) return
    void band.warm(moves())
    void play()
  }
  function silent() {
    on.value = false
    void ctx?.suspend()
    announce(t('sound.failed'), t('sound.failed.all'))
  }

  async function play() {
    const name = await band?.song(stage.value)
    if (!on.value || typeof name !== 'string') return
    if (name) announce(t('sound.playing'), name)
    else announce(t('sound.failed'), t('sound.failed.text'))
  }

  function toggle() {
    on.value = !on.value
    keep('sound', on.value ? 'on' : null)
    if (on.value) void start()
    else {
      band?.fight(false)
      void ctx?.suspend()
    }
  }

  // Browsers stay silent until the first click, so a remembered "on" waits for one.
  const waiting = new AbortController()
  function first(e: Event) {
    waiting.abort()
    if (on.value && !(e.target instanceof Element && e.target.closest('.sound'))) void start()
  }

  const live = () => (on.value ? band : null)
  const ping = (what: 'TICK' | 'KNOCK' | 'START' | 'SPECIAL') => { const e = live(); e?.play(e[what]) }
  const hidden = () => { if (on.value) void (document.hidden ? ctx?.suspend() : ctx?.resume()) }

  let under: Element | null = null
  function hover(e: PointerEvent) {
    const next = e.target instanceof Element ? e.target.closest(TOUCHABLE) : null
    if (next && next !== under && e.pointerType === 'mouse') ping('TICK')
    under = next
  }
  const click = (e: Event) => { if (e.target instanceof Element && e.target.closest(TOUCHABLE)) ping('KNOCK') }

  onMounted(() => {
    on.value = able && recall('sound') === 'on'
    if (on.value) {
      for (const kind of ['pointerdown', 'keydown']) document.addEventListener(kind, first, { signal: waiting.signal, capture: true })
      void fetchBand() // so it is there at that click
    }
    document.addEventListener('visibilitychange', hidden)
  })
  onBeforeUnmount(() => {
    deaf()
    waiting.abort()
    document.removeEventListener('visibilitychange', hidden)
    void ctx?.close()
  })

  watch(() => picks.map((f) => f.lang).join(), () => void live()?.warm(moves()))
  watch(stage, () => { if (live()) void play() })

  watch(() => [...entrances] as const, (now, before) => {
    const e = live()
    if (!e) return
    e.play(e.WALK_ON)
    e.introduce(picks[now[1] > before[1] && now[0] === before[0] ? 1 : 0].lang, 0.2)
  })

  watch(bout.status, (now) => {
    const e = live()
    if (!e) return
    e.fight(now === 'running')
    if (now !== 'done' || !bout.outcome.value) return
    const { winner } = bout.outcome.value
    e.play(winner === null ? e.NO_WINNER : e.WIN)
    e.duck(winner === null ? 0.6 : 0.25, winner === null ? 0.5 : 0.9)
    if (winner !== null) e.introduce(picks[winner].lang, 0.75, true)
  })

  watch(bout.played, () => {
    const e = live()
    const r = bout.round.value
    if (!e || !r) return
    const lands = bout.scene.value?.lands ?? []
    if (r.attacker === null) return e.play(e.defend(lands.map(({ ms, on, defense = 'block' }) => ({ at: ms / 1000, side: on ? 1 : -1, defense }))))
    const times = lands.map(({ ms }) => ms / 1000)
    const side = r.attacker ? 1 : -1
    e.play([...e.swing(side, r.scored, r.big, times), ...e.spells(bout.cues.value, side)])
    if (r.scored) e.duck(0.4, 0.14, Math.max(0, (times.at(-1) ?? 0.33) - 0.01))
  })
  for (const n of [0, 1] as const) watch(() => arena.lines[n], (line) => {
    const e = live()
    e?.speak(n, line ? e.babble(line, picks[n].lang, arena.balloons[n] ?? null) : [])
  })
  // The bell belongs to the word on the screen.
  watch(bout.splash, (word) => { if (word === t('splash.fight') || word === t('splash.spar')) ping('START') })
  watch(bout.cut, (now) => { if (now) ping('SPECIAL') })
  watch(bout.finales, (all) => void live()?.warm(all.flatMap((out): [Sound, number][] => (out ? [['ult-omen', 0], [`ult-${out.name}`, 0]] : []))))
  watch(bout.finale, (now) => { if (now) live()?.play([{ inst: 'ult-omen', vel: 0.8 }]) })
  watch(bout.struck, (now) => {
    const e = live()
    if (!now || !e || !bout.finale.value) return
    e.play([{ inst: `ult-${bout.finale.value.name}` }, { inst: 'boom', vel: 0.9 }])
    e.duck(0.25, 1.6)
  })

  const deaf = game.on((h) => {
    const e = live()
    if (!e) return
    const side = 'who' in h && h.who ? 1 : -1
    if (h.kind === 'fight') { e.play(e.START); e.fight(true) }
    if (h.kind === 'swing') e.play(e.WHOOSH(side))
    if (h.kind === 'jump') e.play(e.HOP(side))
    if (h.kind === 'land') e.play(e.STEP(side))
    if (h.kind === 'hit') e.play(e.smack(side, h.power, h.fells))
    if (h.kind === 'block' || h.kind === 'parry') e.play(e.defend([{ at: 0, side: -side, defense: h.kind }]))
    if (h.kind === 'special') {
      const cues = [...flair(h.clip), ...direct((h.move?.move ?? BARE).fx, arena.data.effects.combos, specialLands(h.clip), h.clip.ms)]
      e.play([...e.SPECIAL, ...e.spells(cues, side).map((s) => ({ ...s, at: (s.at ?? 0) + POSE_S }))])
    }
    if (h.kind !== 'over') return
    e.play(h.match ? e.WIN : e.NO_WINNER)
    e.duck(h.match ? 0.25 : 0.6, h.match ? 0.9 : 0.4)
    if (h.match && h.winner !== null) e.introduce(picks[h.winner].lang, 0.75, true)
  })
  watch(game.status, (now) => { if (now === 'off' || now === 'done') live()?.fight(false) })

  /** Somebody meets a fighter outside the ring, and makes it show a move. */
  const meet = (f: Fighter) => void live()?.warm(needs(f))
  function demo(f: Fighter, lands: number[], cues: Cue[]) {
    const e = live()
    if (!e) return
    const times = lands.map((ms) => ms / 1000)
    void e.warm(needs(f)).then(() => {
      e.play([...e.swing(1, true, true, times), ...e.spells(cues, 1)])
      e.duck(0.4, 0.14, Math.max(0, (times.at(-1) ?? 0.33) - 0.01))
    })
  }

  /** The chart on a language's page opens. The music makes room for it. */
  function radar() {
    live()?.radar()
  }

  return { able, on, toggle, hover, click, meet, demo, radar }
}
