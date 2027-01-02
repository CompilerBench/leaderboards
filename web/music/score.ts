import type { Track } from '../src/audio/tracks'
import type { Player } from './band'

export interface Note {
  /** Steps from the start of the bar. */
  at: number
  inst: Player
  midi: number
  /** Steps held. Struck instruments ignore it. */
  len: number
  vel: number
  /** Only while a bout is running. */
  hot?: boolean
}

export interface Song extends Track {
  /** 0 is straight. 0.2 pushes every second step late by a fifth of a step. */
  swing: number
  room: { secs: number; bright: number }
  /** Turns the whole song up, for one that comes out quieter than the others. */
  loud?: number
  /** How far everything but the drums ducks under the kick in this bar, from 0 to 1. */
  pump?: (n: number) => number
  bar: (n: number) => Note[]
}

const LETTERS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
export function midi(name: string): number {
  const [, letter = '', bend = '', octave = ''] = /^([A-G])([#b]?)(\d)$/.exec(name) ?? []
  if (!letter) throw new Error(`not a note: ${name}`)
  return LETTERS[letter]! + (bend === '#' ? 1 : bend === 'b' ? -1 : 0) + 12 * (Number(octave) + 1)
}

/** "E4:3 .:1 G4+B4:2" is an E for three steps, a rest, then two notes together. */
export function line(inst: Player, text: string, vel = 0.8, from = 0, names: Record<string, number> = {}): Note[] {
  const out: Note[] = []
  let at = from
  for (const word of text.trim().split(/\s+/)) {
    const [what = '', len = '1'] = word.split(':')
    if (what !== '.') for (const name of what.split('+')) out.push({ at, inst, midi: names[name] ?? midi(name), len: Number(len), vel })
    at += Number(len)
  }
  return out
}

const LOUD: Record<string, number> = { X: 1, x: 0.7, o: 0.32 }
/** "X..x..o." is loud, normal and ghost hits. Each hit uses the next take, so rolls do not sound pasted. */
export function hits(inst: Player, pattern: string, vel = 1, note = 0): Note[] {
  return [...pattern].flatMap((c, at) => (LOUD[c] ? [{ at, inst, midi: note || at, len: 1, vel: LOUD[c]! * vel }] : []))
}

export const chord = (inst: Player, notes: number[], pattern: string, len: number, vel = 0.7): Note[] =>
  notes.flatMap((n) => hits(inst, pattern, vel, n).map((x) => ({ ...x, len })))

/** The same notes, but only during a bout. */
export const hot = (notes: Note[]): Note[] => notes.map((n) => ({ ...n, hot: true }))
export const up = (notes: Note[], by: number): Note[] => notes.map((n) => ({ ...n, midi: n.midi + by }))
