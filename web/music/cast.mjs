/** Who plays what. A role that is not listed is played by its modelled instrument in band.ts. */
const LOGIC = '/Library/Application Support/Logic'
const EXS = `${LOGIC}/Sampler Instruments`
const VOICES = `${LOGIC}/Alchemy Samples/Vocals/Solo Vocals`
const kit = (name) => `${LOGIC}/Ultrabeat Samples/${name}`

const player = (path, gain, pan, send) => ({ kind: 'player', path: `${EXS}/${path}.exs`, gain, pan, send })
const model = (scale = 1) => ({ kind: 'model', scale })
const drum = (gain, pan, send, ...files) => ({ kind: 'drum', files, gain, pan, send })
const short = (n) => n.secs < 0.24
const wind = (group, n, gain, pan, send) => player(`09 Orchestral/02 Brass/${group}${short(n) ? ' Staccato' : '+'}`, gain, pan, send)

const trumpets = (n) => wind('Trumpets', n, 0.5, 0.18, 0.3)
const trombones = (n) => wind('Trombones', n, 0.46, -0.3, 0.3)
const horns = (n) => wind('French Horns', n, 0.6, -0.22, 0.5)
const strings = () => [player('09 Orchestral/09 Strings/String Ensemble', 0.5, 0.1, 0.5), model(0.35)]
const choir = (n) => [
  ...(n.midi >= 57 ? [{ kind: 'voices', dir: `${VOICES}/Sustain/Amanda Sustain/Amanda Aa`, copies: 6, gain: 0.29, send: 0.8 }] : []),
  ...(n.midi < 65 ? [{ kind: 'voices', dir: `${VOICES}/Sustain/Tom Sustain/Solo Tom Ahh`, copies: 4, gain: 0.25, send: 0.8 }] : []),
  model(0.45),
]
const FUNK = kit('Gritty Funk')
const CLUB = kit('Modern Club')
const LIVE = kit('Indie Disco')
const crash = () => [drum(0.4, 0.3, 0.25, `${FUNK}/SS_Kit05_Crash.aif`), model(0.5)]

