import { inject } from 'vitest'
import type { RawData } from '../src/lib/types'

/** The data every test works with. once.ts gets it. Everybody has their own copy, so a test can change it. */
export const published = () => JSON.parse(inject('arena')) as RawData
