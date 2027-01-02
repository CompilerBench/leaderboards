import { both, grab, land, lit, loosen, pace, sample, seq, settle, snap, times, to, wait } from './clip'
import { near } from './contact'
import type { Clip, Dice, Pose } from './clip'

const REST: Pose = { uf: 0, lf: 0, ub: 0, lb: 0, tf: 0, sf: 0, tb: 0, sb: 0, glove: 0, lean: 0, sy: 0, sx: 0 }
const COCK: Pose = { uf: 48, lf: -24, lean: -10, sy: -0.03 }
const TUCK: Pose = { uf: 60, lf: -40, ub: -60, lb: 40, tf: -70, sf: 80, tb: -40, sb: 80 }
const STRIDE: Pose = { tf: -42, sf: 14, tb: 44, sb: 20 }
const HIPS: Pose = { uf: 20, lf: -120, ub: -20, lb: 117 }
const UP: Pose = { uf: -99, lf: 74, ub: 99, lb: -77 }
export const GUARD: Pose = { uf: -58, lf: -22, ub: -96, lb: 34, sy: -0.06, lean: -5 }

/** Up and down again while something else goes on. */
const hop = (y: number, ms: number) => seq(to({ y }, ms / 2, 'out'), to({ y: 0 }, ms / 2, 'in'))
const thump = (ms = 110) => seq(to({ sy: -0.2, sx: 0.12 }, 50), to({ sy: 0, sx: 0 }, ms, 'back'))
const strike = (wind: Pose, hit: Pose, ms = 80, windMs = 110, holdMs = 90) => seq(to(wind, windMs), land(to(hit, ms, 'in')), wait(holdMs), to({ ...REST, y: 0 }, 130))
/** Whole turns around itself, like a top. */
const spin = (turns: number, ms: number) => seq(to({ turn: 360 * turns }, ms, 'flat'), snap({ turn: 0 }))
const ARMS: Pose = { uf: 0, lf: 0, ub: 0, lb: 0, glove: 0, af: 0, ab: 0 }
/** Both hands pushed out in front, and both pulled back to the hip with a ball of light between them. */
const PALMS: Pose = { uf: -40, lf: 97, ub: -150, lb: 95 }
const CUP: Pose = { uf: 58, lf: -52, ub: -24, lb: -30, lean: -13, sy: -0.16, tf: -16, tb: 18 }
const shiver = (n: number, by = 0.011) => times(n, seq(to({ x: -by }, 24), to({ x: by }, 24)))
/** One fist after the other, each as long as a spear. */
const fists = (n: number, ms: number) => seq(...Array.from({ length: n }, (_, i) => {
  const up = ((i * 7) % 5) * 6
  // Both arms stay up, and work like pistons.
  const out: Pose = { uf: -40 - up, lf: 97, af: i % 2 ? -0.25 : 0.75, ub: -150 + up, lb: 95, ab: i % 2 ? 0.75 : -0.25 }
  return seq(land(to({ ...out, lean: i % 2 ? 13 : 9, glove: 0.3 }, ms * 0.62, 'in')), wait(ms * 0.38))
}))
const step = (ms: number) => seq(to({ tf: -34, tb: 30, uf: 24, ub: 22, lean: 5 }, ms / 2, 'both'), to({ tf: 26, tb: -30, uf: -18, ub: -20, lean: 2 }, ms / 2, 'both'))

/**
 * Where the arms point, seen from the front: 0 is ahead, 90 up, 180 behind, -90 down. First the upper half, then the lower
 * half, then how much longer the arm gets. These fighters have short arms, and the people on the covers don't.
 */
type Reach = [upper: number, lower: number, longer: number]
const arms = (front: Reach, back: Reach): Pose => {
  const near = (deg: number) => ((deg + 540) % 360) - 180
  const uf = near(-41 - front[0])
  const ub = near(221 - back[0])
  return { af: front[2], uf, lf: near(63 - uf - front[1]), ab: back[2], ub, lb: near(117 - ub - back[1]) }
}

/**
 * The words a script can use. Groups are what `@name` picks from.
 * Adding a move means adding one line here. Everything can follow everything.
 */
