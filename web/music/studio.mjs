/**
 * Turns the songs into the recordings the page plays.
 *   pnpm music [rooftop dojo datacenter snow jungle] [--levels]
 * Needs a Mac with GarageBand's sound library, Swift and ffmpeg. Everybody else can use the checked-in files.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runnerImport } from 'vite'
import { CAST } from './cast.mjs'

const here = (path) => fileURLToPath(new URL(path, import.meta.url))
const load = async (path) => (await runnerImport(here(path), { configFile: false })).module
const { SONGS } = await load('./songs/index.ts')
const { STUDIO } = await load('./band.ts')
const { record, take } = await load('../src/audio/instruments.ts')
const { dice, hz, RATE: MODEL_RATE } = await load('../src/audio/dsp.ts')
const { LEAD_IN, length, stepTime } = await load('../src/audio/tracks.ts')

const RATE = 44100
const OUT = here('../../docs/audio')
const TMP = mkdtempSync(join(tmpdir(), 'compilerbench-music-'))
const floats = (buffer) => new Float32Array(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength))
const LEVELS = process.argv.includes('--levels')
function once(make) {
  const kept = new Map()
  return Object.assign((key, ...rest) => kept.get(key) ?? (kept.set(key, make(key, ...rest)), kept.get(key)), { kept })
}

/** Any sound file as mono, trimmed to where the sound starts and set to a known peak. */
const sound = once((path) => {
  const x = floats(execFileSync('ffmpeg', ['-v', 'error', '-i', path, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-'], { maxBuffer: 2 ** 28 }))
  let top = 0
  for (const v of x) top = Math.max(top, Math.abs(v))
  const from = Math.max(0, x.findIndex((v) => Math.abs(v) > top * 0.02) - 40)
  return x.subarray(from).map((v) => v * 0.9 / top)
})

/** The pitch a singer really sang, near what the file name claims in any octave. */
function pitch(x) {
  const n = 8192
  const at = Math.min(x.length - 2 * n, Math.round(RATE * 0.6))
  let best = 0, lag = 0
  const score = []
  for (let k = 40; k < 700; k++) {
    let ab = 0, aa = 0, bb = 0
    for (let i = 0; i < n; i += 2) { const a = x[at + i], b = x[at + i + k]; ab += a * b; aa += a * a; bb += b * b }
    score[k] = ab / Math.sqrt(aa * bb)
    best = Math.max(best, score[k])
  }
  for (let k = 41; k < 699; k++) if (score[k] > best * 0.94 && score[k] >= score[k - 1] && score[k] >= score[k + 1]) { lag = k; break }
  return RATE / lag
}
const singers = once((dir) => readdirSync(dir).filter((f) => f.endsWith('.wav')).map((f) => {
  const x = sound(join(dir, f))
  return { x, midi: 69 + 12 * Math.log2(pitch(x) / 440) }
}))

/** Adds a mono sound to a stereo loop. Whatever runs past the end comes back in at the start. */
function lay(mix, x, { at, gain, pan = 0, send = 0, rate = 1, hold = Infinity, release = 0.05, attack = 0, tap }) {
  const size = mix.dry[0].length
  const angle = (pan + 1) * Math.PI / 4
  const left = gain * Math.cos(angle) * Math.SQRT2, right = gain * Math.sin(angle) * Math.SQRT2
  let to = Math.round(at * RATE) % size
  for (let i = 0; ; i++) {
    const p = i * rate, k = Math.floor(p)
    if (k + 1 >= x.length) break
    const t = i / RATE
    let env = attack && t < attack ? t / attack : 1
    if (t > hold) env *= Math.exp((hold - t) * 5 / release)
    if (env < 0.001 && t > hold) break
    const v = (x[k] + (x[k + 1] - x[k]) * (p - k)) * env
    mix.dry[0][to] += v * left; mix.dry[1][to] += v * right
    if (send) { mix.send[0][to] += v * left * send; mix.send[1][to] += v * right * send }
    if (tap) tap[to] += v * gain
    if (++to === size) to = 0
  }
}

function fft(re, im, back) {
  const n = re.length
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t }
  }
  for (let size = 2; size <= n; size *= 2) {
    const half = size / 2, step = (back ? 2 : -2) * Math.PI / size
    const cos = new Float64Array(half), sin = new Float64Array(half)
    for (let k = 0; k < half; k++) { cos[k] = Math.cos(step * k); sin[k] = Math.sin(step * k) }
    for (let i = 0; i < n; i += size) for (let k = 0; k < half; k++) {
      const a = i + k, b = a + half
      const r = re[b] * cos[k] - im[b] * sin[k], m = re[b] * sin[k] + im[b] * cos[k]
      re[b] = re[a] - r; im[b] = im[a] - m; re[a] += r; im[a] += m
    }
  }
}

/** A room made of thinning echoes that lose their top end as they fade. */
function room({ secs, bright }, side) {
  const rnd = dice(101 + side * 977)
  const out = new Float64Array(Math.round(secs * 1.2 * RATE))
  let held = 0
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE
    held += (bright * Math.exp(-t * 1.6 / secs) + 0.05) * (rnd() * 2 - 1 - held)
    out[i] = held * 10 ** (-3 * t / secs) * Math.min(1, t / 0.018)
  }
  for (let e = 0; e < 9; e++) out[Math.round((0.009 + rnd() * 0.06) * RATE)] += (rnd() > 0.5 ? 1 : -1) * 0.7 / (e + 1.5)
  const power = Math.sqrt(out.reduce((sum, v) => sum + v * v, 0))
  return out.map((v) => v / power)
}
function reverb(x, ir) {
  let n = 1
  while (n < x.length + ir.length) n *= 2
  const re = new Float64Array(n), im = new Float64Array(n), hr = new Float64Array(n), hi = new Float64Array(n)
  re.set(x); hr.set(ir)
  fft(re, im); fft(hr, hi)
  for (let i = 0; i < n; i++) { const r = re[i] * hr[i] - im[i] * hi[i]; im[i] = (re[i] * hi[i] + im[i] * hr[i]) / n; re[i] = r / n }
  fft(re, im, true)
  const out = new Float32Array(x.length)
  for (let i = 0; i < x.length + ir.length; i++) out[i % x.length] += re[i]
  return out
}

