import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { createApp, nextTick } from 'vue'
import type { App as VueApp } from 'vue'
import { SONGS } from '../music/songs/index'
import { STUDIO } from '../music/band'
import App from '../src/App.vue'
import { defend, NEEDED, swing } from '../src/audio/effects'
import { filter, RATE } from '../src/audio/dsp'
import { record, take } from '../src/audio/instruments'
import { layer, LAYERS } from '../src/audio/radar'
import { BOX, spells } from '../src/audio/spells'
import type { Sound } from '../src/audio/spells'
import { ULTIMATES } from '../src/motion/ultimate'
import { EFFECTS, direct } from '../src/motion/show'
import type { EffectName } from '../src/motion/show'
import { clash, GROUPS } from '../src/motion/moves'
import type { Defense } from '../src/motion/moves'
import { theme } from '../src/audio/theme'
import { babble, syllables, voice } from '../src/audio/voice'
import { TRACKS } from '../src/audio/tracks'
import { STAGES } from '../src/lib/places'
import { published } from './page'

describe('songs', () => {
  test('there is one per stage, and every note fits its bar and has a player', () => {
    expect(SONGS.map((s) => s.file)).toEqual(TRACKS.map((s) => s.file))
    expect(SONGS).toHaveLength(STAGES.length)
    for (const song of SONGS) {
      expect(song.climax).toBeLessThan(song.bars)
      for (let n = 0; n < song.bars; n++) {
        const notes = song.bar(n)
        expect(notes.length, `${song.name} bar ${n}`).toBeGreaterThan(0)
        for (const note of notes) {
          expect(STUDIO, `${song.name} bar ${n}`).toHaveProperty(note.inst)
          expect(note.at).toBeGreaterThanOrEqual(0)
          expect(note.at, `${song.name} bar ${n} ${note.inst}`).toBeLessThan(song.steps)
          expect(note.vel).toBeGreaterThan(0)
          expect(Number.isFinite(note.midi) && Number.isFinite(note.len)).toBe(true)
        }
      }
    }
  })
  test('the part a bout jumps to has extra players', () => {
    for (const song of SONGS) expect(song.bar(song.climax).some((n) => n.hot), song.name).toBe(true)
  })
})

const effects = Object.keys(EFFECTS) as EffectName[]
const ultimates = ['omen', ...ULTIMATES].map((n) => `ult-${n}` as Sound)
/** What a sound is like: how loud each part of the range is, from start to end. Loudness itself does not count. */
function print(name: Sound): number[] {
  const x = record(name, BOX[name], 0)
  const slices = 6
  const all = [70, 160, 360, 800, 1800, 3800, 7600].flatMap((f) => {
    const y = filter(x, 'band', f, 1.4)
    // A slice is a fixed time, so a short sound and a long one are different too.
    return Array.from({ length: slices }, (_, i) => {
      let sum = 0
      for (let j = Math.round(i * 0.16 * RATE); j < Math.min(y.length, Math.round((i + 1) * 0.16 * RATE)); j++) sum += y[j]! ** 2
      return Math.sqrt(Math.sqrt(sum))
    })
  })
  const size = Math.hypot(...all)
  return all.map((v) => v / size)
}