export const GROUPS = {
  windup: {
    crouch: to({ sy: -0.18, sx: 0.08, uf: 40, ub: -30 }, 170),
    rattle: times(4, seq(to({ x: -0.012, lean: -2 }, 28), to({ x: 0.012, lean: 2 }, 28))),
    bounce: times(2, both(hop(0.9, 150), to({ uf: -20 }, 150))),
    flourish: seq(to({ uf: -360, lf: 40 }, 300, 'both'), snap({ uf: 0 }), to({ lf: 0 }, 60)),
    beckon: seq(to({ uf: -40, lf: 97, lean: -6 }, 120), times(2, seq(to({ lf: 20 }, 70), to({ lf: 90 }, 70)))),
    crack: seq(to({ ...HIPS, lean: -8 }, 140), to({ lean: 8 }, 120), to(REST, 90)),
    swell: to({ sx: 0.5, sy: 0.5 }, 320, 'back'),
    charge: seq(to({ ...UP, uf: 60, lf: -80, ub: -60, lb: 80, sy: -0.12 }, 160), times(6, seq(to({ x: -0.01 }, 26), to({ x: 0.01 }, 26)))),
    inhale: to({ lean: -16, sx: 0.16, sy: 0.05, uf: 60, ub: -50 }, 340, 'both'),
    levitate: seq(to({ y: 1.6, uf: -50, lf: 60, ub: 50, lb: -60, tf: 20, tb: -20 }, 340, 'both'), wait(90)),
    whistle: seq(to({ uf: -70, lf: -70 }, 140), wait(140)),
    ponder: seq(to({ uf: -38, lf: -68, lean: 5 }, 170), wait(170)),
    /** Hands at the hip, and the light between them grows. */
    cup: lit('orb', seq(to(CUP, 150), shiver(8), wait(20))),
    /** The air itself gets heavy: it hovers, and pebbles go up around it. */
    powerup: lit('uplift', seq(to({ sy: -0.2, uf: 46, lf: -66, ub: -50, lb: 70, lean: 7 }, 130), both(to({ y: 0.9, sy: 0.07, sx: 0.05, lean: -7 }, 120, 'back'), to({ uf: 30, ub: -30 }, 120)), shiver(6, 0.008), to({ y: 0 }, 90, 'in'))),
    /** Slow circles with both arms, the way old masters do it. */
    kata: lit('trace', seq(to({ uf: -110, lf: 50, ub: 70, lb: -60, tf: -22, tb: 24, sy: -0.1 }, 170, 'both'), to({ uf: -40, lf: 97, ub: 20, lb: -100, lean: 6 }, 190, 'both'), to({ uf: 10, lf: -60, ub: -50, lb: 60, lean: -6 }, 150, 'both'))),
    wobble: times(2, seq(to({ sx: 0.25, sy: -0.25, hue: 120 }, 90), to({ sx: -0.2, sy: 0.22, hue: 240 }, 90))),
  },
  approach: {
    dash: both(to({ x: 1 }, 190, 'in'), to({ ...STRIDE, lean: 18 }, 90)),
    leap: seq(to({ sy: -0.2 }, 90), both(to({ x: 1, sy: 0 }, 330, 'flat'), hop(5.5, 330), to({ tf: -60, sf: 60, tb: 20, sb: 50 }, 140)), thump(80)),
    roll: both(to({ x: 1 }, 340, 'both'), to({ ...TUCK, sx: -0.14, sy: -0.14, y: -1.2 }, 90), seq(to({ rot: 360 }, 340, 'both'), snap({ rot: 0 }))),
    flip: seq(both(to({ x: 1 }, 400, 'flat'), hop(6.5, 400), to(TUCK, 130), seq(to({ rot: 360 }, 400, 'flat'), snap({ rot: 0 }))), thump(80)),
    slide: both(to({ x: 1 }, 260, 'out'), to({ lean: -34, tf: -64, sf: -20, tb: -20, sb: 60, sy: -0.12 }, 90)),
    blink: seq(to({ sx: -0.92, sy: 0.3, fade: 1 }, 110, 'in'), snap({ x: 1 }), wait(70), to({ sx: 0, sy: 0, fade: 0 }, 120, 'back')),
    stomp: seq(both(to({ x: 0.34 }, 130), hop(1.2, 130), to(STRIDE, 65)), both(to({ x: 0.67 }, 130), hop(1.2, 130), to({ tf: 40, tb: -40 }, 100)), both(to({ x: 1 }, 130), hop(1.2, 130), to(STRIDE, 100))),
    /** Three times gone and three times there, a little nearer each time. */
    flicker: lit('echoes', seq(...[0.36, 0.7, 1].map((x, i) => seq(to({ fade: 1, lean: 16 }, 46, 'in'), snap({ x }), wait(26), to({ fade: 0, lean: i === 2 ? 0 : 12 }, 50))), to({ lean: 0 }, 30))),
    handspring: seq(both(to({ x: 1 }, 380, 'flat'), seq(to({ rot: 360 }, 380, 'both'), snap({ rot: 0 })), to({ ...UP, tf: -14, tb: 20 }, 110), hop(1.6, 380)), to(REST, 70), thump(80)),
    moonwalk: seq(to({ lean: -10 }, 60), both(to({ x: 1 }, 420, 'flat'), times(2, seq(to({ tf: -30, tb: 30 }, 105), to({ tf: 30, tb: -30 }, 105))))),
    drill: both(to({ x: 1, y: 2.2 }, 280, 'in'), seq(to({ rot: 90 }, 100), wait(180), to({ rot: 0, y: 0 }, 70)), to({ uf: -80, lf: 95, tf: 20, tb: -10 }, 100)),
  },
  strike: {
    jab: strike(COCK, { uf: -40, lf: 97, lean: 12, glove: 0.5 }, 60, 80, 60),
    hook: strike({ uf: -100, lf: 100, lean: -12 }, { uf: -26, lf: 52, lean: 20, glove: 0.7 }),
    uppercut: strike({ uf: 66, lf: 16, sy: -0.2 }, { uf: -96, lf: 74, y: 2.8, lean: -10, sy: 0.12, glove: 0.8 }, 90, 130, 120),
    hammer: strike({ uf: -140, lf: 66, ub: 130, lb: -60, lean: -20, y: 1.4 }, { uf: -8, lf: 50, ub: -150, lb: 60, lean: 28, y: 0, glove: 0.9 }, 80, 170, 120),
    kick: strike({ tf: -50, sf: 60, lean: -6 }, { tf: -71, sf: -34, lean: -14, uf: 30, ub: 20 }),
    highkick: strike({ tf: -60, sf: 70 }, { tf: -106, sf: -24, lean: -28, uf: 40, ub: 30 }),
    sweepkick: strike({ sy: -0.24, lean: -10 }, { sy: -0.3, tf: -82, sf: -16, lean: -20 }),
    axekick: strike({ tf: -138, sf: -20, lean: -24 }, { tf: -56, sf: -30, lean: 12 }, 90, 190),
    headbutt: strike({ lean: -26, uf: 40, ub: -40 }, { lean: 44, uf: 60, ub: 40 }, 80, 150),
    bash: strike({ lean: -14, sx: -0.05 }, { lean: 14, sx: 0.2, sy: 0.08, uf: -58, lf: -22 }, 80, 120),
    dropkick: seq(to({ sy: -0.2 }, 90), both(land(to({ rot: -78, tf: 4, sf: -26, tb: -14, sb: -30 }, 130, 'in')), to({ y: 2.6 }, 130)), wait(80), to({ rot: 0, y: 0, ...REST }, 200, 'both')),
    roundhouse: seq(to({ uf: 40, ub: -30, sy: -0.06 }, 90), both(seq(land(to({ rot: 250 }, 150, 'in')), to({ rot: 360 }, 110), snap({ rot: 0 })), to({ tf: -84, sf: -30, y: 1.4 }, 90)), to({ ...REST, y: 0 }, 110)),
    flurry: seq(...[0, 1, 2, 3].map((n) => seq(to({ uf: 20, lf: 10, lean: 4 }, 34), land(to({ uf: -36 - n * 7, lf: 92 + n * 4, lean: 12, glove: 0.25 + n * 0.12 }, 46, 'in')), wait(24))), to(REST, 120)),
    flipkick: seq(to({ sy: -0.22 }, 100), both(hop(5, 340), to({ tf: -80, sf: -30 }, 90), seq(land(to({ rot: -140 }, 140, 'flat')), to({ rot: -360 }, 200, 'out'), snap({ rot: 0 }))), to(REST, 90), thump()),
    cyclone: seq(both(times(2, seq(to({ rot: 360 }, 130, 'flat'), snap({ rot: 0 }))), to({ uf: -40, lf: 97, ub: -30, lb: 80 }, 80), to({ y: 1 }, 100)), land(wait(0)), both(seq(to({ rot: 360 }, 170, 'flat'), snap({ rot: 0 })), to({ y: 0 }, 170)), to(REST, 110)),
    cannonball: seq(both(hop(7, 340), to({ ...TUCK, sx: -0.1, sy: -0.1 }, 110), seq(to({ rot: 720 }, 340, 'flat'), snap({ rot: 0 }))), land(wait(0)), thump(140), to(REST, 110)),
    /** Out of a deep crouch, fist first, and up like a corkscrew. */
    skyuppercut: seq(
      to({ sy: -0.36, sx: 0.1, lean: 12, uf: 70, lf: 14, ub: -46, lb: 30 }, 150, 'both'),
      lit('spiral', both(
        seq(land(to({ uf: -99, lf: 74, ub: 40, lb: 40, glove: 0.9, lean: -4, sy: 0.14, sx: -0.05, tf: -52, sf: 70, tb: 6, sb: 16 }, 90, 'in')), wait(150), land(wait(0)), wait(250)),
        seq(to({ y: 7.6 }, 400, 'out'), to({ y: 0 }, 260, 'in')),
        seq(wait(60), spin(2, 480)),
      )),
      thump(90), to({ ...REST, y: 0 }, 110),
    ),
    /** One leg out, and then it is a propeller. */
    whirlkick: seq(
      to({ sy: -0.24, lean: -6, uf: 40, ub: -40 }, 110),
      lit('gale', both(
        seq(to({ y: 2.7 }, 130, 'out'), wait(390), to({ y: 0 }, 120, 'in')),
        seq(to({ tf: -84, sf: -30, tb: 26, sb: 74, uf: -60, lf: 30, ub: 70, lb: -40, sy: 0 }, 110), wait(430), to({ tf: 0, sf: 0, tb: 0, sb: 0 }, 100)),
        seq(wait(40), spin(3, 510)),
        seq(...[140, 170, 170].map((ms) => land(wait(ms)))),
      )),
      to({ ...REST, y: 0 }, 100), thump(80),
    ),
    /** More fists than anybody can count. */
    hundredfists: lit('barrage', seq(to({ ...PALMS, af: -0.25, ab: -0.25, lean: -8 }, 90), fists(9, 62), to({ af: -0.2, ab: -0.2, glove: 0 }, 40), to({ uf: -10, lf: 70, af: -0.3, lean: -12 }, 70), land(to({ uf: -46, lf: 97, af: 0.6, lean: 12, glove: 0.6 }, 60, 'in')), wait(110), to({ af: 0, ab: 0, glove: 0 }, 50), to({ ...REST, ...ARMS }, 120))),
    /** Backwards over its own head, and the foot draws a blade in the air. */
    crescentkick: seq(
      to({ sy: -0.36, sx: 0.1, lean: 6, uf: 30, ub: -30 }, 210, 'both'),
      lit('crescent', both(hop(6.4, 460), seq(to({ tf: -86, sf: -34, tb: -30, sb: 60, uf: -50, ub: 60, sy: 0 }, 90), wait(250), to({ tf: 0, sf: 0, tb: 0, sb: 0 }, 110)), seq(land(to({ rot: -130 }, 130, 'flat')), to({ rot: -360 }, 290, 'out'), snap({ rot: 0 })))),
      to({ ...REST, lean: 0 }, 90), thump(90),
    ),
    /** Takes the other one along: up, upside down, and into the floor. */
    corkscrew: seq(
      to({ ...PALMS, uf: -52, ub: -140, lean: 10, sy: -0.1 }, 110),
      grab(
        seq(to({ lean: 0, x: 0 }, 60), both(seq(to({ y: 10.5 }, 300, 'out'), wait(70), to({ y: 1 }, 190, 'in')), seq(to({ rot: -180 }, 300, 'both')), seq(wait(60), spin(3, 500)), to({ uf: -90, ub: 90, tf: -30, tb: 30 }, 140)), to({ sy: -0.34, sx: 0.22, y: 0 }, 40), to({ sy: 0, sx: 0 }, 120, 'back'), both(hop(3.4, 300), to({ rot: -360 }, 300, 'flat'), to({ x: -0.1 }, 300)), snap({ rot: 0 }), thump(), to({ ...REST, x: 0, y: 0 }, 220, 'both')),
        lit('driller', seq(wait(60), land(both(seq(to({ y: 9.4 }, 300, 'out'), wait(70), to({ y: 0 }, 190, 'in')), seq(to({ rot: 180 }, 300, 'both')), seq(wait(40), spin(3, 520)), to({ tf: -26, tb: 26 }, 120))))),
      ),
      wait(70), both(hop(3, 280), to({ rot: 360 }, 280, 'flat')), snap({ rot: 0 }), to({ ...REST, y: 0 }, 110),
    ),
    /** Gone, and then right above. */
    shadowdrop: seq(
      to({ sx: -0.9, sy: 0.3, fade: 1 }, 90, 'in'), lit('echoes', to({ y: 10, sx: 0, sy: 0, rot: 24, tf: -74, sf: -30, tb: 26, sb: 74, uf: 50, ub: -40 }, 130)), to({ fade: 0 }, 60),
      wait(50), land(to({ y: 0, rot: 0, lean: -16 }, 110, 'in')), wait(90), to({ ...REST, y: 0 }, 130), thump(70),
    ),
    /** The room holds its breath. So does the other one. */
    standstill: seq(
      lit('eclipse', seq(to({ uf: 40, lf: -100, ub: -60, lb: 60, lean: -12, sy: -0.1 }, 120, 'both'), wait(400))),
      fists(3, 78), to({ af: -0.2, ab: -0.2 }, 40), to({ ...ARMS, uf: 66, lf: 16, sy: -0.24, lean: 8 }, 120), land(to({ uf: -96, lf: 74, y: 3.4, glove: 1, lean: -10, sy: 0.12 }, 80, 'in')), wait(140), to({ ...REST, y: 0 }, 150),
    ),
    /** Both arms out, and around it goes. */
    lariat: seq(to({ uf: 40, ub: -40, sy: -0.12 }, 90), lit('gale', both(to({ uf: -52, lf: 62, ub: 54, lb: -66, af: 0.35, ab: 0.35, lean: 4 }, 90), spin(3, 480), seq(...[110, 160, 160].map((ms) => land(wait(ms)))))), to({ ...REST, ...ARMS }, 120)),
    /** Running up somebody, step by step. */
    bicycle: seq(to({ sy: -0.24 }, 90), both(hop(4.6, 520), seq(...[0, 1, 2].map((i) => seq(land(to(i % 2 ? { tb: -92, sb: -20, tf: -10, sf: 84 } : { tf: -92, sf: -28, tb: 10, sb: 84 }, 105, 'in')), wait(25)))), to({ lean: -20, uf: 50, ub: -40 }, 90)), to({ ...REST, y: 0 }, 110), thump(80)),
    risingknee: seq(to({ sy: -0.26, lean: 10 }, 100), lit('spiral size=0.7', both(hop(5.2, 420), land(to({ tf: -112, sf: 104, tb: 16, sb: 20, lean: -8, uf: 44, ub: -60, sy: 0.08 }, 100, 'in')))), to({ ...REST, y: 0 }, 110), thump(80)),
    slamdown: seq(to({ y: 8, uf: -90, ub: 90 }, 240), wait(90), land(to({ y: 0, tf: -80, sf: 20, tb: -80, sb: 20, sy: -0.2 }, 90, 'in')), wait(90), to(REST, 150)),
  },
  cast: {
    push: strike({ uf: 50, lf: -30, ub: -30, lean: -14 }, { uf: -40, lf: 97, ub: -150, lb: 95, lean: 14, glove: 0.3 }, 80, 200, 260),
    smite: strike({ uf: -100, lf: 76, ub: 100, lb: -78, y: 1.2, lean: -8 }, { uf: -30, lf: 80, ub: 60, lb: -40, y: 0, lean: 16 }, 90, 240, 220),
    breathe: strike({ lean: -20, sx: 0.14 }, { lean: 20, sx: -0.04, uf: 60, ub: -50 }, 100, 150, 380),
    aim: strike({ uf: -30, lf: 60 }, { uf: -40, lf: 97, lean: -7 }, 60, 200, 260),
    ground: strike({ uf: -120, lf: 70, y: 1.6 }, { uf: 24, lf: 30, sy: -0.22, lean: 26, y: 0, glove: 0.5 }, 90, 180, 240),
    pull: strike({ uf: -40, lf: 97, ub: -140, lb: 90, lean: 12 }, { uf: 50, lf: -20, ub: -50, lb: 20, lean: -22 }, 120, 200, 200),
    /** The old one: gather it at the hip, and push it out with both hands. */
    wavefist: seq(
      lit('orb', seq(to({ ...CUP, x: 0 }, 130), shiver(8))),
      to({ ...PALMS, lean: 16, sy: -0.1, af: 0.14, ab: 0.14, glove: 0.25, x: 0 }, 70, 'in'), lit('surge', land(wait(270))), wait(190), to({ ...REST, ...ARMS }, 150),
    ),
    /** Everybody lends a little light. It gets big, and then it comes down. */
    sunfall: seq(
      lit('sunball', seq(to({ y: 3.2, uf: -104, lf: 60, ub: 104, lb: -62, tf: 10, tb: -14, sb: 30, lean: -5 }, 240, 'both'), wait(400))),
      to({ uf: -30, lf: 80, ub: -150, lb: 80, lean: 20 }, 90, 'in'), lit('surge color=gold size=1.6', land(wait(230))), to({ ...REST, y: 0 }, 220, 'both'),
    ),
    hurl: seq(both(seq(to({ rot: 360 }, 260, 'in'), snap({ rot: 0 })), to({ uf: -40, lf: 97 }, 200)), land(to({ uf: -30, lf: 90, lean: 20 }, 60)), wait(200), to(REST, 130)),
    /** Underarm, low and polite, as if there were ten pins over there. */
    bowl: seq(to({ uf: 88, lf: 10, af: 0.3, ub: -60, lb: 60, lean: -6, sy: -0.08 }, 210, 'both'), land(to({ uf: -24, lf: 87, af: 0.35, ub: 50, lb: -30, lean: 24, sy: -0.2, tf: -44, sf: 46, tb: 46, sb: 14 }, 140, 'in')), wait(260), to({ ...REST, ...ARMS }, 170)),
    /** Both hands high, and then together. The air between them has to go somewhere. */
    clap: seq(to({ ...UP, af: 0.3, ab: 0.3, lean: -14, sy: 0.05 }, 220, 'both'), lit('ripple at=me', land(to({ ...PALMS, af: 0.35, ab: 0.35, lean: 14, sy: -0.1 }, 80, 'in'))), wait(240), to({ ...REST, ...ARMS }, 150)),
    /** A deep breath, and then the loudest word it knows. */
    roar: seq(to({ lean: -24, sx: 0.16, sy: 0.08, uf: 60, ub: -60 }, 300, 'both'), lit('heartbeat n=3', land(to({ lean: 22, sx: 0.06, sy: 0.1, uf: 70, lf: 20, ub: 60, lb: -20 }, 90, 'in'))), shiver(7), to({ ...REST, x: 0 }, 160)),
    /** One finger is enough. */
    flick: seq(to({ ...arms([0, 110, 0], [205, 200, 0]), lean: -3 }, 200, 'both'), wait(240), land(to({ ...arms([6, 0, 0.2], [205, 200, 0]), lean: 3, glove: 0.2 }, 36, 'in')), wait(300), to({ ...REST, ...ARMS }, 140)),
    /** One, two, and the whole orchestra on three. */
    conduct: seq(to({ ...arms([60, 90, 0.1], [120, 90, 0.1]), lean: -4 }, 150, 'both'), to({ ...arms([0, 40, 0.1], [175, 130, 0.1]), lean: 5 }, 150, 'both'), to({ ...arms([75, 100, 0.2], [105, 80, 0.2]), lean: -12, sy: 0.06 }, 190, 'both'), land(to({ ...arms([-10, 0, 0.3], [195, 185, 0.3]), lean: 18, sy: -0.12 }, 90, 'in')), wait(260), to({ ...REST, ...ARMS }, 150)),
    /** The fist goes over there. The rest of the body stays here. */
    telescope: seq(to({ uf: 56, lf: -24, ub: -50, lb: 40, lean: -16, sy: -0.1 }, 220, 'both'), land(to({ uf: -40, lf: 97, af: 3.4, ub: 50, lb: -20, lean: 10, sy: 0, glove: 0.6 }, 130, 'in')), wait(150), to({ af: 0, glove: 0, lean: -5 }, 190, 'back'), to({ ...REST, ...ARMS }, 140)),
  },
  exit: {
    hopback: both(to({ x: 0 }, 320, 'out'), hop(2.4, 320), to(REST, 200)),
    backflip: seq(both(to({ x: 0 }, 420, 'out'), hop(5.5, 420), seq(to(TUCK, 130), wait(140), to(REST, 150)), seq(to({ rot: -360 }, 420, 'flat'), snap({ rot: 0 }))), thump()),
    glide: both(to({ x: 0 }, 300, 'both'), to({ ...REST, lean: -10 }, 200)),
    blinkback: seq(to({ sx: -0.92, sy: 0.3, fade: 1 }, 100, 'in'), snap({ x: 0 }), wait(50), to({ ...REST, fade: 0 }, 130, 'back')),
    /** Only the echo walks home. */
    flickerback: lit('echoes', seq(to({ fade: 1, lean: -14 }, 60, 'in'), snap({ x: 0.45 }), to({ fade: 0.35 }, 60), to({ fade: 1 }, 50, 'in'), snap({ x: 0 }), to({ ...REST, fade: 0 }, 140))),
    swaggerback: seq(to({ ...HIPS, lean: -6 }, 100), both(to({ x: 0 }, 440, 'flat'), times(2, seq(to({ tf: 26, tb: -26 }, 110), to({ tf: -26, tb: 26 }, 110)))), to(REST, 110)),
    cartwheel: seq(both(to({ x: 0 }, 400, 'both'), seq(to({ rot: -360 }, 400, 'both'), snap({ rot: 0 })), to({ ...UP, tf: -30, tb: 30 }, 120)), to(REST, 110)),
    /** Undoes the way here. */
    rollback: both(to({ x: 0 }, 360, 'both'), seq(to({ ...TUCK, sx: -0.14, sy: -0.14, y: -1.2 }, 90), wait(170), to({ ...REST, y: 0 }, 100)), seq(to({ rot: -360 }, 360, 'both'), snap({ rot: 0 }))),
    /** It was on a rubber band all along. */
    springback: seq(to({ lean: 24, sx: 0.3, sy: -0.1, tf: -30, tb: 30 }, 170, 'out'), wait(50), both(to({ x: -0.05 }, 130, 'in'), to({ lean: -14, sx: -0.16, sy: 0.1 }, 130)), to({ sx: 0.16, sy: -0.16, lean: 4 }, 60), to({ ...REST, x: 0 }, 170, 'back')),
    bunnyhops: seq(...[0.64, 0.3, 0].map((x) => seq(both(to({ x }, 130, 'flat'), hop(1.9, 130), to({ tf: -34, sf: 46, tb: -30, sb: 46, uf: -50, lf: -30 }, 60)), to({ tf: 0, sf: 0, tb: 0, sb: 0, sy: -0.12 }, 35), to({ sy: 0 }, 30))), to(REST, 80)),
    pirouette: seq(both(to({ x: 0 }, 420, 'both'), spin(-2, 420), to({ ...arms([70, 100, 0.2], [110, 80, 0.2]), y: 0.5, tb: 30, sb: 70 }, 110)), to({ ...REST, ...ARMS, y: 0 }, 110)),
    /** Straight up, out of the picture, and down at home. */
    rocketback: seq(to({ sy: -0.3, sx: 0.12, uf: 40, ub: -40 }, 90), both(seq(wait(170), to({ x: 0 }, 130, 'flat')), seq(to({ y: 13 }, 230, 'out'), to({ y: 0 }, 210, 'in')), to({ ...UP, sy: 0.14, sx: -0.08 }, 90)), to({ ...REST, y: 0 }, 50), thump(90)),
    /** Thank you, thank you. No, really. */
    bowout: seq(to({ uf: 40, lf: -80, ub: -100, lb: 20, lean: 26 }, 140, 'both'), wait(70), both(to({ x: 0 }, 260, 'both'), to({ lean: -4 }, 200)), to(REST, 120)),
  },
  /** Seen it coming. Only used when nobody won the round, because a point always lands. */
  defend: {
    block: seq(to(GUARD, 90), wait(120), to({ x: -0.06, lean: -12 }, 60), wait(180), to({ ...REST, x: 0 }, 150)),
    duck: seq(to({ sy: -0.46, sx: 0.14, uf: 40, ub: -40 }, 90), wait(300), to(REST, 150, 'back')),
    sway: seq(to({ lean: -38, uf: 30, ub: -40 }, 110), wait(260), to(REST, 180, 'back')),
    parry: seq(to({ uf: 10, lf: -20 }, 80), to({ uf: -120, lf: 60, lean: -8, glove: 0.4 }, 70), wait(180), to(REST, 160)),
    sidestep: seq(both(to({ x: -0.16 }, 160), hop(1.6, 160)), wait(220), to({ x: 0 }, 220, 'both')),
    jumpover: both(hop(7.5, 520), seq(to({ tf: -80, sf: 90, tb: -80, sb: 90 }, 160), wait(200), to(REST, 160))),
    matrix: seq(to({ lean: -66, uf: -40, ub: 40, tf: 40, sf: 30, tb: 46, sb: 20 }, 170), wait(330), to(REST, 240, 'back')),
    kneeblock: seq(to({ ...GUARD, tf: -86, sf: 70 }, 90), wait(280), to(REST, 160)),
    spinaway: seq(both(to({ x: -0.14 }, 260), seq(to({ rot: -360 }, 260, 'both'), snap({ rot: 0 }))), wait(120), to({ x: 0 }, 220, 'both')),
    vanish: seq(to({ fade: 0.85, sx: -0.3 }, 80), wait(260), to({ fade: 0, sx: 0 }, 160, 'back')),
  },
  hurt: {
    reel: seq(to({ lean: -26, x: -0.07, uf: -50, ub: 40 }, 80), wait(120), to({ ...REST, x: 0 }, 300, 'both')),
    fold: seq(to({ lean: 34, x: -0.1, uf: 50, lf: -70, ub: -40, lb: 60, y: 0.5 }, 90), wait(200), to({ ...REST, x: 0, y: 0 }, 300, 'both')),
    launch: seq(both(to({ x: -0.16 }, 520, 'out'), hop(6, 520), seq(to({ rot: -360 }, 520, 'flat'), snap({ rot: 0 })), to({ uf: -90, ub: 90, tf: -30, tb: 30 }, 160)), thump(), to({ ...REST, x: 0 }, 260, 'both')),
    spinout: seq(both(to({ x: -0.12 }, 420), to({ uf: -80, ub: 80 }, 120), times(2, seq(to({ rot: -360 }, 210, 'flat'), snap({ rot: 0 })))), to({ ...REST, x: 0 }, 260, 'both')),
    skidback: seq(to({ x: -0.2, lean: 12, tf: -30, tb: 34 }, 260, 'out'), wait(100), to({ ...REST, x: 0 }, 300, 'both')),
    flatten: seq(to({ sy: -0.68, sx: 0.4 }, 70), wait(200), to({ sy: 0.18, sx: -0.1, y: 1 }, 130), to({ ...REST, y: 0 }, 200, 'back')),
    /** Off the wall at the far side, and back onto the floor. */
    wallbounce: seq(both(to({ x: -0.3 }, 260, 'out'), to({ y: 3.6 }, 260, 'out'), to({ rot: -96, uf: -80, ub: 80 }, 240, 'out')), to({ sx: -0.26, sy: 0.1 }, 50), wait(90), both(to({ x: -0.06, sx: 0, sy: 0 }, 260, 'both'), seq(to({ y: 4.4 }, 90, 'out'), to({ y: 0 }, 190, 'in')), to({ rot: -360 }, 280, 'flat')), snap({ rot: 0 }), thump(), to({ ...REST, x: 0 }, 220, 'both')),
    /** First nothing happens. Then the knees find out. */
    crumple: seq(to({ lean: -9 }, 60), wait(150), to({ lean: 12, sy: -0.3, uf: 40, lf: -50, ub: -30, lb: 40, x: -0.04 }, 260, 'both'), wait(160), to({ ...REST, x: 0 }, 280, 'both')),
    stagger: seq(to({ lean: -20, x: -0.05 }, 80), to({ lean: 14, x: -0.08, tf: -30 }, 170, 'both'), to({ lean: -12, x: -0.11, tb: 30 }, 170, 'both'), to({ ...REST, x: 0 }, 260, 'both')),
    /** Like a tree. It hits the floor, thinks about it, and flips back up. */
    timber: seq(to({ lean: -8 }, 110, 'both'), both(to({ rot: -88, x: -0.1, lean: 0 }, 280, 'in'), to({ y: -2.6 }, 280, 'in')), to({ y: -2.2 }, 60), to({ y: -2.6 }, 60, 'in'), wait(170), both(seq(to({ y: 4 }, 170, 'out'), to({ y: 0 }, 170, 'in')), to({ rot: -360 }, 340, 'both'), to({ tf: -50, sf: 60, tb: -30, sb: 60 }, 120)), snap({ rot: 0 }), to({ ...REST, x: 0 }, 220, 'both')),
    /** The feet stay. The head goes back and forth until somebody stops it. */
    bobble: seq(to({ lean: -32, x: -0.05, uf: -60, ub: 50 }, 70), ...[22, -16, 11, -6].map((lean) => to({ lean }, 120, 'both')), to({ ...REST, x: 0 }, 180, 'both')),
    /** Flat, long, flat, long. */
    accordion: seq(to({ sy: -0.56, sx: 0.3, x: -0.06 }, 60), to({ sy: 0.28, sx: -0.16 }, 120, 'both'), to({ sy: -0.36, sx: 0.2 }, 100, 'both'), to({ sy: 0.16, sx: -0.1 }, 100, 'both'), to({ sy: -0.14, sx: 0.08 }, 90, 'both'), to({ ...REST, x: 0 }, 220, 'both')),
    /** Round and round, slower and slower. */
    topspin: seq(both(to({ x: -0.16 }, 620, 'out'), to({ uf: -80, lf: 50, ub: 80, lb: -50, lean: -8 }, 100), seq(to({ turn: -1440 }, 620, 'out'), snap({ turn: 0 }))), to({ lean: 10 }, 130, 'both'), to({ ...REST, x: 0 }, 260, 'both')),
    /** Nobody said it could do that. Neither did it. */
    splits: seq(to({ lean: -10, x: -0.05 }, 60), to({ tf: -84, tb: 84, lean: 0, ...UP }, 170, 'in'), wait(240), to({ ...REST, x: 0 }, 260, 'both')),
    /** Every bolt in the body comes loose. */
    rattled: seq(to({ x: -0.08, lean: -12, sx: 0.08 }, 50), ...[1, -1, 1, -1, 1, -1, 1, -1].map((s) => to({ x: -0.08 + s * 0.016, lean: -6 + s * 7, sx: s * 0.07, sy: -s * 0.07, uf: -40 + s * 26, ub: 40 + s * 26 }, 42, 'flat')), to({ ...REST, x: 0 }, 260, 'both')),
  },
  idle: {
    shuffle: times(2, both(hop(0.5, 170), to({ lean: 2 }, 170))),
    jabair: seq(to({ uf: 20, lf: -10 }, 90), to({ uf: -30, lf: 80, lean: 5 }, 80), to(REST, 170)),
    lookback: seq(to({ lean: -7 }, 200, 'both'), wait(260), to({ lean: 0 }, 220, 'both')),
    knuckles: seq(to({ uf: 30, lf: -110, ub: -30, lb: 105 }, 200), to({ sy: -0.04 }, 90), to(REST, 220)),
    armroll: seq(to({ uf: -360 }, 520, 'both'), snap({ uf: 0 })),
    kickdust: seq(to({ tf: 24, sf: 40 }, 160), to({ tf: -24, sf: 0 }, 120), to(REST, 180)),
    wave: seq(to({ uf: -110, lf: 60 }, 160), times(2, seq(to({ lf: 95 }, 110), to({ lf: 50 }, 110))), to(REST, 190)),
    yawn: seq(to({ ...UP, af: 0.25, ab: 0.25, lean: -12, sy: 0.1 }, 420, 'both'), wait(280), to({ uf: 0, ub: 0, lf: 20, lb: -20, lean: 0, af: 0, ab: 0, sy: -0.06 }, 320, 'both'), to({ lf: 0, lb: 0 }, 100), to({ sy: 0 }, 160)),
    /** There was something on that shoulder. */
    dustoff: seq(to({ ...arms([100, 190, 0.5], [200, 190, 0]), lean: -3 }, 220, 'both'), times(3, seq(to({ lf: 20 }, 70), to({ lf: -30 }, 70))), to({ ...REST, ...ARMS }, 220)),
    toetap: seq(to({ ...HIPS, tf: -22, lean: -4 }, 180), times(4, seq(to({ sf: -24 }, 90), to({ sf: 6 }, 90))), to(REST, 180)),
    /** Three quick ones at nobody. */
    shadowbox: seq(to({ ...GUARD, lean: 4 }, 110), times(3, seq(to({ uf: -40, lf: 90, lean: 9 }, 60), to({ uf: -58, lf: -22, lean: 2 }, 90))), to(REST, 170)),
    airguitar: seq(to({ ...arms([-20, 60, 0.2], [-60, 20, 0.5]), lean: -10, tf: -20, tb: 20 }, 180), times(4, seq(to({ lb: 120, lean: -14 }, 70), to({ lb: 70, lean: -8 }, 70))), to({ ...REST, ...ARMS }, 200)),
    squats: seq(to(PALMS, 140), times(2, seq(to({ sy: -0.24, sx: 0.08 }, 180, 'both'), to({ sy: 0, sx: 0 }, 180, 'both'))), to(REST, 170)),
  },
} satisfies Record<string, Record<string, Clip>>

