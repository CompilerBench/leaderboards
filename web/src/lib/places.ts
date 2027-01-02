import { recall } from './storage'

/** Their names are the stage.N tokens in src/words. */
export const STAGES = [0, 1, 2, 3, 4] as const

/** Any stage but this one. */
export const elsewhere = (stage: number) => (stage + 1 + Math.floor(Math.random() * (STAGES.length - 1))) % STAGES.length

/** The stage this visitor chose before. Everybody else gets one at random, another one on every visit. */
export function place(): number {
  const saved = Number(recall('stage') ?? NaN)
  return saved in STAGES ? saved : Math.floor(Math.random() * STAGES.length)
}
