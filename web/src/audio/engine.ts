import { ROOT } from '../lib/files'
import { hz, RATE } from './dsp'
import type { Hit } from './effects'
import { NEEDED } from './effects'
import { record, take } from './instruments'
import type { Instrument } from './instruments'
import { layer, LAYERS } from './radar'
import { BOX } from './spells'
import type { Sound } from './spells'
import { theme } from './theme'
import { LEAD_IN, length, stepTime, TRACKS } from './tracks'

interface Deck { stage: number; gain: GainNode; bout: GainNode; sources: AudioBufferSourceNode[]; buffers: AudioBuffer[]; began: number; offset: number }

/** A punch has to land well above the band, so the music stays this far back. */
const QUIET = 0.26
const LOUD = 0.34
const rest = () => new Promise((done) => { window.setTimeout(done) })

/** Loads a recording. Pages opened straight from disk may not, and then the ring just has no band. */
async function fetchSong(ctx: AudioContext, file: string): Promise<AudioBuffer> {
  const reply = await fetch(new URL(`audio/${file}.m4a`, ROOT))
  if (!reply.ok) throw new Error(`${file}: ${reply.status}`)
  return ctx.decodeAudioData(await reply.arrayBuffer())
}

/**
 * One music deck and one box of effects.
 * Each song is two recordings that run in step: the song, and what gets added while people fight.
 */