export const WORDS: Record<string, Clip> = Object.assign({ pause: wait(140) }, ...Object.values(GROUPS))

/**
 * The same idea, done another way. Who writes `uppercut` gets one of these, so every language has all of them without asking,
 * and no two fights look the same. Only what the eye sees changes.
 */
export const KIN: Record<string, string[]> = {
  uppercut: ['skyuppercut', 'risingknee'], flurry: ['hundredfists', 'bicycle', 'standstill'], roundhouse: ['whirlkick'], highkick: ['whirlkick', 'bicycle'], cyclone: ['lariat', 'whirlkick'],
  flipkick: ['crescentkick'], axekick: ['crescentkick', 'shadowdrop'], dropkick: ['shadowdrop'], slamdown: ['corkscrew', 'shadowdrop'], hammer: ['corkscrew'], hook: ['lariat'],
  push: ['wavefist', 'clap'], aim: ['wavefist', 'telescope', 'flick'], hurl: ['sunfall', 'bowl'], smite: ['sunfall', 'conduct'], breathe: ['roar'],
  blink: ['flicker'], blinkback: ['flickerback'], hopback: ['bunnyhops', 'springback'], backflip: ['rollback', 'rocketback'], glide: ['pirouette', 'bowout'], flip: ['handspring'], charge: ['powerup', 'cup'], levitate: ['powerup'], ponder: ['kata'], crouch: ['cup'],
}

