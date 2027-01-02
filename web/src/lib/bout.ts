import { called, counts, headline, isBlank, margin, other, verdict } from './arena'
import { match, points } from './score'
import type { ArenaData, Corner, Fighter, Move } from './types'
import { say, t } from './words'

type Dice = () => number
export interface Special { id: string; move: Move; name: string; feature: string }
export interface Round {
  axis: number
  /** Who swings. Null when the round goes to nobody. */
  attacker: Corner | null
  /** True only when the attacker won the round on numbers. */
  scored: boolean
  /** The move whose name goes up. Only a big win gets the whole show. It has nothing to do with the stat. */
  special: Special | null
  margin: string
  /** How hard it lands on screen, 0 to 1. It grows with the measured margin. */
  power: number
  /** Among the widest third of all rounds. That is worth stopping the show for. */
  big: boolean
  head: string
  line: string
  log: string
}

export interface Outcome { winner: Corner | null; knockout: boolean; head: string; line: string; log: string }
/** `life` is both bars before the first round and after every round. */
export interface Bout { sparring: boolean; intro: string; rounds: Round[]; life: [number, number][]; outcome: Outcome }

const named = (lang: string, id: string, move: Move): Special => ({ id, move, name: say(`move.${lang}.${id}`, move.name), feature: say(`move.${lang}.${id}.feature`, move.feature) })
/** Everything a language can do. */
export const specials = ({ lang, moves }: Fighter) => Object.entries(moves).map(([id, move]) => named(lang, id, move))

/**
 * The whole fight, decided up front from the evidence.
 * Moves are drawn by lot and only choose the animation. They are read after the verdict, never before it.
 */
export function stage(data: ArenaData, picks: readonly [Fighter, Fighter], roll: Dice = Math.random): Bout {
  const sparring = picks.some(isBlank)
  const result = sparring ? null : match(data, picks[0], picks[1])
  const tally = { wins: [0, 0], close: 0 }
  const bags: string[][] = [[], []]

  /** Any of its moves, but none twice before all of them had a turn. */
  function draw(corner: Corner): Special | null {
    const { moves, lang } = picks[corner]
    if (!bags[corner]!.length) bags[corner] = Object.keys(moves)
    const id = bags[corner]!.splice(Math.floor(roll() * bags[corner]!.length), 1)[0]
    if (id === undefined) return null
    return named(lang, id, moves[id]!)
  }

  const [one, two] = [called(picks[0], picks[1]), called(picks[1], picks[0])]
  const name = (corner: Corner) => (corner ? two : one)
  const rounds = data.axes.map(({ id }, axis): Round => {
    const still = { axis, attacker: null, scored: false, special: null, margin: '', power: 0, big: false }
    if (sparring) {
      // Turns alternate so nobody can look like the winner.
      const attacker = (axis % 2) as Corner
      const special = draw(attacker)
      const words = { name: name(attacker), move: special?.name ?? '' }
      return {
        ...still, special, attacker, power: 0.3, head: t('bout.sparring'),
        line: t(special ? 'bout.sparring.line' : 'bout.sparring.swing', words),
        log: t(special ? 'bout.sparring.log' : 'bout.sparring.log.swing', words),
      }
    }
    const v = verdict(data, picks[0], picks[1], axis)
    const words = { n: axis + 1, axis: t(`axis.${id}`) }
    const head = t('round', words)
    if (v === '=') {
      const blank = picks.some((f) => f.loads![axis] === null)
      tally.close += Number(!blank)
      return { ...still, head, line: t(blank ? 'bout.unmeasured' : 'bout.close', words), log: t(blank ? 'bout.unmeasured.log' : 'bout.close.log', words) }
    }
    const attacker: Corner = v === 'a' ? 0 : 1
    const [mine, theirs] = [picks[attacker], picks[other(attacker)]]
    const lead = margin(mine, theirs, axis)
    // How far apart they are, whatever the round was worth: 0 is level, 1 is where big wins begin.
    const share = points(mine.loads![axis]!, theirs.loads![axis]!)
    const big = data.big !== null && share >= data.big
    const gap = (share - 50) / ((data.big ?? 100) - 50)
    const special = draw(attacker)
    const line = t(`axis.${id}.win`, { times: lead })
    tally.wins[attacker]! += 1
    return {
      ...still, special, attacker, scored: true, big, head: big ? t('round.big') : head, line, margin: lead,
      // The bigger the multiple, the harder the blow: a tap, then a punch with some light, then the big ones.
      power: big ? 0.8 + (share - 50) * 0.004 : gap >= 0.46 ? 0.56 : 0.15 + gap * 0.2,
      log: [t(special ? 'bout.hit.log.move' : 'bout.hit.log', {
        ...words, name: name(attacker), move: special?.name ?? '', win: line, mine: headline(data, mine, axis), theirs: headline(data, theirs, axis),
      }), counts(data, axis, mine, theirs)].filter(Boolean).join(' '),
    }
  })
  return { sparring, intro: t(sparring ? 'bout.sparring.intro' : 'bout.intro'), rounds, life: result?.life ?? [], outcome: decide() }

  function decide(): Outcome {
    if (!result) return { winner: null, knockout: false, head: t('bout.nocontest'), line: t('bout.nocontest.line'), log: t('bout.nocontest.log') }
    const { winner } = result
    const head = winner === null ? t('bout.draw') : t('bout.wins', { name: name(winner) })
    // Rounded so the two always add up to 100.
    const mine = Math.round(winner === 1 ? 100 - result.score : result.score)
    const [won, lost] = winner === 1 ? tally.wins.toReversed() : tally.wins
    const words = { head, mine, theirs: 100 - mine, won: won!, lost: lost!, close: tally.close }
    return { winner, knockout: result.knockout, head, line: t(tally.close ? 'bout.score.close' : 'bout.score', words), log: t('bout.over.log', words) }
  }
}

/** What the screen says before anybody swings. */
export function billing(picks: readonly [Fighter, Fighter]): { line: string; log: string } {
  const blank = picks.filter(isBlank)
  if (blank.length) return { line: t('bout.blank'), log: t('bout.blank.log', { names: blank.map((f) => f.name).join(', ') }) }
  return { line: t('bout.versus'), log: t('bout.versus.log', { one: called(picks[0], picks[1]), two: called(picks[1], picks[0]) }) }
}