export function createEngine(ctx: AudioContext) {
  const out = new DynamicsCompressorNode(ctx, { threshold: -5, ratio: 12, attack: 0.002, release: 0.12, knee: 4 })
  const master = new GainNode(ctx, { gain: 0.8 })
  const music = new GainNode(ctx, { gain: QUIET })
  const ducked = new GainNode(ctx)
  const effects = new GainNode(ctx, { gain: 1.15 })
  const wet = new GainNode(ctx, { gain: 0.5 })
  const hall = new ConvolverNode(ctx, { buffer: hallway() })
  music.connect(ducked).connect(out)
  effects.connect(out)
  wet.connect(hall).connect(out)
  out.connect(master).connect(ctx.destination)

  const waves = new Map<string, AudioBuffer>()
  const songs = new Map<number, Promise<AudioBuffer[]>>()
  let deck: Deck | null = null
  let wanted = 0
  let fighting = false

  function hallway(): AudioBuffer {
    const b = ctx.createBuffer(2, ctx.sampleRate * 1.3, ctx.sampleRate)
    for (const c of [0, 1]) {
      const x = b.getChannelData(c)
      let held = 0
      for (let i = 0; i < x.length; i++) {
        const t = i / ctx.sampleRate
        held += (0.5 * Math.exp(-t * 2) + 0.05) * (Math.random() * 2 - 1 - held)
        x[i] = held * 10 ** (-3 * t / 1.2)
      }
    }
    return b
  }

  function wave(name: Sound, midi: number): [AudioBuffer, number] {
    const which = take(BOX[name], midi)
    const key = `${name}:${which}`
    let b = waves.get(key)
    if (!b) {
      const x = record(name, BOX[name], which)
      b = ctx.createBuffer(1, x.length, RATE)
      b.copyToChannel(x, 0)
      waves.set(key, b)
    }
    return [b, which]
  }

  /** Making a sound takes a few milliseconds, so make them one by one and let the page breathe. */
  async function warm(list: [Sound, number][]) {
    for (const n of LAYERS.keys()) {
      chartLayer(n)
      await rest()
    }
    for (const [name, midi] of list) {
      wave(name, midi)
      await rest()
    }
  }

  function sound({ inst, at = 0, vel = 1, midi = 0, pan }: Hit, from: number, hold?: number, seat?: AudioNode) {
    const it: Instrument = BOX[inst]
    const [buffer, which] = wave(inst, midi)
    const when = Math.max(ctx.currentTime, from + at)
    const source = new AudioBufferSourceNode(ctx, { buffer, playbackRate: it.drum ? 0.97 + Math.random() * 0.06 : hz(midi) / hz(which) })
    const gain = new GainNode(ctx, { gain: it.gain * vel })
    const place = new StereoPannerNode(ctx, { pan: pan ?? it.pan ?? 0 })
    source.connect(gain)
    if (seat) gain.connect(seat)
    else gain.connect(place).connect(effects)
    if (it.send && !seat) place.connect(new GainNode(ctx, { gain: it.send })).connect(wet)
    if (hold !== undefined && it.release) gain.gain.setTargetAtTime(0, when + hold, it.release / 4)
    source.start(when)
    if (hold !== undefined && it.release) source.stop(when + hold + it.release * 2)
    return source
  }

  function play(hits: Hit[]) {
    if (ctx.state !== 'running') return
    for (const hit of hits) sound(hit, ctx.currentTime + 0.01)
  }

  const chart: AudioBuffer[] = []
  let opening: { level: GainNode; sources: AudioBufferSourceNode[] } | null = null
  let opened = -Infinity
  function chartLayer(n: number): AudioBuffer {
    if (!chart[n]) {
      const both = layer(LAYERS[n]!)
      const b = ctx.createBuffer(2, both[0].length, RATE)
      both.forEach((x, side) => b.copyToChannel(x, side))
      chart[n] = b
    }
    return chart[n]
  }

  /** The radar chart opens. It stays behind the punches, and gets softer still for somebody who flips from page to page. */
  function radar() {
    if (ctx.state !== 'running') return
    const now = ctx.currentTime
    if (opening) {
      opening.level.gain.setTargetAtTime(0, now, 0.03)
      for (const s of opening.sources) s.stop(now + 0.2)
    }
    const level = new GainNode(ctx, { gain: now - opened < 20 ? 0.25 : 0.5 })
    // Presses the layers together.
    const glue = new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 2.5, attack: 0.008, release: 0.18 })
    glue.connect(level).connect(effects)
    opened = now
    const buffers = LAYERS.map((_, n) => chartLayer(n))
    const from = ctx.currentTime + 0.01
    const sources = buffers.map((buffer) => {
      const s = new AudioBufferSourceNode(ctx, { buffer })
      s.connect(glue)
      s.start(from)
      return s
    })
    opening = { level, sources }
    duck(0.7, 1.2)
  }

  const talking: AudioBufferSourceNode[][] = [[], []]
  /** Where each fighter's mouth is, for two ears: a sound from the left reaches the left ear first, louder and clearer. */
  const mouths = [-1, 1].map((side) => {
    const mouth = new PannerNode(ctx, { panningModel: 'HRTF', distanceModel: 'inverse', refDistance: 1.6, positionX: side * 1.5, positionY: 0, positionZ: -0.55 })
    mouth.connect(effects)
    mouth.connect(new GainNode(ctx, { gain: 0.1 })).connect(wet)
    return mouth
  })
  /** One corner talks. Whatever it was saying stops, so an empty list makes it shut up. */
  function speak(corner: number, hits: Hit[]) {
    for (const s of talking[corner]!) s.stop()
    talking[corner] = ctx.state === 'running' ? hits.map((hit) => sound(hit, ctx.currentTime, undefined, mouths[corner])) : []
  }

  /** The music steps back for a moment so a hit or a tune can be heard. */
  function duck(level: number, secs: number, after = 0) {
    const t = ctx.currentTime + after
    ducked.gain.setTargetAtTime(level, t, 0.012)
    ducked.gain.setTargetAtTime(1, t + secs, 0.22)
  }

  /** Plays a language's own tune, with the players of the current stage. */
  function introduce(id: string, after = 0, big = false) {
    if (ctx.state !== 'running') return
    const track = TRACKS[wanted]!
    const step = stepTime(track)
    // Land on the next beat of whatever is playing.
    let wait = after
    if (deck) {
      const beat = step * track.beat
      const now = ctx.currentTime - deck.began + deck.offset + after
      wait += beat - (now % beat)
    }
    const from = ctx.currentTime + wait
    duck(big ? 0.35 : 0.5, step * 14, wait)
    for (const n of theme(id, track)) {
      sound({ ...n, at: n.at * step, vel: n.vel * (big ? 1.25 : 0.95) }, from, n.len * step)
      if (big) sound({ ...n, midi: n.midi - 12, at: n.at * step, vel: n.vel * 0.7 }, from, n.len * step)
    }
  }

  function stop(d: Deck, secs: number) {
    d.gain.gain.setTargetAtTime(0, ctx.currentTime, secs / 4)
    for (const s of d.sources) s.stop(ctx.currentTime + secs * 1.5)
  }

  function start(stage: number, buffers: AudioBuffer[], bar: number) {
    const track = TRACKS[stage]!
    const loop = length(track)
    const offset = bar * track.steps * stepTime(track)
    const began = ctx.currentTime + 0.03
    const gain = new GainNode(ctx, { gain: 0 })
    const bout = new GainNode(ctx, { gain: fighting ? 1 : 0 })
    gain.gain.setTargetAtTime(1, began, bar ? 0.008 : 0.12)
    gain.connect(music)
    bout.connect(gain)
    const sources = buffers.map((buffer, i) => {
      const s = new AudioBufferSourceNode(ctx, { buffer, loop: true, loopStart: LEAD_IN, loopEnd: LEAD_IN + loop })
      s.connect(i ? bout : gain)
      s.start(began, LEAD_IN + offset)
      return s
    })
    if (deck) stop(deck, bar ? 0.12 : 0.9)
    deck = { stage, gain, bout, sources, buffers, began, offset }
  }

  /** Resolves to the song's name, to '' if it could not be loaded, or to null if nothing changed. */
  async function song(stage: number): Promise<string | null> {
    wanted = stage
    if (deck?.stage === stage) return null
    const { file, name } = TRACKS[stage]!
    if (!songs.has(stage)) {
      songs.set(stage, Promise.all([fetchSong(ctx, file), fetchSong(ctx, `${file}-bout`)]))
      // Decoded songs are big. Keep this one and the one before it.
      for (const old of [...songs.keys()].slice(0, -2)) songs.delete(old)
    }
    try {
      const buffers = await songs.get(stage)!
      if (wanted !== stage || deck?.stage === stage) return null
      start(stage, buffers, 0)
      return name
    } catch {
      songs.delete(stage)
      if (wanted !== stage) return null
      if (deck) {
        stop(deck, 0.6)
        deck = null
      }
      return ''
    }
  }

  /** A bout jumps straight to the biggest part of the song and brings in the extra players. */
  function fight(on: boolean) {
    if (fighting === on) return
    fighting = on
    music.gain.setTargetAtTime(on ? LOUD : QUIET, ctx.currentTime, on ? 0.02 : 0.7)
    if (!deck) return
    if (on) start(deck.stage, deck.buffers, TRACKS[deck.stage]!.climax)
    else deck.bout.gain.setTargetAtTime(0, ctx.currentTime, 0.25)
  }

  return { play, radar, speak, duck, introduce, song, fight, warm: (more: [Sound, number][]) => warm([...NEEDED, ...more]) }
}