/**
 * Reads a script. A space means "then", + means "at the same time", | means "one of these",
 * and @group means "anything from that group". For example: `@windup leap uppercut|hammer backflip`
 * `simple` leaves out every move that brings its own light or takes the other one along.
 */
export function perform(script: string, roll: Dice = Math.random, simple = false): Clip {
  const one = <T>(list: T[]) => list[Math.floor(roll() * list.length)]!
  const word = (name: string): Clip => {
    const group = name.startsWith('@') ? GROUPS[name.slice(1) as keyof typeof GROUPS] : undefined
    if (group) return one(Object.values(group).filter((c: Clip) => !simple || (!c.fx?.length && !c.take)))
    if (!WORDS[name]) throw new Error(`No move called ${name}`)
    return WORDS[simple ? name : one([name, ...(KIN[name] ?? [])])]!
  }
  const parts = script.trim().split(/\s+/).map((part) => both(...one(part.split('|')).split('+').map(word)))
  return settle(loosen(seq(...parts), roll))
}

/** A normal attack: in, one clean shot, and out again. It must never look better than a special move, so nothing in here glows. */
export const PLAIN = ['@approach jab|hook|uppercut @exit', '@approach kick|highkick|sweepkick @exit', 'bounce @approach jab hook @exit', 'dash|slide bash|headbutt hopback|glide', 'crouch leap axekick|flipkick hopback|cartwheel', '@approach roundhouse @exit']
/** A big win by somebody who brought no moves. */
export const BARE = { script: '@windup @approach @strike @exit', fx: ['gather', 'blast + shockwave + ripple'] }
/** What they do while the camera is on their face. */
export const POSES = ['charge', 'levitate', 'flourish crack', 'swell', 'crack flourish', 'inhale', 'beckon', 'powerup', 'kata', 'cup']