describe('tunes and effects', () => {
  test('no two effects sound alike', () => {
    const names: string[] = [...effects, ...ultimates]
    const prints = [...effects.map((n) => print(`fx-${n}`)), ...ultimates.map(print)]
    const near = names.flatMap((a, i) => names.slice(i + 1).map((b, j) => ({ pair: `${a} and ${b}`, far: Math.hypot(...prints[i]!.map((v, k) => v - prints[i + 1 + j]![k]!)) }))).toSorted((a, b) => a.far - b.far)
    if (process.env.PRINTS) console.log(near.slice(0, 12))
    expect(near[0]!.far, near[0]!.pair).toBeGreaterThan(0.2)
  })
  test('you hear an effect when you see it, from where it happens', () => {
    const cues = direct(['gather', 'laser > blast'], {}, [900], 1500)
    const heard = spells(cues, -1)
    expect(heard.map((h) => h.at)).toEqual(cues.map((c) => c.at / 1000))
    expect(Math.sign(heard[0]!.pan!)).toBe(-1)
    expect(Math.sign(heard[2]!.pan!)).toBe(1)
  })
  test('every language has a tune of its own that stays the same', () => {
    const track = TRACKS[0]!
    const tunes = published().fighters.map((f) => JSON.stringify(theme(f.id, track)))
    expect(new Set(tunes).size).toBe(tunes.length)
    expect(JSON.stringify(theme('gcc', track))).toBe(JSON.stringify(theme('gcc', track)))
  })
  test('nobody cheers in sparring', () => {
    expect(swing(1, false, false, [0.6]).map((h) => h.inst)).not.toContain('ooh')
    expect(swing(1, false, false, [0.6]).map((h) => h.inst)).not.toContain('thud')
    const crowd = (big: boolean) => swing(1, true, big, [0.6]).find((h) => h.inst === 'ooh')!.vel!
    expect(crowd(true)).toBeGreaterThan(crowd(false))
  })
  test('a thud for every blow, exactly when it lands', () => {
    expect(swing(1, true, false, [0.4, 0.9]).filter((h) => h.inst === 'thud').map((h) => h.at)).toEqual([0.4, 0.9])
  })
  test('no two defenses sound the same, and the one you hear is the one you see', () => {
    const all = Object.keys(GROUPS.defend) as Defense[]
    const main = all.map((defense) => defend([{ at: 1, side: 1, defense }]).slice(1).toSorted((a, b) => (b.vel ?? 1) - (a.vel ?? 1))[0]!)
    expect(new Set(all.map((defense) => JSON.stringify(defend([{ at: 1, side: 1, defense }])))).size).toBe(all.length)
    expect(new Set(main.map((h) => h.inst)).size).toBeGreaterThanOrEqual(all.length - 1)
    for (let n = 0; n < 40; n++) for (const l of clash().lands) expect(all).toContain(l.defense)
  })
  test('the radar chart: the wheel gives way, and the verdict waits for the last grade', () => {
    const [ring, gun, bass, open, verdict] = LAYERS.map((l) => layer(l))
    const level = (x: Float32Array, from: number, to: number) => Math.sqrt(x.slice(from * RATE, to * RATE).reduce((sum, v) => sum + v * v, 0) / ((to - from) * RATE))
    const landed = 0.2 + 5 * 0.065 + 0.26
    for (const side of [0, 1]) {
      for (const x of [ring!, gun!]) expect(level(x[side]!, 0, 0.3)).toBeGreaterThan(4 * level(x[side]!, 1.2, 1.5))
      expect(level(verdict![side]!, 0, landed)).toBeLessThan(0.001)
      expect(level(verdict![side]!, 1, 1.3)).toBeGreaterThan(level(open![side]!, 1, 1.3))
      for (const from of [0.1, 0.5, 1]) expect(level(bass![side]!, from, from + 0.3)).toBeGreaterThan(0.03)
      const all = ring![side]!.map((_, i) => [ring!, gun!, bass!, open!, verdict!].reduce((sum, x) => sum + x[side]![i]!, 0))
      expect(all.every((v) => Math.abs(v) < 1)).toBe(true)
      expect(level(all, 3.1, 3.2)).toBeLessThan(0.003)
    }
  })
  test('every effect makes a clean sound', () => {
    for (const [name, midi] of [...NEEDED, ...effects.map((n): [Sound, number] => [`fx-${n}`, 0]), ...ultimates.map((n): [Sound, number] => [n, 0])]) {
      const x = record(name, BOX[name], take(BOX[name], midi))
      const top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
      expect(top, name).toBeGreaterThan(0.3)
      expect(top, name).toBeLessThanOrEqual(1)
      expect(Math.abs(x.at(-1)!), name).toBeLessThan(0.02)
    }
  })
})

describe('voices', () => {
  const chat = { shape: 'oval', tail: 'curl', letters: 'plain', marks: [] }
  const words = 'Is that all you have?'
  test('fighters with a shared throat and pitch still speak at different speeds', () => {
    const left = voice('go')
    const right = voice('mlf')
    expect(left.throat).toBe(right.throat)
    expect(left.midi).toBe(right.midi)
    expect(Math.abs(left.beat - right.beat)).toBeGreaterThan(0.01)
    for (const id of ['go', 'mlf']) {
      expect(voice(id).beat).toBeGreaterThanOrEqual(0.082)
      expect(voice(id).beat).toBeLessThanOrEqual(0.109)
    }
  })
  test('one blip per syllable, in any script, and never a whole speech', () => {
    expect(syllables('Is that all you have?')).toHaveLength(6)
    expect(syllables('来战斗吧')).toHaveLength(4)
    expect(syllables('Привет')).toHaveLength(6)
    expect(syllables('...')).toHaveLength(0)
    expect(babble('la '.repeat(200), 'go', chat).length).toBeLessThan(30)
  })
  test('a language always has the same voice, and it stops for breath', () => {
    expect(voice('rust')).toEqual(voice('rust'))
    const [quick, slow] = ['no no', 'no, no'].map((line) => babble(line, 'rust', chat)[1]!.at!)
    expect(slow).toBeGreaterThan(quick!)
    const voices = published().fighters.map((f) => JSON.stringify(voice(f.id)))
    expect(new Set(voices).size).toBe(voices.length)
  })
  test('questions go up, shouts are louder than whispers, and code bleeps', () => {
    const tune = babble(words, 'rust', chat)
    expect(tune.at(-1)!.midi! - babble(words.replace('?', '.'), 'rust', chat).at(-1)!.midi!).toBeGreaterThan(5)
    const top = (letters: string, tail = 'curl') => babble(words, 'rust', { ...chat, letters, tail })[0]!
    expect(top('loud').vel!).toBeGreaterThan(top('quiet').vel!)
    expect(top('code').inst).toBe('bleep')
    expect(top('quiet', 'none').inst).toMatch(/^whisper-/)
  })
  test('every sound in a mouth is clean', () => {
    for (const lang of published().fighters) for (const letters of ['plain', 'loud', 'code']) for (const { inst, midi } of babble(words, lang.id, { ...chat, letters })) {
      const x = record(inst, BOX[inst], take(BOX[inst], midi!))
      expect(x.every(Number.isFinite), inst).toBe(true)
      expect(x.reduce((m, v) => Math.max(m, Math.abs(v)), 0), inst).toBeGreaterThan(0.3)
      expect(Math.abs(x.at(-1)!), inst).toBeLessThan(0.03)
    }
  })
})

