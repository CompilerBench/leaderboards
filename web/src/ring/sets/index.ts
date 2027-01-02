import { dataCenter } from './dataCenter'
import { dojo } from './dojo'
import { jungle } from './jungle'
import type { RingSet } from './kit'
import { rooftop } from './rooftop'
import { snowDay } from './snowDay'

export type { RingSet } from './kit'
export const SETS: (() => RingSet)[] = [rooftop, dojo, dataCenter, snowDay, jungle]