export type Defense = keyof typeof GROUPS.defend
/** These stop the blow. The others are simply not there when it arrives. */
export const STOPS: Defense[] = ['block', 'parry', 'kneeblock']

export interface Scene {
  /** What each corner does. */
  clips: [Clip, Clip]
  /** When blows connect, and on whom. */
  lands: { ms: number; on: 0 | 1; clean: boolean; defense?: Defense }[]
  ms: number
}

/** How far one blow of a series pushes the other one back, as a part of the way between them. All of them together get no further than ALL. */
const PUSH = 0.024
const ALL = 0.14
/** That way is about so many fighters long. */
const WAY = 2.2
/** Whoever is hit again is still leaning back, so the next fist has to come so many widths nearer. */
const LEAN = 0.14
/** The last blow of a series sends them flying this far. */
const FLY = 0.3

/** A blow in the middle of a series: head and shoulders fly back, and before they are up again the next one is there. */
const jolt = (n: number, back: number, room: number): Clip => {
  const quick = Math.min(45, room * 0.35)
  // Once over the one side and once over the other.
  const side = n % 2 ? 1 : -1
  return seq(
    to({ lean: -31 - side * 4, turn: 24 * side, x: -back, sx: -0.13, sy: 0.07, uf: -80, lf: 40, ub: 70, lb: -40, tf: -22, tb: 20 }, quick),
    to({ lean: -15, turn: 8 * side, sx: 0.03, sy: -0.05, uf: -36, lf: 14, ub: 34, lb: -14 }, room - quick, 'both'),
  )
}

/**
 * One attacks and the other one takes it. Blows stop where they touch: the attacker stands as far away as its arm is long.
 * In a series every blow pushes a little, the attacker comes after, and the last one pushes hard. `answer` is how that one is taken.
 */