/** Drops what no speaker can play and opens the top a little. */
function tilt(x) {
  const out = new Float32Array(x.length)
  let low = 0, low2 = 0, dark = 0
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < x.length; i++) {
    low += 0.0047 * (x[i] - low)
    const a = x[i] - low
    low2 += 0.0047 * (a - low2)
    const b = a - low2
    dark += 0.48 * (b - dark)
    out[i] = b + (b - dark) * 0.9
  }
  return out
}

/** Glue: a slow compressor and a soft ceiling. It runs twice round the loop so both ends agree. */
function master(pair, gain) {
  const [l, r] = pair.map((x) => tilt(x))
  const out = [new Float32Array(l.length), new Float32Array(l.length)]
  let level = 0
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < l.length; i++) {
    const power = (l[i] * l[i] + r[i] * r[i]) * gain * gain / 2
    level += (power - level) * (power > level ? 0.0022 : 0.00012)
    const over = Math.max(0, 10 * Math.log10(level + 1e-9) + 14)
    const g = gain * 10 ** (-over * 0.38 / 20) * 1.35
    out[0][i] = Math.tanh(l[i] * g * 0.95) / 0.95
    out[1][i] = Math.tanh(r[i] * g * 0.95) / 0.95
  }
  return out
}

function score(song) {
  const rnd = dice(song.file.length * 31)
  const step = stepTime(song)
  const notes = []
  for (let n = 0; n < song.bars; n++) for (const note of song.bar(n)) {
    const late = Math.round(note.at) % 2 && Number.isInteger(note.at) ? song.swing : 0
    // Nobody is a metronome.
    const human = (rnd() - 0.4) * 0.007
    notes.push({ ...note, bar: n, secs: note.len * step, start: Math.max(0, (n * song.steps + note.at + late) * step + human), vel: note.vel * (0.93 + rnd() * 0.14) })
  }
  return notes
}

