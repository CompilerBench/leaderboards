export type Corner = 0 | 1
/** Who took a round: a, b, or = when both numbers are the same or one is missing. */
export type Verdict = 'a' | 'b' | '='
export type AxisId = 'expressiveness' | 'dev-loop' | 'startup' | 'peak' | 'memory' | 'disk'
export type Unit = 'tokens' | 'x' | 'ms' | 'MiB'

export interface Mark { tile: string; ink: string; path: string }
/** paint says which of tile and ink follows a visitor's recolour. */
export interface Logo extends Mark {
  paint: 'tile' | 'ink'
  /** The same mark in its own colours: [colour, path] in the order they are painted. */
  parts?: [color: string, path: string][]
}
/** How a speech balloon is drawn. The parts are in ring/balloon.ts. */
export interface Balloon { shape: string; tail: string; letters: string; marks: string[]; move?: string }
export type Mood = 'enter' | 'taunt' | 'hit' | 'hurt' | 'close' | 'spar' | 'win' | 'lose' | 'draw' | 'nocontest'

/** Numbers for a language's own page. None of them score. */
export interface More {
  /** Warm milliseconds, MiB and first-answer milliseconds per job. */
  jobs: Record<string, [number, number, number]>
  still: number
  release: [ms: number, mib: number] | null
  cores: number
  disk: [app: number, runtime: number, workshop: number] | null
  packages: string[]
}

/** One part of a fighter's gear. Positions are in the drawing: 100 is the middle and y points down. */
export interface Part {
  part: string
  at?: number[]
  points?: number[][]
  pins?: number[][]
  path?: string
  wide?: number
  tall?: number
  deep?: number
  thick?: number
  long?: number
  size?: number
  /** Degrees, clockwise. */
  lean?: number
  folds?: number
  flare?: number
  wind?: number[]
  /** The face it sits on, and how far it sticks out of it. */
  side?: string
  out?: number
  pair?: boolean
  paint?: string
  color?: string
  move?: string
}

/** One way to run a language: a compiler, an engine, a mode. */
export interface RawSkin {
  id: string
  name: string
  how: string
  /** What it wears, as parts from engine/assets/gear.json. */
  wears?: Part[]
  /** The colour of its gear. */
  color?: string
  badge?: Mark
  /** How it runs, what it is built on, how it manages memory, and its style. Empty when nobody said. */
  tags: string[]
  /** The tags that only hold for its dev builds. */
  dev?: string[]
  /** The fighter its compiler is written in, unless that is its own language. */
  made?: string
  version?: string
  score?: number
  /** One per stat, lower is better. Logarithms, so a difference is how many times apart. Null where nothing was measured. */
  loads?: (number | null)[]
  parts?: (number[] | null)[]
  more?: More
}
export interface Source { tokens: number; lines: number; bytes: number; gzip: number; changes: Record<string, number>; /** Tokens of each program that has a file of its own. */ programs: Record<string, number> }

interface Language {
  id: string
  name: string
  color: string
  /** Up to six special moves. Which one it throws is drawn by lot. */
  moves: Record<string, Move>
  /** Outlines it brought for its own moves. */
  shapes?: Record<string, string>
  url?: string
  code?: string
  logo?: Logo
  source?: Source
  /** Its own lines and moves for the show. */
  show?: Partial<Record<Mood, string[]>> & { entrance?: string; victory?: string; defeat?: string }
}
export interface RawFighter extends Language { skins: RawSkin[] }

/** Whoever stands in the ring: a language wearing one of its skins. */
export interface Fighter extends Language {
  /** The language. Its skins share it, and the logo, colour and moves that come with it. */
  lang: string
  /** The colour it came with, for the reset button. */
  own: string
  skin: RawSkin
  /** Null until somebody measured it. */
  loads: (number | null)[] | null
}

/** engine/assets/showtime.json, without the per-language part. */
export interface Showtime {
  entrances: string[]
  victories: string[]
  defeats: string[]
  anyone: Record<Mood, string[]>
  balloons: { styles: Record<string, Balloon>; moods: Record<Mood, string[]>; content: { when: string; style: string }[] }
  /** From everybody's look.json: by pair, such as java+typescript, then by speaker. Line by line, the second answers the first under meet. */
  rivals: Record<string, Record<string, Partial<Record<Mood | 'meet', string[]>>>>
}

/** One special move, from fighters/<language>/look.json. */
export interface Move {
  name: string
  /** The language feature it is named after. */
  feature: string
  icon: string
  /** What the body does. See GROUPS in motion/moves.ts for the words. */
  script: string
  /** What everybody sees and hears. See EFFECTS in motion/show.ts for the words. */
  fx: string[]
}

/** One round, and the belt that goes with it. Its words are in src/words. */
export interface Axis { id: AxisId; parts: { id: string; unit: Unit }[] }
/** One place per language. `skin` is the one that earned it. */
export interface Rank { id: string; skin: string; score: number; wins: number; losses: number; draws: number }

/** What engine/roster.py writes into the page. */
export interface RawData {
  /** Ladder order, best skin first. */
  fighters: RawFighter[]
  axes: Axis[]
  /** Every tag there is, by the question it answers. */
  tags: Record<string, string[]>
  groups: Record<string, string[]>
  chores: string[]
  /** What moves are made of. See engine/assets/effects.json. */
  effects: { combos: Record<string, string>; shapes: Record<string, string> }
  /** From this many points out of 100 a round is a big win: the widest third of all rounds. Null while nobody won one. */
  big: number | null
  /** The same for whole fights: from this score on it is a knockout. */
  knockout: number | null
  /** Per stat, the average over all languages where a really bad number rules you out: the worse the worse one is, the more that round counts. Null where a round always counts once. */
  usual: (number | null)[]
  show: Showtime
  /** Measured skins, in the order `verdicts` uses. */
  real: string[]
  /** One letter per round for every pair of measured skins. */
  verdicts: string
  /** The skin that beats every other language, per round. Null when nobody does. */
  holders: (string | null)[]
  bonus: { holder: string | null; values: Record<string, number> }
  ladder: Rank[]
  /** Closer to 50 than this is a draw. */
  draw: number
  measured: { rounds: number; date: string; system: string; arch: string; cpu: string; cpus: number; ci_run: string | null }
  join: string
  chat: string
}

export interface ArenaData extends Omit<RawData, 'fighters'> {
  /** One per language, in its best skin. */
  fighters: Fighter[]
  /** How far behind the best the radar centre is, per stat. */
  span: number[]
  /** Every skin of every language. The best ones are the same objects as in `fighters`. */
  skins: Fighter[]
  /** The best measured load per round. */
  best: (number | null)[]
}