export function trade(plan: Clip, answer: Clip, attacker: 0 | 1 = 0): Scene {
  const blows = plan.lands.length ? plan.lands : [plan.ms * 0.5]
  const last = blows.at(-1)!
  // A throw says what the other one does, from the grip to getting up.
  const until = plan.take ? plan.take.at : last
  const early = blows.filter((ms) => ms < Math.min(last, until))
  const each = Math.min(PUSH, ALL / Math.max(1, early.length))

  const near_ = blows.flatMap((ms, i) => {
    const p = sample(plan, ms)
    // A throw holds on, and whoever strikes from afar stays there.
    return (p.x ?? 0) < 0.5 || (plan.take && ms >= plan.take.at) ? [] : [{ at: ms, v: near(p) + Math.min(i, early.length) * each * WAY + (i ? LEAN : 0), ease: 'both' as const }]
  })
  const act: Clip = near_.length ? { ...plan, keys: { ...plan.keys, near: [{ ...near_[0]!, at: 0 }, ...near_] } } : plan

  let before = wait(0)
  early.forEach((ms, i) => { before = seq(before, wait(Math.max(0, ms - before.ms)), jolt(i, (i + 1) * each, Math.min(210, (early[i + 1] ?? until) - ms))) })
  if (before.ms) before = seq(before, to({ turn: 0 }, 1))
  let end = plan.take?.clip ?? answer
  const far = Math.max(0, ...(end.keys.x ?? []).map((k) => -k.v))
  if (early.length > 1 && !plan.take && far) end = { ...end, keys: { ...end.keys, x: end.keys.x!.map((k) => ({ ...k, v: k.v * Math.max(1, FLY / far) })) } }
  const take = seq(before, wait(Math.max(0, until - before.ms)), end)
  return { clips: attacker ? [take, act] : [act, take], ms: Math.max(act.ms, take.ms), lands: blows.map((ms) => ({ ms, on: attacker ? 0 : 1, clean: true })) }
}

/** Someone wins the round. The other one takes every hit. Without a script it is a normal attack. */
export function hit(attacker: 0 | 1, script: string | null, power: number, roll: Dice = Math.random): Scene {
  const plan = script ? perform(script, roll) : perform(PLAIN[Math.floor(roll() * PLAIN.length)]!, roll, true)
  return trade(plan, perform(power > 0.7 ? 'launch|spinout|flatten|fold|wallbounce|crumple|timber|accordion|topspin|splits' : 'reel|stagger|skidback|bobble|rattled', roll), attacker)
}

/** A dead heat: both attack, both defend, nobody gets through. */
export function clash(roll: Dice = Math.random): Scene {
  const first = roll() < 0.5 ? 0 : 1
  const go = pace(perform('dash|leap|slide|blink @strike @exit', roll, true), 0.9)
  const pick = () => { const all = Object.keys(GROUPS.defend) as Defense[]; return all[Math.floor(roll() * all.length)]! }
  const [theirs, mine] = [pick(), pick()]
  const dodge = (c: Clip, how: Defense) => seq(wait(Math.max(0, (c.lands[0] ?? 0) - 120)), perform(how, roll))
  const back = pace(perform('dash|leap|roll|drill @strike @exit', roll, true), 0.9)
  const guard = dodge(go, theirs)
  const turn = Math.max(go.ms, guard.ms) * 0.86
  const one = seq(go, wait(Math.max(0, turn - go.ms)), dodge(back, mine))
  const two = seq(guard, wait(Math.max(0, turn - guard.ms)), back)
  const starts = Math.max(turn, guard.ms)
  const lands: Scene['lands'] = [
    ...go.lands.map((ms) => ({ ms, on: (first ? 0 : 1) as 0 | 1, clean: false, defense: theirs })),
    ...back.lands.map((ms) => ({ ms: ms + starts, on: first as 0 | 1, clean: false, defense: mine })),
  ]
  return { clips: first ? [two, one] : [one, two], lands, ms: Math.max(one.ms, two.ms) }
}

/** Ways to walk on. Each starts out of sight and ends at home. */
export const ENTRANCES: Record<string, Clip> = {
  drop: seq(snap({ y: 24, uf: -99, ub: 99 }), land(to({ y: 0 }, 420, 'in')), to(REST, 120), thump(200)),
  skid: seq(snap({ x: -0.8, lean: -34, tf: -60, tb: -20 }), land(to({ x: 0.1 }, 480, 'out')), to({ x: 0, ...REST }, 220, 'back')),
  portal: seq(snap({ sx: -1, sy: -1, rot: -720 }), land(to({ sx: 0, sy: 0, rot: 0 }, 720, 'back'))),
  cannon: seq(snap({ x: -0.8, y: 5, ...TUCK }), both(to({ x: 0 }, 560, 'flat'), seq(to({ y: 10 }, 260, 'out'), land(to({ y: 0 }, 300, 'in'))), seq(to({ rot: 1080 }, 560, 'flat'), snap({ rot: 0 }))), to(REST, 90), thump(220)),
  elevator: seq(snap({ y: -18, ...HIPS }), land(to({ y: 0 }, 900, 'both')), wait(200), to(REST, 220)),
  beam: seq(snap({ sx: -0.95, sy: 0.9, fade: 1, y: 3 }), to({ fade: 0 }, 260), land(to({ sx: 0, sy: 0, y: 0 }, 380, 'back'))),
  bounce: seq(snap({ x: -0.8, y: 12, ...TUCK }), both(to({ x: 0 }, 900, 'flat'), seq(to({ rot: 720 }, 900, 'flat'), snap({ rot: 0 })), seq(land(to({ y: 0 }, 260, 'in')), to({ y: 6 }, 200, 'out'), land(to({ y: 0 }, 200, 'in')), to({ y: 2 }, 120, 'out'), land(to({ y: 0 }, 120, 'in')))), to(REST, 160)),
  strut: seq(snap({ x: -0.75 }), both(to({ x: 0 }, 1200, 'flat'), times(3, step(400))), land(to(REST, 180)), to({ ...HIPS, lean: -5 }, 180), wait(220), to(REST, 180)),
  assemble: seq(snap({ sx: -0.9, sy: -0.9, uf: 200, lf: 120, ub: -200, lb: -120, tf: -160, sf: 120, tb: 160, sb: -120 }), to({ sx: 0, sy: 0 }, 300, 'back'), to({ tf: 0, sf: 0 }, 130, 'back'), to({ tb: 0, sb: 0 }, 130, 'back'), to({ ub: 0, lb: 0 }, 130, 'back'), land(to({ uf: 0, lf: 0 }, 150, 'back'))),
  /** Wheels in from the side. */
  cartwheelin: seq(snap({ x: -0.85, ...UP, tf: -34, tb: 34, y: 1.2 }), both(to({ x: 0 }, 820, 'out'), seq(to({ rot: 720 }, 820, 'out'), snap({ rot: 0 }))), land(to({ ...REST, y: 0 }, 140, 'in')), thump(150)),
  /** Comes in backwards, and only then shows its face. */
  moonwalkin: seq(snap({ x: -0.75, turn: 180, ...HIPS }), both(to({ x: 0 }, 1150, 'flat'), times(4, seq(to({ tf: -30, tb: 26, lean: 4 }, 145, 'both'), to({ tf: 26, tb: -30, lean: 1 }, 142, 'both')))), to({ tf: 0, tb: 0, lean: 0 }, 90), land(to({ turn: 360 }, 260, 'back')), snap({ turn: 0 }), wait(120), to(REST, 200)),
  /** Rides in on a wave only it can see. */
  surf: seq(snap({ x: -0.85, lean: -18, sy: -0.14, tf: -50, sf: 40, tb: 40, sb: 30, uf: -60, lf: 50, ub: 70, lb: -40 }), both(to({ x: 0.1 }, 900, 'out'), seq(to({ lean: -4 }, 220, 'both'), to({ lean: -20 }, 240, 'both'), to({ lean: -8 }, 220, 'both'), to({ lean: 10 }, 220, 'both'))), both(to({ x: 0 }, 300), hop(2.6, 300), to(REST, 240)), land(wait(0)), thump(140)),
  /** The lid rattles. Then it is open. */
  jackinbox: seq(snap({ sy: -0.8, sx: 0.3, fade: 1 }), to({ fade: 0 }, 120), times(3, seq(to({ sx: 0.38, lean: 3 }, 70), to({ sx: 0.24, lean: -3 }, 70))), to({ sy: -0.86, lean: 0, sx: 0.36 }, 130), both(to({ sy: 0.4, sx: -0.2 }, 110), to({ y: 7 }, 260, 'out'), to(UP, 140)), to({ sy: 0.05, sx: 0 }, 40), land(to({ y: 0 }, 220, 'in')), to(REST, 60), thump(220)),
  /** Comes down like a maple seed. */
  spindown: seq(snap({ y: 22, uf: -52, lf: 62, ub: 54, lb: -66 }), both(land(to({ y: 0 }, 1100, 'out')), seq(to({ turn: 2160 }, 1100, 'out'), snap({ turn: 0 }))), to(REST, 200, 'back')),
  /** As thin as paper, until it turns over. */
  unfold: seq(snap({ sx: -0.96, fade: 1 }), to({ fade: 0 }, 90), ...[-0.5, -0.9, -0.2].map((sx) => to({ sx }, 150, 'both')), to({ sx: -0.96 }, 110, 'both'), land(to({ sx: 0.16, sy: -0.06 }, 150, 'out')), to({ sx: 0, sy: 0 }, 180, 'back')),
}

