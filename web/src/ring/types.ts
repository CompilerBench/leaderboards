import type { Balloon, Corner, Fighter } from '../lib/types'
import type { Pose } from '../motion/clip'
import type { RadarPicture } from '../lib/radar'
import type { Show } from '../motion/particles'

/** Where a fighter stands, in page pixels inside the canvas. */
export interface Spot { x: number; floor: number; width: number }
/** A place on the page, by its middle. */
export interface Box { x: number; y: number; width: number; height: number }
export interface Hit { on: Corner; power: number; clean: boolean }

export interface RingOptions {
  /** 1 is normal, less is slow motion. */
  speed: () => number
  /** Draw only when something changes, for people who asked for less motion. */
  still: boolean
  /** Hears how far the stage is, from 0 to 1. At 1 the first picture is up. 0 again means it stopped, or broke. */
  tell?: (done: number) => void
}

/**
 * What the page can ask of the 3D stage. It knows nothing about three.js.
 * Places, fighters and balloons take a moment. They are built in small pieces, and what was there before stays until they are done.
 */
export interface Ring {
  /** `bars` is how much of the top the life bars cover, `chart` is where the six stats are drawn. */
  size(width: number, height: number, spots: [Spot, Spot], bars: number, chart: Box | null): void
  dress(corner: Corner, fighter: Fighter, color: string): void
  pose(corner: Corner, pose: Pose, distance: number): void
  /** Puts a white flag in the raised glove. */
  surrender(corner: Corner, yes: boolean): void
  scene(n: number): void
  pick(corner: Corner): void
  hit(hit: Hit): void
  /** Puts a comic balloon over a fighter. An empty line takes it away. */
  say(corner: Corner, line: string, style: Balloon | null): void
  /** 0 is a quiet room, 1 is a riot. */
  mood(level: number): void
  /** A close-up of one corner, for its big moment. Null steps back again. */
  focus(corner: Corner | null): void
  /** The six stats, for the board behind the fighters. */
  chart(picture: RadarPicture): void
  /** Puts that board up or takes it down. */
  board(up: boolean): void
  /** Sparks, words and flying objects, in page pixels. */
  show: Show
  /** A shock that runs through the picture and bends it, from a spot in page pixels. */
  ripple(at: { x: number; y: number }, power: number): void
  /** The fight is over. Null clears it all up again. */
  result(winner: Corner | null): void
  /** Calls this after every picture, while the canvas can still be read. Null stops it. */
  film(see: (() => void) | null): void
  /** The pointer, from -0.5 to 0.5 across the stage. */
  look(x: number): void
  /** Resolves when everything asked for so far has been built and drawn. Fails if the stage broke. */
  ready(): Promise<void>
  stop(): void
}
export type CreateRing = (canvas: HTMLCanvasElement, options: RingOptions) => Ring

/** What a picture from the booth shows, in units of the stage. */
export interface View { left: number; right: number; bottom: number; top: number }
/** Room for wings, jumps and raised fists around the 1.8 by 1.82 box of FighterSprite. */
export const FIGHTER_VIEW: View = { left: -1.75, right: 1.75, bottom: -0.2, top: 2.85 }
export const BELT_VIEW: View = { left: -1.98, right: 1.98, bottom: -0.86, top: 0.96 }
