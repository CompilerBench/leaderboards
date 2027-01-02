import type { Name } from './instruments'

/** What the page needs to know about a finished recording. music/ has the notes. */
export interface Track {
  name: string
  file: string
  bpm: number
  /** Steps per beat and per bar. */
  beat: number
  steps: number
  bars: number
  /** The bar a bout jumps to: the loudest part. */
  climax: number
  /** The notes a fighter's own tune may use here, low to high, and who may play it. */
  scale: number[]
  leads: Name[]
}

export const stepTime = (t: Track) => 60 / t.bpm / t.beat
export const length = (t: Track) => stepTime(t) * t.steps * t.bars
/** Recordings carry this much of the loop again at both ends, so the join is never at the edge of the file. */
export const LEAD_IN = 1

/** Same order as the stages. */
export const TRACKS = [
  { name: 'Overtime on Seventh', file: 'rooftop', bpm: 114, beat: 4, steps: 16, bars: 32, climax: 8, scale: [64, 67, 69, 71, 74, 76, 79], leads: ['brass', 'vibes', 'flute'] },
  { name: 'Ten Steps to the Gate', file: 'dojo', bpm: 140, beat: 4, steps: 20, bars: 24, climax: 8, scale: [62, 63, 67, 69, 70, 74, 79], leads: ['flute', 'koto', 'shamisen'] },
  { name: '0xDEADBEEF', file: 'datacenter', bpm: 128, beat: 4, steps: 16, bars: 32, climax: 8, scale: [64, 66, 68, 71, 73, 76, 80], leads: ['saw', 'vibes'] },
  { name: 'The Hill Has No Top', file: 'snow', bpm: 86, beat: 3, steps: 12, bars: 24, climax: 8, scale: [65, 68, 70, 72, 75, 77, 80], leads: ['brass', 'bell', 'choir'] },
  { name: 'Deep Nesting', file: 'jungle', bpm: 148, beat: 4, steps: 16, bars: 40, climax: 8, scale: [62, 64, 66, 69, 71, 74, 78], leads: ['lead', 'marimba'] },
] satisfies Track[]
