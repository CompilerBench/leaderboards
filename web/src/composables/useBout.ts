import { computed, reactive, ref, shallowRef } from 'vue'
import { billing, stage } from '../lib/bout'
import type { Bout, Round } from '../lib/bout'
import { BARE, clash, hit, perform, POSES } from '../motion/moves'
import type { Scene } from '../motion/moves'
import { direct, flair } from '../motion/show'
import type { Cue } from '../motion/show'
import { breakout, lights, plan, STRIKE_MS } from '../motion/ultimate'
import type { Breakout } from '../motion/ultimate'
import { defeat, victory } from '../lib/showtime'
import { calm } from '../lib/storage'
import type { ArenaData, Corner, Fighter } from '../lib/types'
import { wait } from '../motion/clip'
import { t } from '../lib/words'

export const READY_MS = 1300
export const GO_MS = 700
export const CUT_MS = 1700
/** Time to read the comeback after the moving stops. */
const TALK_MS = 700
const SPLASH_MS = 1700

/** What one round looks like: who moves how, and the effects that go with it. */
export function swing(r: Round, combos: Record<string, string>): { scene: Scene; cues: Cue[] } {
  // A normal attack gets the name of the move and a little light. The close-up and the fireworks are for big wins, and for showing off in sparring.
  const move = r.scored && !r.big ? null : (r.special?.move ?? (r.big ? BARE : null))
  const scene = r.attacker === null ? clash() : hit(r.attacker, move?.script ?? null, r.power)
  const lines = (fx: string[]) => direct(fx, combos, scene.lands.map((l) => l.ms), scene.ms)
  // Under every big win lies the same thunder, so that it always beats a normal attack.
  const under = r.big ? (move === BARE ? [] : BARE.fx) : r.scored ? lights(r.power) : []
  return { scene, cues: [...lines(under), ...(r.attacker === null ? [] : flair(scene.clips[r.attacker])), ...(move ? lines(move.fx) : [])] }
}