/** Who is louder than whom, eight bars at a time, in the range ears care about. In dB. */
function report(song, taps) {
  const eight = stepTime(song) * song.steps * 8 * RATE
  for (const [name, x] of [...taps.kept].sort()) {
    const row = []
    for (let from = 0; from + eight / 2 < x.length; from += eight) {
      let sum = 0, on = 0, low = 0, dark = 0
      for (let i = Math.round(from); i < Math.min(x.length, from + eight); i++) {
        dark += 0.4 * (x[i] - dark); low += 0.04 * (dark - low)
        const v = (dark - low) ** 2
        if (v > 1e-8) { sum += v; on++ }
      }
      row.push(on > 2000 ? (10 * Math.log10(sum / on)).toFixed(0).padStart(4) : '   .')
    }
    console.log(`  ${name.padEnd(18)}${row.join(' ')}`)
  }
}

function perform(song, players) {
  const secs = length(song)
  const size = Math.round(secs * RATE)
  const mixes = [0, 1].map(() => ({ dry: [new Float32Array(size), new Float32Array(size)], send: [new Float32Array(size), new Float32Array(size)] }))
  // Whatever ducks under the kick is mixed apart first.
  const pumped = [0, 1].map(() => ({ dry: [new Float32Array(size), new Float32Array(size)], send: [new Float32Array(size), new Float32Array(size)] }))
  const rnd = dice(song.steps * 97)
  const parts = new Map()
  const taps = once((_, n) => new Float32Array(n))
  const waves = once((key) => { const [inst, which] = key.split(':'); return record(inst, STUDIO[inst], Number(which)) })
  for (const note of score(song)) {
    const own = STUDIO[note.inst]
    const mix = (song.pump && !own.drum ? pumped : mixes)[note.hot ? 1 : 0]
    const tap = LEVELS && taps(note.hot ? `${note.inst} (bout)` : note.inst, size)
    for (const part of CAST[song.file][note.inst]?.(note) ?? [{ kind: 'model', scale: 1 }]) {
      if (part.kind === 'player') {
        const key = `${note.hot ? 1 : 0}|${part.path}|${LEVELS ? note.inst : ''}`
        if (!parts.has(key)) parts.set(key, { ...part, tap, hot: note.hot ? 1 : 0, notes: [] })
        parts.get(key).notes.push([note.start, note.midi, Math.round(38 + note.vel * 84), note.secs])
      } else if (part.kind === 'model') {
        const which = take(own, note.midi)
        lay(mix, waves(`${note.inst}:${which}`), {
          at: note.start, gain: own.gain * part.scale * note.vel, pan: own.pan, send: own.send,
          tap, rate: MODEL_RATE / RATE * (own.drum ? 1 : hz(note.midi) / hz(which)), hold: own.release ? note.secs : Infinity, release: own.release,
        })
      } else if (part.kind === 'drum') {
        const file = part.files[Math.round(note.at) % part.files.length]
        lay(mix, sound(file), { at: note.start, gain: part.gain * note.vel, pan: part.pan, send: part.send, tap, rate: (part.rate ?? 1) * (0.995 + rnd() * 0.01) })
      } else {
        const near = singers(part.dir).toSorted((a, b) => Math.abs(a.midi - note.midi) - Math.abs(b.midi - note.midi))
        for (let v = 0; v < part.copies; v++) {
          const one = near[v % Math.min(3, near.length)]
          lay(mix, one.x.subarray(Math.round(rnd() * 0.05 * RATE)), {
            at: note.start + rnd() * 0.035, gain: part.gain * note.vel / Math.sqrt(part.copies) * 1.3, pan: rnd() * 1.5 - 0.75, send: part.send,
            tap, rate: 2 ** ((note.midi - one.midi + (rnd() - 0.5) * 0.22) / 12), hold: note.secs, release: 0.35, attack: 0.05,
          })
        }
      }
    }
  }
  if (song.pump) {
    const beat = stepTime(song) * song.beat
    for (let i = 0; i < size; i++) {
      const t = i / RATE, phase = (t % beat) / beat
      // Down in a few milliseconds, and back up before the next kick.
      const back = Math.min(1, Math.max(0, (phase - 0.08) / 0.62))
      const duck = phase < 0.01 ? phase / 0.01 : 1 - back * back * (3 - 2 * back)
      const g = 1 - song.pump(Math.floor(t / (stepTime(song) * song.steps))) * duck
      mixes.forEach((m, h) => { for (const bus of ['dry', 'send']) for (const c of [0, 1]) m[bus][c][i] += pumped[h][bus][c][i] * g })
    }
  }
  const job = { rate: RATE, secs: secs + 4, parts: [...parts.values()].map((p, i) => ({ instrument: p.path, out: join(TMP, `${song.file}-${i}.f32`), notes: p.notes })) }
  writeFileSync(join(TMP, `${song.file}.json`), JSON.stringify(job))
  execFileSync(players, [join(TMP, `${song.file}.json`)], { stdio: ['ignore', 'ignore', 'ignore'] })
  ;[...parts.values()].forEach((p, i) => {
    const x = floats(readFileSync(job.parts[i].out))
    // Set by the loud notes, not by the single loudest sample.
    const peaks = []
    for (let k = 0; k < x.length; k += 4410) { let top = 0; for (let j = k; j < Math.min(x.length, k + 4410); j++) top = Math.max(top, Math.abs(x[j])); peaks.push(top) }
    // Rests and dying notes do not count, or a part with two notes would come out enormous.
    const loudest = Math.max(...peaks)
    const playing = peaks.filter((v) => v > loudest * 0.25).sort((a, b) => a - b)
    const top = playing[Math.floor(playing.length * 0.85)]
    if (!(top > 0)) throw new Error(`${song.file}: ${p.path} played nothing`)
    for (const c of [0, 1]) {
      const g = p.gain / top * (1 + (c ? p.pan : -p.pan) * 0.7)
      for (let k = c, to = 0; k < x.length; k += 2) { mixes[p.hot].dry[c][to] += x[k] * g; mixes[p.hot].send[c][to] += x[k] * g * p.send; if (p.tap) p.tap[to] += x[k] * g / 2; if (++to === size) to = 0 }
    }
  })
  if (LEVELS) report(song, taps)
  return mixes.map((m) => m.dry.map((dry, c) => { const wet = reverb(m.send[c], room(song.room, c)); return dry.map((v, i) => v + wet[i] * 0.55) }))
}

