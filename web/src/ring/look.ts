/** How the ring is drawn, apart from the lamps of each place. A new style is a new set of these. */
export interface Look {
  /** Proportions. Big hands, short legs and round corners are what makes a fighter cute. */
  build: { glove: number; boot: number; limb: number; /** How much shorter the legs are. */ squat: number }
  shade: {
    /** How much light it takes to leave the shadow, and how wide the edge between them is. */
    step: number
    soft: number
    /** 0 paints flat tones, 1 follows the lamp all the way. */
    real: number
    /** How much of the light in the room reaches the shadow. */
    room: number
    /** Colour that bleeds along the edge of the shadow, the way it does through cloth and skin. */
    bleed: number
    /** Depth of leather, cloth and felt. */
    grain: number
    /** Parallel pen strokes in the shadow. */
    hatch: number
  }
  /** The coloured light from behind. `white` is how far it goes from the colour of the thing to the colour of the lamp. */
  rim: { wide: number; much: number; white: number }
  /** Highlights: how strong, and whether they have a hard edge. */
  shine: { much: number; hard: boolean }
  line: {
    /** Pixels around the outside, 0 for no ink, and how much of that is left for lines inside. */
    wide: number
    inner: number
    color: string
    /** How much the line takes the colour of what it goes around. */
    own: number
    /** Uneven, like a brush. */
    rough: number
  }
  back: { blur: number; haze: number; line: number }
  picture: { film: number; glow: number; color: number; contrast: number; grain: number; edge: number; /** Dirt and dark where things touch. */ touch: number }
  /** The frame that flashes when something really connects. */
  impact: { paper: string; ink: string }
}

export const LOOK: Look = {
  build: { glove: 1.5, boot: 1.28, limb: 1.36, squat: 0.17 },
  shade: { step: 0.3, soft: 0.3, real: 0.6, room: 1, bleed: 0.3, grain: 1, hatch: 0 },
  rim: { wide: 0.5, much: 1.5, white: 0.5 },
  shine: { much: 0.5, hard: false },
  line: { wide: 0, inner: 0.6, color: '#120a18', own: 0.4, rough: 0 },
  back: { blur: 0.95, haze: 0.07, line: 0 },
  picture: { film: 0.7, glow: 0.9, color: 1.14, contrast: 1.08, grain: 0.008, edge: 0.3, touch: 0.8 },
  impact: { paper: '#ffffff', ink: '#14101f' },
}
