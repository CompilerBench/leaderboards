import { readonly, ref } from 'vue'
import type { Ref } from 'vue'
import type { Booth } from '../ring/booth'
import { ROOT, find } from './files'
import type { createPaper } from '../page/paper'
import type { createStorm } from '../page/storm'
import type { CreateRing, Ring, RingOptions } from '../ring/types'

interface Kit { createRing: CreateRing; createBooth: () => Promise<Booth>; createStorm: typeof createStorm; createPaper: typeof createPaper }
let wait: Promise<Kit | null> | null = null
let can: boolean | null = null

export function canDraw(): boolean {
  if (can !== null) return can
  try {
    return (can = !!document.createElement('canvas').getContext('webgl2'))
  } catch {
    return (can = false)
  }
}

/** Fetches everything 3D the first time somebody needs it. Without it, the drawings stay. */
export function loadKit(): Promise<Kit | null> {
  if (!canDraw()) return Promise.resolve(null)
  if (import.meta.env.DEV) return (wait ??= Promise.all([import('../ring/ring'), import('../ring/booth'), import('../page/storm'), import('../page/paper')]).then(([a, b, c, d]) => ({ ...a, ...b, ...c, ...d })))
  return (wait ??= new Promise((done) => {
    const tag = document.createElement('script')
    tag.src = new URL(find('ring') || 'assets/ring.js', ROOT).href
    // Reading the file was one piece of work. What comes next is another.
    tag.onload = () => setTimeout(() => done((window as { CompilerBench3D?: Kit }).CompilerBench3D ?? null))
    tag.onerror = () => done(null)
    // Reading it blocks the page for a moment, so the first picture goes up before that.
    requestAnimationFrame(() => setTimeout(() => document.head.append(tag)))
  }))
}

const done = ref(0)
/**
 * How far the stage of the arena is. Above 0 and below 1 it is loading, and only goes up. 1 means the first real frame has been drawn.
 * 0 means there is no stage: nobody asked for one, it was closed, or this browser cannot show it.
 */
export const progress: Readonly<Ref<number>> = readonly(done)
/** The file is the first part of the way. */
const FILE = 0.2
let stages = 0
const busy = (n: number) => n > 0 && n < 1
const waiting: (() => void)[] = []

/** The stage people fight on. It is empty until `progress` reaches 1. */
export async function openRing(canvas: HTMLCanvasElement, options: RingOptions): Promise<Ring | null> {
  const mine = ++stages
  const tell = (n: number) => {
    if (mine !== stages) return
    // In whole percents, so nobody redraws a loader for less.
    done.value = Math.floor(n * 100) / 100
    if (!busy(n)) waiting.splice(0).forEach((go) => go())
  }
  if (!canDraw()) return null
  tell(0.02)
  const kit = await loadKit()
  try {
    if (!kit || !canvas.isConnected) throw new Error('No stage.')
    tell(FILE)
    // The browser takes its time for this, so it gets a turn of its own. three.js asks again, and is given the same one.
    canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' })
    await new Promise((go) => { setTimeout(go) })
    if (!canvas.isConnected) throw new Error('No stage.')
    return kit.createRing(canvas, { ...options, tell: (n) => tell(n && FILE + n * (1 - FILE)) })
  } catch {
    tell(0)
    return null
  }
}

/** While the stage is loading, everything else that is 3D waits for it. */
export const afterStage = () => new Promise<void>((go) => {
  if (busy(done.value)) waiting.push(go)
  else go()
})

let booth: Promise<Booth | null> | null = null
let line: Promise<unknown> = Promise.resolve()
/** One photo studio for the whole page. Whoever asks gets it when it is their turn, so ten pictures are ten small jobs. */
export function loadBooth(): Promise<Booth | null> {
  booth ??= afterStage().then(loadKit).then((kit) => kit?.createBooth() ?? null).catch(() => null)
  const mine = line.then(() => booth).then((it) => new Promise<Booth | null>((go) => { setTimeout(() => go(it)) }))
  line = mine
  return mine
}
