import { CUT_MS, swing } from '../src/composables/useBout'
import { specials } from '../src/lib/bout'
import type { Round } from '../src/lib/bout'
import type { ArenaData, Fighter } from '../src/lib/types'
import { seq, wait } from '../src/motion/clip'
import type { Clip } from '../src/motion/clip'
import { BARE, DEFEATS, ENTRANCES, GROUPS, KIN, POSES, VICTORIES, clash, perform, trade } from '../src/motion/moves'
import type { Defense, Scene } from '../src/motion/moves'
import { EFFECTS, direct, flair } from '../src/motion/show'
import type { Cue } from '../src/motion/show'
import { ULTIMATES, breakout } from '../src/motion/ultimate'
import type { Breakout } from '../src/motion/ultimate'

/** What happens when somebody presses a name. Everything is made again each time, so luck shows too. */
export type Act =
  | { kind: 'swing'; round: Round; scene: Scene; cues: Cue[]; pose?: Clip; finale?: Breakout }
  | { kind: 'walk' | 'win' | 'ko'; name: string }
export interface Item { id: string; name: string; note: string; fresh: boolean; act: () => Act }
export interface Section { title: string; about: string; items: Item[] }

const round = (more: Partial<Round>): Round => ({ axis: 0, attacker: 0, scored: true, special: null, margin: '', power: 0.25, big: false, head: '', line: '', log: '', ...more })
/** Exactly this script: no relatives, no luck. */
const exact = (script: string) => perform(script, Math.random, true)
const FRESH = new Set([
  ...Object.values(KIN).flat(),
  ...'timber bobble accordion topspin splits rattled yawn dustoff toetap shadowbox airguitar squats'.split(' '),
  ...'warp aurora disco petals fog pixel peel melt dent'.split(' '),
  ...'cartwheelin moonwalkin surf jackinbox spindown unfold robot floss shredder backflips nap barbell balloon sulk drain snore'.split(' '),
])
/** What has to go around a word so that it makes sense. */
const AROUND: Record<string, (name: string) => string> = {
  windup: (w) => `${w} dash jab hopback`, approach: (w) => `${w} jab hopback`, strike: (w) => `dash ${w} hopback`, cast: (w) => w, exit: (w) => `dash jab ${w}`, idle: (w) => w,
}
const ABOUT: Record<string, string> = {
  windup: 'before the blow', approach: 'getting there', strike: 'the blow, from close by', cast: 'the blow, from a distance', exit: 'getting back', defend: 'the other one dodges or blocks', hurt: 'the other one takes it', idle: 'waiting',
}

/** One plays `mine`, and the other one answers at the moment the blow lands. */
function scene(mine: Clip, answer: Clip | null, defense?: Defense): Scene {
  if (!defense && mine.lands.length) return trade(mine, answer ?? exact('reel'))
  const lands = mine.lands.map((ms) => ({ ms, on: 1 as const, clean: !defense, ...(defense && { defense }) }))
  const at = Math.max(0, (defense ? (mine.lands[0] ?? 0) - 120 : (mine.take?.at ?? mine.lands.at(-1) ?? 0)))
  const reply = mine.take?.clip ?? answer
  const other = reply && lands.length ? seq(wait(at), reply) : wait(0)
  return { clips: [mine, other], lands, ms: Math.max(mine.ms, other.ms) }
}

function body(group: string, name: string): Act {
  const victim = group === 'defend' || group === 'hurt'
  const mine = exact(victim ? 'dash hook hopback' : AROUND[group]!(name))
  const now = scene(mine, exact(victim ? name : 'reel'), group === 'defend' ? name as Defense : undefined)
  return { kind: 'swing', round: round({ head: name }), scene: now, cues: flair(mine) }
}

function effect(line: string, role: string, combos: Record<string, string>): Act {
  const mine = exact(role === 'travel' ? 'aim' : role === 'windup' ? 'inhale dash hook hopback' : 'dash hook hopback')
  const now = scene(mine, exact('reel'))
  return { kind: 'swing', round: round({ head: line }), scene: now, cues: direct([line], combos, mine.lands, mine.ms) }
}

/** A round as the fight itself would show it. */
function real(r: Round, combos: Record<string, string>, out = false): Act {
  return { kind: 'swing', round: r, ...swing(r, combos), ...(r.big && { pose: perform(POSES[Math.floor(Math.random() * POSES.length)]!) }), ...(out && { finale: breakout(r.special?.move ?? BARE, combos) }) }
}

