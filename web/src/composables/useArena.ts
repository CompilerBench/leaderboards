import { computed, inject, reactive, ref, shallowReactive, watch } from 'vue'
import type { InjectionKey } from 'vue'
import { here, link } from '../lib/address'
import { find as seek, load, other, team } from '../lib/arena'
import { isHex, kits } from '../lib/color'
import { entrance } from '../lib/showtime'
import { calm, keep, recall } from '../lib/storage'
import type { Balloon, Corner, Fighter, RawData } from '../lib/types'
import { tongue } from '../lib/words'
import { useBout } from './useBout'
import { usePlay } from './usePlay'

export type Arena = ReturnType<typeof createArena>
export const ArenaKey: InjectionKey<Arena> = Symbol('arena')

export function useArena(): Arena {
  const arena = inject(ArenaKey)
  if (!arena) throw new Error('useArena needs an arena provided above it')
  return arena
}

/** How long both stand there, ready, before character select closes. */
const READY_MS = 900

/** Takes one out of the list, at random. */
const draw = <T>(list: T[]) => list.splice(Math.floor(Math.random() * list.length), 1)[0]

/** Everything the page knows: who is in, who is picked, their colours, and the running bout. */
export function createArena(raw: RawData) {
  const data = reactive(load(raw))
  const find = (id: string | null) => seek(data, id)
  // Whoever a link names, or who was here before the page was loaded again. Everybody else meets two languages at random, with numbers if there are enough of those.
  const asked = new URLSearchParams(window.location.search)
  const before = (window.history.state as { picks?: string[] } | null)?.picks ?? []
  const named = [find(asked.get('p1') ?? before[0] ?? null), find(asked.get('p2') ?? before[1] ?? null)]
  const free = data.fighters.filter((f) => !named.some((g) => g?.lang === f.lang))
  const pool = [free.filter((f) => f.loads), free].find((some) => some.length > 1) ?? [...data.fighters]
  const picks = reactive(named.map((f) => f ?? draw(pool) ?? data.fighters[0]!)) as [Fighter, Fighter]
  /** Whoever a click would swap. They stand in the lit ring. */
  const corner = ref<Corner>(0)
  /** Set while character select is open: whom each corner looks at, and who is sure. The ring only hears about it once everybody is. */
  const picking = ref<{ both: boolean; pair: [Fighter, Fighter]; ready: [boolean, boolean] } | null>(null)
  let closing = 0
  /** Counts walk-ons per corner, so the same fighter can walk on twice. */
  const entrances = reactive<[number, number]>([0, 0])
  /** How each corner walks on. */
  const walks = reactive<[string, string]>(['drop', 'drop'])
  /** What each corner is saying, and the balloon around it. */
  const lines = reactive<[string, string]>(['', ''])
  const balloons = shallowReactive<(Balloon | null)[]>([null, null])
  const hotAxis = ref<number | null>(null)
  /** Set when somebody pressed Fight on another page. The ring starts it as soon as both walked on. */
  const eager = ref(false)
  const toast = ref<{ title: string; text: string } | null>(null)
  const colors = computed(() => kits(picks[0].color, picks[1].color))
  const bout = useBout(data, picks)
  const play = usePlay(picks, bout)
  let hide = 0
  /** Somebody or some link picked these two. Loading a page without names draws again. */
  let chosen = named.some(Boolean)
  const remind = () => { if (chosen) remember() }

  function announce(title: string, text: string) {
    toast.value = { title, text }
    window.clearTimeout(hide)
    hide = window.setTimeout(() => { toast.value = null }, 3200)
  }

  /** Loading the page again keeps these two. The address stays short, and only a link somebody shares names them. */
  function remember() {
    chosen = true
    if (here().page !== 'arena') return
    const url = new URL(window.location.href)
    url.searchParams.delete('p1')
    url.searchParams.delete('p2')
    try {
      window.history.replaceState({ picks: picks.map((f) => f.id) }, '', url)
    } catch { /* file:// pages may refuse */ }
  }
  remind()
  /** A link to these two. */
  function invite() {
    const url = new URL(link('arena'), window.location.href)
    picks.forEach((f, i) => url.searchParams.set(`p${i + 1}`, f.id))
    return url.href
  }

  function seat(one: Fighter, two: Fighter) {
    cancel()
    picks[0] = one
    picks[1] = two
    play.quit()
    bout.reset()
    remember()
  }

  function enter(at: Corner) {
    walks[at] = entrance(data, picks[at])
    entrances[at] += 1
  }

  /** Put the gloves down. Both walk on again, ready for a real one. */
  function leave() {
    play.quit()
    enter(0)
    enter(1)
  }

  /** Opens character select, for one corner or for both. */
  function select(from: Corner = 0, both = true) {
    if (picking.value) return
    corner.value = from
    play.quit()
    bout.reset()
    picking.value = { both, pair: [...picks], ready: [!both && from === 1, !both && from === 0] }
  }
  const done = () => !!picking.value?.ready.every(Boolean)

  /** Whoever is pointed at introduces itself. The ring does not change yet. */
  function aim(f: Fighter) {
    if (picking.value && !done() && picking.value.pair[corner.value].lang !== f.lang) picking.value.pair[corner.value] = f
  }

  /** This corner is sure. Then it is the other one's turn. After the last one it closes by itself, a beat later, so you see who you got. */
  function choose(f: Fighter) {
    if (!picking.value || done()) return
    aim(f)
    picking.value.ready[corner.value] = true
    if (done()) closing = window.setTimeout(settle, calm() ? 0 : READY_MS)
    else corner.value = other(corner.value)
  }

  /** Both are sure. Whoever is new walks on. */
  function settle() {
    if (!picking.value) return
    const { pair } = picking.value
    const fresh = ([0, 1] as const).filter((n) => pair[n].id !== picks[n].id)
    seat(...pair)
    fresh.forEach(enter)
  }

  /** One step back: first the other corner's choice, then the door. */
  function back() {
    if (done()) return
    if (picking.value?.both && corner.value === 1) {
      picking.value.ready[0] = false
      corner.value = 0
    } else cancel()
  }

  /** It closes and nothing happened. */
  function cancel() {
    window.clearTimeout(closing)
    picking.value = null
  }

  /** The same fighter, dressed differently. Nobody has to walk in again. */
  function dress(at: Corner, f: Fighter) {
    seat(at === 0 ? f : picks[0], at === 1 ? f : picks[1])
  }

  function shuffle() {
    const pool = [...data.fighters]
    const next = () => { const f = draw(pool); return f && draw([...team(data, f)]) }
    seat(next() ?? picks[0], next() ?? picks[1])
    enter(0)
    enter(1)
  }

  function saveColors() {
    const changed = data.fighters.filter((f) => f.color !== f.own).map((f) => [f.lang, f.color])
    keep('colours', changed.length ? JSON.stringify(Object.fromEntries(changed)) : null)
  }

  function recolor(f: Fighter, hex: string) {
    if (!isHex(hex)) return
    for (const g of team(data, f)) g.color = hex.toLowerCase()
    saveColors()
  }

  // The colours the visitor chose earlier.
  try {
    for (const [id, hex] of Object.entries(JSON.parse(recall('colours') ?? '{}') as Record<string, unknown>)) {
      if (typeof hex === 'string' && isHex(hex)) for (const f of data.skins) if (f.lang === id) f.color = hex.toLowerCase()
    }
  } catch { /* not ours */ }

  // The bell ends the picking. Whoever stands there now fights.
  watch(() => bout.status.value !== 'idle' || play.status.value !== 'off', (busy) => { if (busy) cancel() })

  // A bout is told in the language it was fought in.
  watch(tongue, bout.reset)

  return { data, dress, picks, corner, picking, select, aim, choose, back, cancel, lines, balloons, entrances, walks, enter, hotAxis, eager, toast, colors, bout, play, leave, announce, remember, remind, invite, seat, shuffle, recolor }
}
