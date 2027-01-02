import { computed, reactive, ref, shallowRef } from 'vue'
import type { Arena } from '../src/composables/useArena'
import type { Outcome, Round } from '../src/lib/bout'
import type { Corner } from '../src/lib/types'
import { wait } from '../src/motion/clip'
import type { Scene } from '../src/motion/moves'
import { tempo } from '../src/motion/puppet'
import type { Cue } from '../src/motion/show'
import { STRIKE_MS } from '../src/motion/ultimate'
import type { Breakout } from '../src/motion/ultimate'
import { CUT_MS } from './acts'
import type { Act } from './acts'

/** Stands in for a fight: the same outside as useBout, but it plays one thing at a time, whatever it is given. */
export function createStand(arena: Arena) {
  const status = ref<'idle' | 'running' | 'done'>('idle')
  const now = shallowRef<Round | null>(null)
  const [played, landed] = [ref(0), ref(0)]
  const [splash, struck] = [ref(''), ref(false)]
  const cut = shallowRef<Round | null>(null)
  const scene = shallowRef<Scene | null>(null)
  const cues = shallowRef<Cue[]>([])
  const finales = shallowRef<(Breakout | null)[]>([])
  const finale = shallowRef<Breakout & { on: Corner; wait: number } | null>(null)
  const ended = shallowRef<Outcome | null>(null)
  const styles = reactive({ win: 'flex', ko: 'flat' })
  const speed = ref(1)
  /** Straight to the blow, without the close-up. */
  const quick = ref(false)
  let timers: number[] = []
  const later = (ms: number, act: () => void) => { timers.push(window.setTimeout(act, ms / speed.value)) }

  function reset() {
    for (const id of timers) window.clearTimeout(id)
    timers = []
    finale.value = cut.value = scene.value = now.value = ended.value = null
    cues.value = []
    struck.value = false
    status.value = 'idle'
  }

  /** Plays it and calls `then` when everybody stands still again. */
  function show(act: Act, then: () => void) {
    reset()
    // The stage has to hear that the last one is over.
    later(40, () => {
      if (act.kind === 'walk') {
        arena.walks[0] = act.name
        arena.entrances[0] += 1
        return later(1800, then)
      }
      if (act.kind !== 'swing') {
        styles[act.kind] = act.name
        ended.value = { winner: act.kind === 'win' ? 0 : 1, knockout: false, head: act.name, line: '', log: '' }
        status.value = 'done'
        return later(4200, then)
      }
      const { round, finale: out } = act
      const pose = quick.value ? undefined : act.pose
      finales.value = out ? [out] : []
      status.value = 'running'
      now.value = round
      if (out) finale.value = { ...out, on: 1, wait: CUT_MS + 450 }
      if (pose) {
        cut.value = round
        scene.value = { clips: [pose, wait(0)], lands: [], ms: CUT_MS }
      }
      later(pose ? CUT_MS : 0, () => {
        const last = act.scene.lands.at(-1)?.ms ?? 300
        cut.value = null
        cues.value = act.cues
        scene.value = act.scene
        played.value += 1
        // The stage sets its own pace when a fight starts.
        tempo.speed = speed.value
        later(last, () => { landed.value = played.value; struck.value = !!out })
        later(Math.max(act.scene.ms + 500, out ? last + STRIKE_MS + 250 : 0), then)
      })
    })
  }

  const call = computed(() => ({ head: now.value?.head || ended.value?.head || 'Review', line: now.value?.line ?? '' }))
  const bout: Arena['bout'] = {
    status, played, landed, splash, cut, scene, cues, finales, finale, struck, styles, call,
    round: computed(() => now.value),
    rounds: computed(() => (now.value ? [now.value] : [])),
    sparring: computed(() => false),
    axis: computed(() => null),
    outcome: computed(() => (status.value === 'done' ? ended.value : null)),
    log: computed(() => []),
    wins: computed(() => new Map()),
    life: computed<[number, number]>(() => [100, 100]),
    pose: (n: Corner) => (status.value === 'done' && ended.value ? (ended.value.winner === n ? 'win' : 'ko') : null),
    reset, fight: () => {},
  }
  return { bout, show, speed, quick }
}