/** Everything there is to look at. `me` is who shows their own special moves. */
export function sections(data: ArenaData, me: Fighter): Section[] {
  const { combos } = data.effects
  const own = specials(me)
  const any = () => own[Math.floor(Math.random() * own.length)] ?? null
  const scripts = data.fighters.flatMap((f) => Object.values(f.moves))
  const uses = (word: string, where: 'script' | 'fx') => scripts.filter((m) => new RegExp(`(^|[^\\w$@=])${word}(?![\\w=])`).test([m[where]].flat().join(' '))).length
  const item = (section: string, name: string, note: string, act: () => Act, fresh = false): Item => ({ id: `${section}/${name}`, name, note, fresh, act })

  return [
    { title: 'Attacks', about: 'the four kinds, as a fight shows them', items: [
      item('attack', 'normal', 'about 39% of rounds', () => real(round({ margin: '1.2×', power: 0.2, special: any(), head: 'Normal' }), combos)),
      item('attack', 'normal with light', 'about 28%', () => real(round({ margin: '1.7×', power: 0.56, special: any(), head: 'Normal with light' }), combos)),
      item('attack', 'nobody wins', 'a draw', () => { const now = clash(); return { kind: 'swing', round: round({ attacker: null, scored: false, power: 0, head: 'Draw' }), scene: now, cues: [] } }),
      item('attack', 'big win', 'about 22%', () => real(round({ margin: '5.6×', power: 0.94, big: true, special: any(), head: 'Big win' }), combos)),
    ] },
    { title: 'Breaks out of the ring', about: 'about 11%, once per fight. Any move that does this, and a different one each time', items: ULTIMATES.map((name) => {
      const some = data.fighters.flatMap((f) => specials(f)).filter((s) => breakout(s.move, combos).name === name)
      return item('breakout', name, `${some.length} special moves do this`, () => { const s = some[Math.floor(Math.random() * some.length)] ?? null; return real(round({ margin: '38×', power: 0.99, big: true, special: s, head: s?.name ?? name }), combos, true) }, FRESH.has(name))
    }) },
    { title: `Breakouts of ${me.name}`, about: 'its own moves', items: own.map((s) => item(`breakout ${me.lang}`, s.name, `${breakout(s.move, combos).name}: ${s.move.script} · ${s.move.fx.join(' · ')}`, () => real(round({ margin: '38×', power: 0.99, big: true, special: s, head: s.name }), combos, true))) },
    { title: `Special moves of ${me.name}`, about: 'as a big win', items: own.map((s) => item(`special ${me.lang}`, s.name, s.move.script, () => real(round({ margin: '5.6×', power: 0.94, big: true, special: s, head: s.name }), combos))) },
    ...Object.entries(GROUPS).map(([group, words]): Section => ({
      title: group, about: ABOUT[group] ?? '',
      items: Object.keys(words).map((name) => item(group, name, `named by ${uses(name, 'script')} special moves`, () => body(group, name), FRESH.has(name))),
    })),
    ...(['windup', 'travel', 'payoff', 'mood'] as const).map((role): Section => ({
      title: `Effects: ${role}`, about: { windup: 'before the blow', travel: 'on its way', payoff: 'where it lands', mood: 'all around' }[role],
      items: Object.entries(EFFECTS).filter(([, e]) => e.role === role).map(([name]) => item('effect', name, `named by ${uses(name, 'fx')} special moves`, () => effect(name, role, combos), FRESH.has(name))),
    })),
    { title: 'Combos', about: 'effects that go together', items: Object.entries(combos).map(([name, line]) => item('combo', `$${name}`, line, () => effect(`$${name}`, 'payoff', combos))) },
    { title: 'Walking on', about: '', items: Object.keys(ENTRANCES).map((name) => item('entrance', name, '', () => ({ kind: 'walk', name }), FRESH.has(name))) },
    { title: 'Winning', about: '', items: Object.keys(VICTORIES).map((name) => item('victory', name, '', () => ({ kind: 'win', name }), FRESH.has(name))) },
    { title: 'Losing', about: '', items: Object.keys(DEFEATS).map((name) => item('defeat', name, '', () => ({ kind: 'ko', name }), FRESH.has(name))) },
  ].filter((s) => s.items.length)
}
export { CUT_MS }