export interface Ending {
  /** Gets into the pose. */
  start: Clip
  /** Repeats from there. */
  loop: Clip
}
const pose = (start: Clip, loop: Clip): Ending => ({ start, loop })
/** Loops keep moving what the start left in place, so each says where it returns to. */
export const VICTORIES: Record<string, Ending> = {
  flex: pose(to(UP, 260, 'back'), seq(to({ lf: 40, lb: -44, sy: 0.05 }, 380, 'both'), to({ lf: 74, lb: -77, sy: 0 }, 380, 'both'))),
  pump: pose(to({ uf: -108, lf: 80, ub: -20, lb: 117 }, 220, 'back'), seq(both(hop(2.4, 380), to({ uf: -70 }, 190)), to({ uf: -108 }, 130), wait(260))),
  dab: pose(to({ uf: -76, lf: 92, ub: 16, lb: -96, lean: 16 }, 200, 'back'), seq(wait(900), to({ lean: -16, uf: -10, ub: 80 }, 200, 'back'), wait(900), to({ lean: 16, uf: -76, ub: 16 }, 200, 'back'))),
  swagger: pose(to(HIPS, 240), seq(to({ lean: -7 }, 520, 'both'), to({ lean: 5 }, 520, 'both'))),
  point: pose(to({ uf: -40, lf: 97, ub: -20, lb: 117, lean: 6 }, 200), seq(times(4, seq(to({ y: 0.5, lean: 2 }, 90), to({ y: 0, lean: 8 }, 90))), wait(500))),
  headspin: pose(seq(both(hop(4, 380), to({ rot: 180, tf: -34, tb: 34, uf: -30, ub: 30 }, 380)), wait(60)), seq(to({ turn: 360 }, 560, 'flat'), snap({ turn: 0 }))),
  levitate: pose(to({ y: 2.6, tf: -50, sf: 118, tb: 50, sb: -146, uf: 6, lf: 60, ub: -6, lb: -60 }, 620, 'both'), seq(to({ y: 3.5 }, 1100, 'both'), to({ y: 2.6 }, 1100, 'both'))),
  joy: pose(to(UP, 160), seq(both(hop(4.2, 460), seq(to({ tf: -44, tb: 44 }, 200), to({ tf: 0, tb: 0 }, 220))), thump(120))),
  bow: pose(to({ uf: 40, lf: -80, ub: -100, lb: 20 }, 300), seq(to({ lean: 32, sy: -0.05 }, 520, 'both'), wait(520), to({ lean: 0, sy: 0 }, 460, 'both'), wait(700))),
  /** Every joint has two positions. */
  robot: pose(to({ uf: -40, lf: 7, ub: -20, lb: -63, lean: 0 }, 160, 'flat'), seq(...[{ uf: -40, lf: 97, ub: -20, lb: 117 }, { uf: -99, lf: 74, turn: 28 }, { uf: -40, lf: 7, ub: 39, lb: -12, turn: 28 }, { uf: 20, lf: -12, ub: -20, lb: -63, turn: -28 }, { uf: -40, lf: 7, turn: 0 }].map((p) => seq(to(p, 90, 'flat'), wait(230))))),
  /** Arms one way, hips the other. */
  floss: pose(to({ uf: 10, lf: 20, ub: -10, lb: -20 }, 160), times(2, seq(to({ x: 0.024, lean: -9, uf: 60, lf: 0, ub: 50, lb: 0 }, 170, 'both'), to({ x: -0.024, lean: 9, uf: -60, lf: 0, ub: -50, lb: 0 }, 170, 'both'), to({ x: 0.024, lean: -9, uf: 60, ub: 50 }, 170, 'both'), to({ x: 0, lean: 0, uf: 10, ub: -10 }, 170, 'both')))),
  /** The solo nobody asked for. */
  shredder: pose(to({ ...arms([-20, 60, 0.2], [-60, 20, 0.5]), lean: -16, tf: -40, sf: 30, tb: 34, sb: 20, sy: -0.06 }, 240, 'back'), seq(times(6, seq(to({ lb: 120, lean: -18 }, 70), to({ lb: 70, lean: -13 }, 70))), both(hop(3, 420), times(3, seq(to({ lb: 120 }, 70), to({ lb: 70 }, 70)))), to({ lean: -16 }, 80))),
  /** One is never enough. */
  backflips: pose(to({ sy: -0.2, uf: 40, ub: -40 }, 160), seq(both(hop(5.6, 480), to({ sy: 0 }, 90), seq(to(TUCK, 140), wait(180), to(REST, 140)), seq(to({ rot: -360 }, 480, 'flat'), snap({ rot: 0 }))), thump(160), wait(260), to({ sy: -0.2, uf: 40, ub: -40 }, 200))),
  /** That was so easy, it is asleep. */
  nap: pose(to({ ...HIPS, lean: -6 }, 300), seq(to({ lean: 14, sy: -0.05 }, 1300, 'both'), to({ lean: -9, sy: 0.05 }, 130, 'back'), wait(260), to({ lean: -2, sy: 0 }, 500, 'both'), to({ lean: -6 }, 400, 'both'))),
  /** Lifts something very heavy that is not there. */
  barbell: pose(seq(to({ sy: -0.24, sx: 0.1, ...arms([20, 120, 0], [160, 60, 0]) }, 260, 'both'), wait(140)), seq(to({ sy: 0.04, sx: 0, ...arms([85, 92, 0.3], [95, 88, 0.3]) }, 300, 'back'), times(6, seq(to({ x: -0.006 }, 40), to({ x: 0.006 }, 40))), to({ x: 0 }, 20), wait(200), to({ sy: -0.24, sx: 0.1, ...arms([20, 120, 0], [160, 60, 0]) }, 320, 'both'), wait(160))),
}
/** A quick dip, a snap into place on long legs, and then it only sways. */
function strange(on: Pose): Ending {
  const held = { leg: 0.9, ...on }
  const lean = held.lean ?? 0
  return pose(
    seq(to({ sy: -0.16, sx: 0.06, lean: -lean * 0.6 }, 140, 'both'), to({ sy: 0, sx: 0, ...held, lean }, 150, 'back')),
    seq(to({ lean: lean + 2.5 }, 900, 'both'), to({ lean }, 900, 'both')),
  )
}
const A_STANCE: Pose = { tf: -34, sf: 4, tb: 34, sb: 4 }
/**
 * Nobody stands like this. Press the radar of a language seven times to see one.
 * Every pose is on a cover of JoJo's Bizarre Adventure by Hirohiko Araki, and was set next to it. "Volume" is the number over
 * all parts. See them on jojowiki.com as File:Volume 24.jpg, and the magazine and chapter covers on its page JoJo Poses.
 */