function write([l, r], file, rate) {
  const lead = Math.round(LEAD_IN * RATE)
  const out = new Float32Array((l.length + 2 * lead) * 2)
  for (let i = 0; i < out.length / 2; i++) { const k = (i - lead + l.length) % l.length; out[i * 2] = l[k]; out[i * 2 + 1] = r[k] }
  const raw = join(TMP, 'final.f32')
  writeFileSync(raw, Buffer.from(out.buffer))
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', raw, '-c:a', 'aac_at', '-b:a', rate, '-map_metadata', '-1', '-movflags', '+faststart', file])
}

try {
  const wanted = process.argv.slice(2).filter((a) => !a.startsWith('--'))
  mkdirSync(OUT, { recursive: true })
  const players = join(TMP, 'players')
  execFileSync('swiftc', ['-O', here('./players.swift'), '-o', players], { stdio: ['ignore', 'ignore', 'inherit'] })
  for (const song of SONGS.filter((s) => !wanted.length || wanted.includes(s.file))) {
    const began = Date.now()
    const [calm, hot] = perform(song, players)
    write(master(calm, 0.42 * (song.loud ?? 1)), join(OUT, `${song.file}.m4a`), '112k')
    write(master(hot, 0.62 * (song.loud ?? 1)), join(OUT, `${song.file}-bout.m4a`), '80k')
    console.log(`${song.name}: ${length(song).toFixed(1)} s of music in ${((Date.now() - began) / 1000).toFixed(0)} s`)
  }
} finally {
  if (existsSync(TMP)) rmSync(TMP, { recursive: true })
}
