import type { Song } from '../score'
import { datacenter } from './datacenter'
import { dojo } from './dojo'
import { jungle } from './jungle'
import { rooftop } from './rooftop'
import { snow } from './snow'

/** Same order as the stages. */
export const SONGS: Song[] = [rooftop, dojo, datacenter, snow, jungle]