/** Plays a bout that is already decided, one round at a time. */
export function useBout(data: ArenaData, picks: [Fighter, Fighter]) {
  const bout = shallowRef<Bout | null>(null)
  /** Rounds shown so far. */
  const played = ref(0)
  /** Rounds whose blow has landed. */
  const landed = ref(0)
  const status = ref<'idle' | 'running' | 'done'>('idle')
  /** The huge word across the ring. */
  const splash = ref('')
  /** The round being announced by the special move banner, before anybody swings. */
  const cut = shallowRef<Round | null>(null)
  /** What everybody does this round. Drawn fresh each time; the result was settled before it. */
  const scene = shallowRef<Scene | null>(null)
  /** The effects that go with it. */
  const cues = shallowRef<Cue[]>([])
  /** Which big win breaks out of the ring, if any, and how. Drawn before the bell, so that the page can get ready. */
  const finales = shallowRef<(Breakout | null)[]>([])
  /** The ultimate that is on right now: which one, whom it hits, and how long until it lands. */
  const finale = shallowRef<Breakout & { on: Corner; wait: number } | null>(null)
  /** It has landed. */
  const struck = ref(false)
  const styles = reactive({ win: 'flex', ko: 'flat' })
  let timer = 0
  let wipe = 0
  let hurt = 0

  const seen = computed(() => bout.value?.rounds.slice(0, played.value) ?? [])
  const round = computed(() => (status.value === 'running' ? (seen.value.at(-1) ?? null) : null))
  /** The axis being judged. Sparring judges nothing. */
  const axis = computed(() => (bout.value?.sparring ? null : (round.value?.axis ?? null)))
  const rounds = computed(() => bout.value?.rounds ?? [])
  const sparring = computed(() => bout.value?.sparring ?? false)
  const outcome = computed(() => (status.value === 'done' ? (bout.value?.outcome ?? null) : null))
  /** Until the blow lands, the screen only says what the round is about. */
  const pending = computed(() => (axis.value !== null && landed.value < played.value ? { head: round.value!.head, line: t(`axis.${data.axes[axis.value]!.id}`) } : null))
  const call = computed(() => outcome.value ?? pending.value ?? round.value ?? { head: 'VS', line: billing(picks).line })
  const log = computed(() => {
    if (!bout.value) return [billing(picks).log]
    return [bout.value.intro, ...seen.value.slice(0, landed.value).map((r) => r.log), ...(outcome.value ? [outcome.value.log] : [])]
  })
  /** Winner of each axis so far. */
  const wins = computed(() => new Map(seen.value.slice(0, landed.value).filter((r) => r.scored).map((r) => [r.axis, r.attacker as Corner])))
  /** Life left. It drops when a blow lands, not when the round starts. Sparring costs nobody anything. */
  const life = computed<[number, number]>(() => bout.value?.life[landed.value] ?? [100, 100])

  function pose(corner: Corner): 'win' | 'ko' | null {
    const winner = outcome.value?.winner ?? null
    if (winner === null) return null
    return winner === corner ? 'win' : 'ko'
  }

  function calmDown() {
    finale.value = null
    struck.value = false
  }

  function reset() {
    calmDown()
    window.clearTimeout(timer)
    window.clearTimeout(wipe)
    window.clearTimeout(hurt)
    landed.value = 0
    bout.value = null
    cut.value = null
    scene.value = null
    cues.value = []
    splash.value = ''
    played.value = 0
    status.value = 'idle'
  }

  function finish() {
    calmDown()
    window.clearTimeout(timer)
    window.clearTimeout(hurt)
    const winner = bout.value?.outcome.winner ?? null
    if (winner !== null) {
      styles.win = victory(data, picks[winner])
      styles.ko = defeat(data, picks[winner ? 0 : 1])
    }
    cut.value = null
    played.value = landed.value = bout.value?.rounds.length ?? 0
    status.value = 'done'
    if (calm()) return
    splash.value = winner === null ? (bout.value?.outcome.head ?? '') : bout.value?.outcome.knockout ? t('splash.ko') : t('splash.winner')
    wipe = window.setTimeout(() => { splash.value = '' }, SPLASH_MS)
  }

  function step() {
    const next = bout.value?.rounds[played.value]
    splash.value = ''
    if (!next) return finish()
    const out = next.attacker === null ? null : (finales.value[played.value] ?? null)
    if (next.big && cut.value !== next) {
      calmDown()
      cut.value = next
      if (out) finale.value = { ...out, on: next.attacker ? 0 : 1, wait: CUT_MS + 450 }
      const pose = perform(POSES[Math.floor(Math.random() * POSES.length)]!)
      cues.value = []
      scene.value = { clips: next.attacker ? [wait(0), pose] : [pose, wait(0)], lands: [], ms: CUT_MS }
      timer = window.setTimeout(step, CUT_MS)
      return
    }
    cut.value = null
    if (!out) calmDown()
    const { scene: now, cues: lit } = swing(next, data.effects.combos)
    cues.value = lit
    scene.value = now
    played.value += 1
    const last = now.lands.at(-1)?.ms ?? 300
    hurt = window.setTimeout(() => {
      landed.value = played.value
      if (out) struck.value = true
    }, last)
    // Nobody swings again before the page stands still.
    timer = window.setTimeout(step, Math.max(now.ms + TALK_MS, out ? last + STRIKE_MS + 250 : 0))
  }

  /** Starts a bout, or jumps to the end of the one that is running. */
  function fight() {
    if (status.value === 'running') return finish()
    reset()
    bout.value = stage(data, picks)
    const out = plan(bout.value.rounds.map((r) => (r.big ? r.power : 0)))
    finales.value = bout.value.rounds.map((r, i) => (i === out ? breakout(r.special?.move ?? BARE, data.effects.combos) : null))
    if (calm()) return finish()
    status.value = 'running'
    splash.value = t('splash.ready')
    timer = window.setTimeout(() => {
      splash.value = bout.value?.sparring ? t('splash.spar') : t('splash.fight')
      timer = window.setTimeout(step, GO_MS)
    }, READY_MS)
  }

  return { status, rounds, sparring, played, round, axis, outcome, call, log, wins, landed, life, splash, cut, scene, cues, finales, finale, struck, styles, pose, reset, fight }
}