export const CAST = {
  rooftop: {
    slap: () => [player('02 Bass/02 Electric Bass/Fingerstyle Electric Bass', 0.62, 0, 0.03), model(0.4)],
    brass: (n) => [n.midi >= 62 ? trumpets(n) : trombones(n)],
    flute: () => [player('09 Orchestral/01 Woodwinds/Alto Sax', 0.42, -0.08, 0.35)],
    strings,
    kick: () => [drum(0.75, 0, 0.02, `${FUNK}/SS_Kit05_Kick_1.aif`, `${FUNK}/SS_Kit05_Kick_2.aif`), model(0.4)],
    snare: () => [drum(0.6, 0.04, 0.16, `${FUNK}/SS_Kit05_Snare_1.aif`, `${FUNK}/SS_Kit05_Snare_2.aif`)],
    hat: (n) => [n.at % 8 === 6 ? drum(0.15, 0.3, 0.03, `${FUNK}/SS_Kit05_Open_Hat_1.aif`) : drum(0.2, 0.3, 0.03, `${FUNK}/SS_Kit05_Closed_Hat_1.aif`, `${FUNK}/SS_Kit05_Closed_Hat_2.aif`)],
    ride: () => [drum(0.24, -0.35, 0.1, `${FUNK}/SS_Kit05_Ride.aif`)],
    tom: () => [drum(0.6, -0.2, 0.2, `${FUNK}/SS_Kit05_Tom_Hi.aif`, `${FUNK}/SS_Kit05_Tom_Mid.aif`, `${FUNK}/SS_Kit05_Tom_Low.aif`)],
    clap: () => [drum(0.4, 0.1, 0.25, `${FUNK}/SS_Kit05_Clap.aif`), model(0.5)],
    shime: () => [drum(0.45, 0.4, 0.15, `${FUNK}/SS_Kit05_Conga_Mid.aif`, `${FUNK}/SS_Kit05_Conga_Low.aif`, `${FUNK}/SS_Kit05_Conga_Mid.aif`)],
    crash,
  },
  dojo: {
    brass: (n) => [horns(n), ...(n.midi >= 67 ? [trumpets(n)] : [trombones(n)])],
    strings, choir, crash,
    cello: () => [player('09 Orchestral/02 Brass/Tuba Solo Staccato', 0.4, -0.2, 0.25), model()],
    relay: () => [drum(0.4, 0.4, 0.4, `${FUNK}/SS_Kit05_Woodblock.aif`)],
  },
  datacenter: {
    kick: () => [drum(0.95, 0, 0, `${CLUB}/SS_Kit02_Kick_1.aif`), model(0.5)],
    clap: () => [drum(0.5, 0, 0.22, `${CLUB}/SS_Kit02_Clap.aif`), model(0.45)],
    snare: () => [drum(0.5, 0.05, 0.18, `${CLUB}/SS_Kit02_Snare_1.aif`, `${CLUB}/SS_Kit02_Snare_2.aif`)],
    hat: () => [drum(0.16, 0.3, 0.03, `${CLUB}/SS_Kit02_Closed_Hat_1.aif`, `${CLUB}/SS_Kit02_Closed_Hat_2.aif`)],
    ohat: () => [drum(0.28, 0.2, 0.05, `${CLUB}/SS_Kit02_Open_Hat_1.aif`)],
    ride: () => [drum(0.18, -0.35, 0.08, `${CLUB}/SS_Kit02_Ride.aif`)],
    crash,
  },
  snow: {
    celesta: () => [model(1.6)],
    brass: (n) => [horns(n), ...(n.midi >= 70 ? [{ ...trumpets(n), gain: 0.28 }] : [])],
    strings, choir, crash,
    flute: () => [player('09 Orchestral/01 Woodwinds/Flute Solo+', 0.55, 0.12, 0.5)],
    hum: () => [{ kind: 'voices', dir: `${VOICES}/Sustain/Tom Sustain/Solo Tom Oh`, copies: 4, gain: 0.13, send: 0.8 }, model(0.5)],
    snare: () => [drum(0.4, 0.1, 0.4, `${FUNK}/SS_Kit05_Snare_1.aif`, `${FUNK}/SS_Kit05_Snare_2.aif`)],
  },
  jungle: {
    // Real skins, slowed down until they are as big as a man.
    huehuetl: () => [{ ...drum(1.15, -0.05, 0.3, `${LIVE}/SS_Kit04_Tom_Low.aif`), rate: 0.6 }, model(0.5)],
    tom: () => [{ ...drum(0.6, -0.35, 0.3, `${LIVE}/SS_Kit04_Tom_Mid.aif`, `${LIVE}/SS_Kit04_Tom_Low.aif`), rate: 0.78 }],
    slap: () => [{ ...drum(0.7, 0.4, 0.25, `${LIVE}/SS_Kit04_Conga_Mid.aif`, `${LIVE}/SS_Kit04_Conga_Low.aif`, `${FUNK}/SS_Kit05_Conga_Mid.aif`), rate: 0.8 }],
    rattle: () => [drum(0.3, -0.4, 0.2, `${LIVE}/SS_Kit04_Maraca.aif`, `${FUNK}/SS_Kit05_Maraca.aif`), model()],
    marimba: () => [model(1.3)],
    chant: () => [{ kind: 'voices', dir: `${VOICES}/Sustain/Tom Sustain/Solo Tom Ahh`, copies: 7, gain: 0.34, send: 0.35 }, model(0.5)],
    hum: () => [{ kind: 'voices', dir: `${VOICES}/Sustain/Tom Sustain/Solo Tom Oh`, copies: 4, gain: 0.15, send: 0.9 }, model(0.4)],
  },
}