describe('the toggle', () => {
  let app: VueApp
  let made = 0
  const loaded: string[] = []
  const param = () => ({ value: 0, setTargetAtTime() {} })
  class Part {
    gain = param()
    connect(next: unknown) { return next }
    start() {}
    stop() {}
  }
  class Context {
    state = 'suspended'
    currentTime = 0
    sampleRate = 8000
    destination = new Part()
    constructor() { made += 1 }
    resume() { this.state = 'running'; return Promise.resolve() }
    suspend() { this.state = 'suspended'; return Promise.resolve() }
    close() { return Promise.resolve() }
    createBuffer(_: number, length: number) { return { getChannelData: () => new Float32Array(length), copyToChannel() {} } }
    decodeAudioData() { return Promise.resolve({}) }
  }
  const button = () => document.querySelector<HTMLElement>('.sound')!
  const wait = () => new Promise((done) => { setTimeout(done, 30) })
  function open() {
    document.body.innerHTML = '<div id="app"></div>'
    app = createApp(App, { raw: published() })
    app.mount('#app')
  }

  beforeEach(() => {
    made = 0
    loaded.length = 0
    window.localStorage.clear()
    document.documentElement.dataset.stage = '0'
    vi.stubGlobal('AudioContext', Context)
    for (const name of ['GainNode', 'ConvolverNode', 'DynamicsCompressorNode', 'AudioBufferSourceNode', 'StereoPannerNode', 'PannerNode']) vi.stubGlobal(name, Part)
    vi.stubGlobal('fetch', (url: string) => { loaded.push(url); return Promise.resolve({ ok: true, arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)) }) })
  })
  afterEach(() => {
    app.unmount()
    vi.unstubAllGlobals()
  })

  test('is off by default, and a silent page loads and creates nothing', async () => {
    open()
    expect(button().getAttribute('aria-pressed')).toBe('false')
    document.querySelector<HTMLElement>('.random')!.click()
    document.querySelector<HTMLElement>('.fight')!.click()
    await wait()
    expect(made).toBe(0)
    expect(loaded).toEqual([])
  })
  test('turns on, says what is playing, follows the stage, and is remembered', async () => {
    open()
    button().click()
    expect(made, 'made during the click itself').toBe(1)
    await nextTick()
    expect(button().getAttribute('aria-pressed')).toBe('true')
    // The sound code arrives first, and that takes as long as it takes.
    await vi.waitFor(() => expect(document.body.textContent).toContain('Overtime on Seventh'), 10_000)
    const song = (name: string) => new URL(`/audio/${name}.m4a`, window.location.href).href
    expect(loaded.map(String)).toEqual([song('rooftop'), song('rooftop-bout')])
    document.querySelector<HTMLElement>('[data-stage="3"]')!.click()
    await wait()
    expect(String(loaded.at(-1))).toBe(song('snow-bout'))
    document.querySelector<HTMLElement>('.fight')!.click()
    await nextTick()
    expect(window.localStorage.getItem('sound')).toBe('on')
    app.unmount()
    open()
    await nextTick()
    expect(button().getAttribute('aria-pressed')).toBe('true')
    expect(made, 'waits for a click').toBe(1)
    button().click()
    await nextTick()
    expect(made, 'turning it off starts nothing').toBe(1)
    expect(window.localStorage.getItem('sound')).toBeNull()
  })
  test('a page without its recordings still works', async () => {
    vi.stubGlobal('fetch', () => Promise.reject(new TypeError('file://')))
    open()
    button().click()
    await vi.waitFor(() => expect(document.body.textContent).toContain('You still get the punches'), 10_000)
  })
  test('a browser that cannot play sound shows no button', () => {
    vi.unstubAllGlobals()
    open()
    expect(document.querySelector('.sound')).toBeNull()
  })
})