export const BIZARRE: Record<string, Ending> = {
  // Volume 4, Jonathan: one open hand before the face, the other arm wide.
  volume4: strange({ ...arms([-125, 100, 1.1], [215, 200, 0.4]), ...A_STANCE, lean: -5 }),
  // Volume 5, Joseph: he holds one arm out level and goes low.
  volume5: strange({ ...arms([-55, -100, 0.4], [178, 168, 0.35]), lean: -14, y: -1.6, tf: -20, sf: 8, tb: 66, sb: -60 }),
  // Volume 6: one arm behind the head, the other hand thrown at you, legs wide.
  volume6: strange({ ...arms([18, 12, 1.3], [105, 35, 1.7]), lean: -12, tf: -46, sf: 6, tb: 40, sb: 4 }),
  // Volume 7, Joseph: one hand up beside the face, one open before the belly.
  volume7: strange({ ...arms([-85, 178, 0.6], [225, 65, 1.1]), lean: 6, tf: -14, sf: 4, tb: 22, sb: 4 }),
  // Volume 8, Joseph: both arms folded over the head.
  volume8: strange({ ...arms([75, 165, 1.7], [105, 15, 1.7]), lean: 7, tf: -8, sf: 6, tb: 22, sb: 10 }),
  // Volume 24, Jotaro: both hands in the pockets, legs far apart.
  volume24: strange({ ...arms([-35, -150, 0.5], [215, -30, 0.5]), lean: -4, tf: -40, sf: 2, tb: 40, sb: 2 }),
  // Volume 54, Giorno: bent low over one knee, one elbow high, both hands together at the hip.
  volume54: strange({ ...arms([15, -115, 1], [-75, 10, 0.6]), lean: -24, tf: -40, sf: 2, tb: 44, sb: -40 }),
  // Volume 57, Trish: one leg crosses the other, a hand on the hip.
  volume57: strange({ ...arms([-75, -100, 0.4], [212, -35, 0.7]), lean: -7, tf: 28, sf: 2, tb: -28, sb: 2 }),
  // Volume 62, Giorno: he floats, one arm round the head, one across the chest, one leg tucked behind the other.
  volume62: strange({ ...arms([8, 172, 1.5], [140, 25, 1.7]), lean: 5, y: 2.4, tf: 6, sf: 4, tb: -4, sb: 80 }),
  // Volume 64, Jolyne: she sits, one cuffed hand up, one arm straight down between the knees.
  volume64: strange({ ...arms([-95, -105, 0.1], [225, 78, 1]), lean: 3, leg: 0.6, tf: -62, sf: 56, tb: 62, sb: -56 }),
  // Volume 70, Jolyne: one leg kicked straight up, both fists at the chin.
  volume70: strange({ ...arms([-80, 120, 0.8], [235, 50, 1]), lean: -16, leg: 1.9, tf: -92, sf: -6, tb: 0, sb: 2 }),
  // Volume 79, Jolyne: one hand behind the head, one knee out.
  volume79: strange({ ...arms([28, 155, 1.7], [250, -95, 0.4]), lean: 9, tf: -46, sf: 60, tb: 12, sb: 2 }),
  // Volume 84, Gyro: a hand on the hip, one leg out, chin up.
  volume84: strange({ ...arms([-88, -94, 0.2], [205, -40, 0.8]), lean: 8, tf: -4, sf: 2, tb: 34, sb: 2 }),
  // Weekly Shonen Jump 1989 issue 25, Kakyoin: one hand by the face, one across the belly.
  jump1989: strange({ ...arms([-75, 85, 1.1], [-80, 5, 0.9]), lean: -4, tf: 16, sf: 6, tb: -12, sb: 10 }),
  // Weekly Shonen Jump 1994 issue 1, Josuke: a hand on the forehead, both elbows high.
  jump1994: strange({ ...arms([10, 170, 1.5], [150, 30, 1.7]), lean: 8, tf: -10, sf: 14, tb: 16, sb: 22 }),
  // Weekly Shonen Jump 1994 issue 20, Killer Queen: one arm straight up, a wide lunge.
  jump1994b: strange({ ...arms([75, 95, 1.3], [200, 20, 1]), lean: -20, tf: -52, sf: 66, tb: 50, sb: 2 }),
  // Weekly Shonen Jump 1996 issue 5/6, Giorno: a fist on the heart, a hand below the belt.
  jump1996: strange({ ...arms([-55, -140, 0.5], [175, -10, 1]), ...A_STANCE, tb: 40, lean: -8 }),
  // Chapter 371, Rohan: one arm hangs over the head, the other at his side.
  chapter371: strange({ ...arms([-80, -100, 0.4], [80, 5, 1.7]), lean: 6, tf: 4, sf: 4, tb: -4, sb: 4 }),
}
const LIMP: Pose = { uf: -60, lf: 20, ub: 40, lb: -20, tf: -26, sf: 38, tb: 16, sb: 10 }
const fly = both(to({ x: -0.12 }, 640, 'out'), seq(to({ y: 7 }, 300, 'out'), to({ y: 0 }, 340, 'in')), to({ uf: -90, ub: 90, tf: -40, tb: 40 }, 200))
export const DEFEATS: Record<string, Ending> = {
  flat: pose(seq(both(fly, to({ rot: -450 }, 640, 'flat')), to({ ...LIMP, y: -2.6, rot: -442 }, 90), to({ y: -1.8 }, 90), to({ y: -2.6 }, 90, 'in')), seq(to({ sf: 20 }, 260, 'both'), to({ sf: 38 }, 260, 'both'), wait(1500))),
  faceplant: pose(seq(to({ lean: -14 }, 260, 'both'), to({ lean: 8 }, 300, 'both'), both(to({ rot: 88 }, 260, 'in'), to({ y: -2.7, lean: 0 }, 260, 'in')), to({ uf: 90, ub: -60, tf: 10, tb: -14 }, 90)), seq(to({ sf: -50 }, 300, 'both'), to({ sf: 0 }, 220, 'in'), wait(1700))),
  sit: pose(seq(to({ lean: -20, x: -0.08 }, 180), to({ y: -2.4, tf: -78, sf: -20, tb: -66, sb: -14, lean: -6, uf: 34, ub: -30, lf: 40, lb: -40 }, 260, 'in')), seq(to({ lean: 7 }, 700, 'both'), to({ lean: -6 }, 700, 'both'))),
  dizzy: pose(seq(times(2, seq(to({ rot: -360 }, 300, 'flat'), snap({ rot: 0 }))), to({ uf: 20, ub: -20 }, 90)), seq(to({ lean: 13, x: 0.02 }, 460, 'both'), to({ lean: -13, x: -0.03 }, 460, 'both'))),
  flag: pose(seq(to({ y: -1.4, tf: -84, sf: 84, tb: 24, sb: 60, sy: -0.06 }, 360, 'both'), to({ uf: -104, lf: 78 }, 240, 'back')), seq(to({ uf: -84 }, 340, 'both'), to({ uf: -120 }, 340, 'both'))),
  headstand: pose(seq(both(fly, to({ rot: -540 }, 640, 'flat')), to({ y: -1.3 }, 70)), seq(to({ tf: -40, tb: 20, sf: 50 }, 190, 'both'), to({ tf: 20, tb: -40, sf: 0 }, 190, 'both'))),
  melt: pose(seq(times(3, seq(to({ sx: 0.06, lean: 3 }, 90), to({ sx: -0.04, lean: -3 }, 90))), to({ sy: -0.7, sx: 0.5, uf: 60, ub: -60, tf: -60, tb: 60, lean: 0 }, 800, 'both')), seq(to({ sy: -0.66, sx: 0.45 }, 800, 'both'), to({ sy: -0.7, sx: 0.5 }, 800, 'both'))),
  ghost: pose(seq(both(fly, to({ rot: -90 }, 640, 'flat')), to({ ...LIMP, y: -2.6 }, 90)), wait(4000)),
  tantrum: pose(seq(both(fly, to({ rot: -90 }, 640, 'flat')), to({ y: -2.4 }, 70)), seq(to({ tf: -50, tb: 10, uf: -70, ub: 20 }, 110, 'both'), to({ tf: 0, tb: -40, uf: -10, ub: 80 }, 110, 'both'))),
  /** Somebody let the air out. */
  balloon: pose(seq(to({ sx: 0.3, sy: 0.2 }, 160, 'back'), both(seq(...[[5, -0.2, 200], [8, 0.1, 420], [4, -0.16, 610], [7, 0.02, 860], [1, -0.08, 1080]].map(([y, x, rot]) => to({ y: y!, x: x!, rot: rot! }, 200, 'both'))), to({ sx: -0.3, sy: -0.3 }, 1000, 'both')), both(to({ y: -0.6, rot: 1080, x: -0.08 }, 160, 'in'), to({ sy: -0.72, sx: 0.24 }, 160))), seq(to({ sy: -0.68 }, 300, 'both'), to({ sy: -0.72 }, 300, 'both'), wait(900))),
  /** Goes stiff first, and over second. */
  timber: pose(seq(to({ uf: -58, lf: -22, ub: 58, lb: 22 }, 90), wait(330), to({ lean: -7 }, 300, 'both'), both(to({ rot: -88, lean: 0 }, 330, 'in'), to({ y: -2.6 }, 330, 'in')), to({ y: -2.1 }, 70), to({ y: -2.6 }, 70, 'in')), seq(wait(1300), to({ tf: -16 }, 120), to({ tf: 0 }, 160), wait(900))),
  /** Down, and it does not come up again. */
  splits: pose(seq(to({ uf: 40, ub: -40 }, 120), to({ tf: -84, tb: 84, ...UP }, 260, 'in'), wait(120)), seq(to({ lean: 6, uf: -80 }, 420, 'both'), to({ lean: -6, uf: -99 }, 420, 'both'))),
  /** Turns its back on everybody, and its shoulders shake. */
  sulk: pose(seq(to({ turn: 180 }, 320, 'both'), to({ y: -2.4, tf: -78, sf: -20, tb: -66, sb: -14, lean: 8, uf: 34, ub: -30 }, 320, 'in')), seq(times(4, seq(to({ sy: 0.03, lean: 10 }, 120), to({ sy: -0.03, lean: 7 }, 120))), wait(800))),
  /** Down the plughole. */
  drain: pose(seq(both(to({ turn: 1800 }, 1300, 'in'), to({ sx: -0.6, sy: -0.6, uf: -99, lf: 74, ub: 99, lb: -77 }, 1300, 'in')), snap({ turn: 0 })), seq(both(to({ turn: 360 }, 1400, 'flat'), seq(to({ sy: -0.66 }, 700, 'both'), to({ sy: -0.6 }, 700, 'both'))), snap({ turn: 0 }))),
  /** Out cold, and it snores. */
  snore: pose(seq(both(fly, to({ rot: -450 }, 640, 'flat')), to({ y: -2.6, rot: -448, uf: 30, lf: 20, ub: -30, lb: -20, tf: -8, tb: 8 }, 120)), seq(to({ sx: 0.16 }, 900, 'both'), wait(120), to({ sx: 0 }, 700, 'both'), times(2, seq(to({ tf: -12 }, 60), to({ tf: -8 }, 60))), wait(200))),
}
