/** The programs of the storm over the page. Light comes out premultiplied: what glows covers the page only as much as it shines. */
/** So many panels can be knocked aside at once. */
export const KNOCKED = 14
const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * mat2(1.6, 1.2, -1.2, 1.6) + 7.; a *= .5; } return v; }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
`
/** So many things on the stage stay readable whatever happens: the life bars, the call, the name of the move. */
export const KEPT = 4
/** Both pictures as one: the page, and where the stage is, the stage as it looks right now. */
const SEE = `
uniform sampler2D paper;  // the page itself, in browsers that can draw it
uniform float held;       // 1 when there is such a picture
uniform vec2 slid;        // how far somebody scrolled since it was taken
uniform sampler2D live;   // the 3D stage
uniform float lived;
uniform vec4 view;        // where its canvas is: left, top, width, height
bool inside(vec2 q) { return all(greaterThan(q, ring.xy)) && all(lessThan(q, ring.zw)); }
bool known(vec2 q) { return inside(q) ? lived > .5 : held > .5; }
vec3 see(vec2 q) { return inside(q) ? textureLod(live, (q - view.xy) / view.zw, 0.).rgb : textureLod(paper, (q + slid) / size, 0.).rgb; }
`
const HEAD = `#version 300 es
precision highp float;
precision highp int; // or the two halves of a program disagree about the kind, and it does not link
#define ICE 1.15 // seconds from the blow until the ice breaks
uniform vec2 size;   // of the window, in pixels of the page
uniform vec2 at;     // where the blow landed
uniform vec4 ring;   // the stage: left, top, right, bottom
uniform float reach; // how far from the blow anything happens at all
uniform float omen;  // 0 to 1 before the blow
uniform float t;     // seconds since the blow, below 0 before it
uniform float now;
uniform vec3 mine;     // the colour of the move
uniform float way;     // 1: the blow goes to the right, -1: to the left
uniform int kind;
`

export const QUAD = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`

export const SKY = `${HEAD}${NOISE}${SEE}
uniform float dpr;
uniform vec4 kept[${KEPT}];
uniform vec2 moved;       // and since the blow
uniform vec4 box[${KNOCKED}];   // panels next to the blow: left, top, width, height
uniform vec4 shove[${KNOCKED}]; // where each goes: x, y, turn, and when the blow gets there
uniform int boxes;
out vec4 o;
float h(float n) { return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }
float line(float d, float w) { return exp(-abs(d) / w); }
/** Where a flying piece hits the page. Both programs have to agree. */
vec2 hits(float i) { float a = (h(i + 9.) - .5) * 3.; return at + vec2(way * cos(a), sin(a)) * reach * (.42 + .55 * h(i + 19.)); }
/** The nearest of many scattered points: its place, its number, and how near the border to the next one is. */
void cells(vec2 p, float S, out vec2 best, out vec2 id, out float rim) {
  vec2 g = floor(p / S); float n1 = 1e9, n2 = 1e9;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 k = g + vec2(x, y); vec2 m = (k + .2 + .6 * vec2(hash(k), hash(k + 31.))) * S; float l = length(p - m); if (l < n1) { n2 = n1; n1 = l; best = m; id = k; } else n2 = min(n2, l); }
  rim = n2 - n1;
}
void main() {
  // Nothing leaves the ring before the blow lands, and until then the stage keeps what lies on it, such as the name of the move.
  if (t < 0.) { o = vec4(0); return; }
  vec2 p = vec2(gl_FragCoord.x / dpr, size.y - gl_FragCoord.y / dpr);
  vec2 d = p - at; float r = length(d);
  vec3 c = vec3(0);
  // The ring keeps its light. Around the blow the page goes a little darker. Everywhere else it stays as it is.
  bool on_ = inside(p); float away = on_ ? .35 : 1.;
  float fade = t < 0. ? omen : 1. - smoothstep(1.6, 2.6, t), live = t < 0. ? 0. : fade;
  float ahead = .5 + .5 * way * d.x / max(r, 1.);      // 1 where the blow goes, 0 behind it
  float near_ = r * (1.2 - .35 * ahead);               // so everything gets further in that direction
  float local = 1. - smoothstep(.72, 1.08, near_ / reach);
  float dark = .34 * live * away * local, hole = 0.;
  float burst = t < 0. ? 0. : exp(-t * 3.2);
  // The blow itself runs over the page, whatever the move was.
  float wave = t < 0. ? 0. : line(near_ - t * reach * .95, 16. + t * 20.) * exp(-t * 1.7);
  c += mine * exp(-r / (reach * .26)) * burst * .7;
  // Where the letters in this place come from. They only give way a little and stay readable: a page that spins or shakes makes people dizzy.
  vec2 from = p; float shade = 1., split = 0., cold = 0.; vec3 glow = mix(mine, vec3(1, .9, .7), .3);

  float K = reach / 450., chunky = 0.; vec4 lay = vec4(0); // blocky colours, and something that lies over the picture
  if (kind == 0) {
    // The page is a floor of heavy slabs. The ones near the blow sink and tilt, and it glows between them.
    vec2 best, id; float rim; cells(p, 118. * K, best, id, rim);
    float l = length(best - at), late = t - l / (reach * 2.2), amp = late < 0. ? 0. : (1. - exp(-late * 9.)) * (1. - smoothstep(1.2, 1.9, t)) * smoothstep(reach * .85, reach * .2, l);
    vec2 tip = vec2(hash(id + 3.), hash(id + 5.)) - .5, k = p - best - vec2(tip.x * 10., 9. + 12. * hash(id + 9.)) * K * amp;
    k = turn((hash(id + 7.) - .5) * .42 * amp) * k * (1. + .18 * amp) * (1. + dot(tip, p - best) / (60. * K) * .35 * amp);
    from = best + k; vec2 b2, i2; float r2; cells(from, 118. * K, b2, i2, r2);
    hole = (distance(i2, id) > .1 ? 1. : smoothstep(7. * K, 3. * K, r2)) * smoothstep(.02, .12, amp);
    shade = 1. + (dot(tip, p - best) / (60. * K) * 1.5 - .3) * amp;
    c += (glow * (.25 + 1.3 * pow(fbm(p / 24. + now * .2), 2.)) * exp(-l / (reach * .45)) * hole + vec3(1) * smoothstep(11. * K, 7. * K, r2) * (1. - hole) * .22 * amp);
  } else if (kind == 1) {
    // A short circuit. Rows of the page slip sideways, the colours come apart, and the light goes out and comes back.
    float flick = exp(-t * 4.) + .6 * exp(-pow((t - .4) * 8., 2.)), tick = floor(t * 5.), broke = (1. - smoothstep(.9, 1.7, t)) * smoothstep(0., .06, t);
    c += mix(mine, vec3(.7, .85, 1), .55) * flick * .4 * exp(-near_ / (reach * .42));
    float row = floor(p.y / (13. * K)), some = step(.5, hash(vec2(row, tick))), big = hash(vec2(floor(row / 4.), tick + 3.)) - .5;
    from.x += (big * 64. + (hash(vec2(row, tick + 9.)) - .5) * 26.) * K * some * broke; split = 7. * K * broke * (.3 + some);
    float power = 1. - smoothstep(.0, .1, t) * (1. - smoothstep(.34, .4, t)) * .75 - smoothstep(.62, .7, t) * (1. - smoothstep(1., 1.5, t)) * .55;
    dark = (1. - power) * local * away; shade = 1. - .22 * broke * step(.5, fract(p.y / 3.));
    c += mix(mine, vec3(.6, .85, 1), .5) * some * step(.95, hash(vec2(floor(p.x / (26. * K)), row + tick * 7.))) * .35 * broke;
  } else if (kind == 2) {
    // Sliced. What is above a cut slides one way along it, what is below slides the other way.
    for (float i = 0.; i < 3.; i++) {
      float u = t - i * .14, a = way * (-.34 + i * .62 - step(1.5, i) * 1.5); if (u < 0.) continue;
      vec2 along = vec2(cos(a), sin(a)), side = vec2(-along.y, along.x); float l = dot(d, along), s = dot(d, side), on = step(abs(l), u * reach * 3.);
      float close = 1. - smoothstep(1.15, 1.75, u), thin = smoothstep(reach * .95, reach * .3, abs(l)), open_ = on * thin * smoothstep(.04, .3, u) * close, wide = 11. * K * open_;
      float near2 = open_ * smoothstep(reach * .8, reach * .1, abs(s)); from -= (along * 26. + side * 11.) * K * sign(s) * near2;
      hole = max(hole, step(abs(s), wide)); c += (mix(mine, vec3(1), .6) * line(abs(s) - wide, 1.5 + 7. * exp(-u * 7.)) * (1.5 * exp(-u * 2.) + .7 * close) + mine * line(s, 30. * K) * .6 * exp(-u * 3.)) * on * thin;
    }
  } else if (kind == 3) {
    // The page is paper. Holes burn into it with a glowing edge, and then it grows back.
    float n = fbm(p / (52. * K)) * .75 + noise(p / (11. * K)) * .2, grow = (1. - exp(-t * 2.6)) * (1. - smoothstep(1.35, 2.15, t));
    float e = (grow * 1.02 - near_ / (reach * .82) + (n - .45) * .85) * reach * .5; if (grow < .01) e = -999.;
    hole = smoothstep(-1., 3. * K, e); float brown = smoothstep(-44. * K, -2., e) * (1. - hole);
    vec3 hot = mix(vec3(1, .3, .05), vec3(1, .9, .55), line(e, 4. * K));
    c += hot * (line(e, 4. * K) * 1.5 + line(e, 20. * K) * .45) + hole * (vec3(1, .28, .05) * pow(fbm(p / 17. + vec2(0, now * .5)), 4.) * 2.2 + mine * .1 * exp(-r / (reach * .3)));
    float lick = fbm(vec2(p.x / (17. * K), p.y / (34. * K) + now * 2.4)); c += mix(vec3(1, .4, .08), mine, .25) * smoothstep(-52. * K, 0., e) * (1. - hole) * pow(lick, 2.) * 2.1;
    dark = brown * .8; from += vec2(noise(p * .04 + now) - .5, noise(p * .04 + 9. - now) - .2) * 16. * K * brown;
  } else if (kind == 4) {
    // It freezes over, one crystal after the other. Each bends what is under it. Then the ice breaks off: see SHARD.
    vec2 best, id; float rim; cells(p, 62. * K, best, id, rim);
    float e = reach * .95 * (1. - exp(-t * 3.4)) - length(best - at) * (1.2 - .35 * ahead) + (hash(id) - .5) * 90. * K, in_ = smoothstep(0., 24., e) * (1. - step(ICE + r / (reach * 5.), t));
    float frost = fbm(p / (13. * K)), vein = smoothstep(4. * K, 0., rim); vec2 tip = vec2(hash(id + 5.), hash(id + 9.)) - .5;
    c += (mix(vec3(.62, .86, 1), mine, .2) * (.16 + .2 * hash(id + 3.) + .55 * pow(frost, 2.)) + vec3(.9, .97, 1) * (vein * .6 + .5 * pow(max(0., dot(tip, p - best) / (30. * K)), 2.) + exp(-e / 40.) * .7)) * in_;
    from = mix(from, best + (p - best) * .8 + tip * 24. * K, in_); split = 2.5 * in_; cold = in_;
  } else if (kind == 5) {
    // Water. The letters swim on it, and every ring that passes lifts them.
    vec2 slope = vec2(0);
    for (float i = 0.; i < 4.; i++) {
      float u = t - i * .24; if (u < 0.) continue;
      float g = (near_ - u * reach * .62) / (34. * K); slope += d / max(r, 1.) * g * exp(-g * g) * exp(-u * .9) * 1.5;
      c += mix(mine, vec3(1), .6) * line(g + .6, .1) * .5 * exp(-u * 1.5);
    }
    float wet = smoothstep(0., .25, t) * (1. - smoothstep(1.4, 2.3, t)) * smoothstep(t * reach * .8 + 40., t * reach * .8 - 60., near_);
    vec2 w = p / (44. * K); slope += (vec2(noise(w + vec2(0, now * 1.3)), noise(w.yx + vec2(now * 1.1, 5.))) - .5) * 1.1 * wet;
    from -= slope * 24. * K; split = 3. * length(slope) * K;
    float shine = dot(slope, normalize(vec2(-.5, -.85))); c += (vec3(.8, .95, 1) * pow(max(0., shine), 2.) * .9 + mix(mine, vec3(.1, .45, .8), .6) * .13 * wet); shade = 1. - max(0., -shine) * .5;
  } else if (kind == 6) {
    // A hole where the light goes, with what is left of it going round.
    float grow = t < 1.3 ? smoothstep(0., .5, t) : max(0., 1. - smoothstep(1.3, 1.52, t)), H = reach * .17 * grow + .001, l = r / H, a = atan(d.y, d.x);
    dark = .6 * local * smoothstep(0., .3, t) * (1. - smoothstep(1.35, 2.1, t));
    vec2 e = turn(.32) * d; e.y *= 3.4; float el = length(e) / H;
    float swirl = fbm(vec2(atan(e.y, e.x) * 2.2 + 7. / max(el, .3) + now * .6, el * 1.6 - now * .4));
    float disk = smoothstep(1.2, 1.7, el) * exp(-max(el - 1.7, 0.) * .62) * (.35 + 1.5 * swirl * swirl), on = step(.02, grow);
    vec3 hot = mix(mix(vec3(1, .5, .16), mine, .55), vec3(1, .95, .85), smoothstep(3., 1.3, el));
    float arm = fbm(vec2(a * 1.5 + log(max(r, 1.)) * 3.2 - now * .7, log(max(r, 1.)) * 2.));
    c += hot * disk * 1.5 * on + mix(mine, vec3(.6, .5, 1), .5) * pow(arm, 3.) * 1.5 * exp(-r / (reach * .3)) * grow;
    hole = smoothstep(1.03, .97, l) * on; if (!(e.y > 0. && el > 1.2)) c *= 1. - hole;
    c += vec3(1, .9, .75) * line(l - 1.05, .035) * on * 1.3;
    float g = t < 1.34 ? smoothstep(0., .9, t) : exp(-(t - 1.34) * 4.), w = exp(-r / (reach * .3)) * g; // everything near it gets long and thin on its way in
    from = at + turn(w * .8 * way) * d * (1. + w * 1.5); split = 9. * w; shade = 1. - .5 * w;
    float u = t - 1.34; wave = u > 0. ? line(r - u * reach, 24.) * exp(-u * 2.) : 0.;
  } else if (kind == 8) {
    // Fewer and bigger pixels, bevelled like the blocks of an old game. Some of them are missing for a while.
    float grow = (1. - exp(-t * 5.)) * (1. - smoothstep(1.15, 2., t)), B = 48. * K; vec2 q = (floor(p / B) + .5) * B; float far = length(q - at) / reach + (hash(floor(p / B)) - .5) * .22;
    float step_ = floor(clamp(grow * (1.1 - far) * 5.2, 0., 3.)), S = 6. * K * pow(2., step_); vec2 id = floor(p / S), f = fract(p / S);
    chunky = step(.5, step_); from = mix(p, (id + .5) * S, chunky);
    float w = 1.6 / S, lit_ = max(step(f.x, w), step(f.y, w)), low = max(step(1. - w, f.x), step(1. - w, f.y)); shade = 1. + chunky * (.3 * lit_ - .35 * low * (1. - lit_));
    float gone = hash(id + 71.), when = hash(id + 13.) * .7; hole = chunky * step(.86, gone) * step(when, t) * step(t, when + .75);
    c += mix(mine, vec3(1), .25) * chunky * step(.965, hash(id + 29.)) * (1. - low) * .75 * grow;
  } else if (kind == 9) {
    // Wallpaper. Every strip comes off at the top and folds down over itself, and there are bricks behind it.
    vec2 q = turn(.1 * way) * d; float W_ = 62. * K, ragged = (noise(vec2(q.y / (9. * K), floor(q.x / W_))) - .5) * 9. * K, i = floor((q.x + ragged) / W_), x0 = (i + .5) * W_;
    float prof = sqrt(max(0., 1. - pow(x0 / (reach * .74), 2.))), u = t - .05 - abs(x0) / (reach * 2.4), e = u < 0. ? 0. : (1. - exp(-u * 3.4)) * (1. - smoothstep(1.3, 1.95, u));
    float top = -reach * (.36 + .3 * h(i + 40.)) * prof + (noise(vec2(q.x / (7. * K), i)) - .5) * 12. * K, s = reach * (.42 + .34 * h(i + 60.)) * prof * e * (1. + .03 * sin(now * 3. + i * 2.)), fold = top + s, y = q.y - fold;
    float bare_ = step(top, q.y) * step(q.y, fold) * step(1., s), flap = step(0., y) * step(y, s * .84) * step(1., s), R = min(15. * K, s * .5);
    if (flap > .5) { from = at + turn(-.1 * way) * vec2(q.x, fold - y / .84); float roll = clamp(y / R, 0., 1.); float edge = abs(q.x + ragged - x0) / W_ * 2.; lay = vec4(mix(vec3(.93, .89, .8), mine, .1) * (.5 + .5 * sin(roll * 1.9 + .25)) * (.93 + .07 * noise(q / 2.5)) * (.8 + .2 * h(i + 80.)) * (1. - .5 * smoothstep(.86, 1., edge)) * (1. - .22 * y / s), .92); }
    else if (y > 0.) shade = 1. - .55 * exp(-max(0., y - s * .84) / (10. * K)) * step(1., s) * min(1., s / (40. * K));
    vec2 b = q / (vec2(34., 14.) * K); b.x += .5 * mod(floor(b.y), 2.); vec2 m = fract(b); float mortar = max(smoothstep(.08, .03, m.x), smoothstep(.16, .07, m.y));
    hole = bare_; c += bare_ * (mix(vec3(.36, .15, .12) * (.6 + .6 * hash(floor(b) + 3.)), vec3(.3, .28, .29), mortar) * (.65 + .5 * noise(q / 5.)) * (1. - .6 * exp(-(q.y - top) / (12. * K))) + mine * .25 * exp(-r / (reach * .25)));
  } else if (kind == 10) {
    // It gets soft. What was near the blow runs down in long wet drops, and later back up.
    float grow = (1. - exp(-t * 1.7)) * (1. - smoothstep(1.45, 2.25, t)), prof = smoothstep(reach * .8, reach * .15, abs(d.x)), top = -reach * .4 * prof, span = reach * .34 * prof + 1.;
    vec2 n = vec2(0); for (float j = 0.; j < 2.; j++) { float x = (p.x + j * 3.) / K; n[int(j)] = noise(vec2(x / 30., 3.)) * .7 + noise(vec2(x / 11., 8.)) * .3; }
    vec2 run = reach * .95 * grow * prof * n * n; float y = d.y - top, full = span + run.x, in_ = step(0., y) * step(y, full) * step(.5, run.x), slope = (run.y - run.x) / 3., down = clamp(y / full, 0., 1.);
    if (in_ > .5) {
      from = vec2(p.x + slope * 5. * K * down, at.y + top + y * span / full); float tip = full - y; shade = 1. + clamp(-slope * .55, -.45, .5) * down - .25 * exp(-tip / (5. * K));
      c += (vec3(1) * pow(clamp(-slope * .8, 0., 1.), 2.) * .55 * down + mix(mine, vec3(1, .55, .2), .4) * (.34 * exp(-tip / (26. * K)) + .1 * down) + vec3(1) * line(tip - 9. * K, 2.2 * K) * .4 * smoothstep(.3, .0, abs(slope))) * min(1., grow * 1.6);
    } else if (y > 0.) shade = 1. - .5 * exp(-(y - full) / (9. * K)) * step(.5, run.x) * min(1., grow * 2.);
  } else if (kind == 11) {
    // A sheet of metal with a dent in it: a deep one in the middle, and creases around it that catch the light. Then it pops back.
    float back = smoothstep(1.3, 1.42, t), amp = (1. - exp(-t * 16.)) * (1. - back) + .22 * sin(t * 26.) * exp(-t * 5.) - .25 * step(1.42, t) * exp(-(t - 1.42) * 7.) * cos((t - 1.42) * 24.);
    vec2 best, id; float rim; cells(p + (vec2(noise(p / 40.), noise(p.yx / 40. + 9.)) - .5) * 30. * K, 74. * K, best, id, rim);
    float q = near_ / (reach * .8), bowl = exp(-q * q * 5.), wall = q * bowl * 5.5, lump = smoothstep(1.05, .25, q); vec2 tip = (vec2(hash(id + 5.), hash(id + 9.)) - .5) * lump;
    vec2 tilt = -d / max(r, 1.) * wall * .5 + tip * 1.1; from = at + d * (1. + .55 * bowl * amp) + tip * 20. * K * amp;
    float shine = dot(tilt, normalize(vec2(-.55, -.85))) * amp; shade = 1. + clamp(shine * 1.1, -.62, .32) - .25 * bowl * amp;
    c += (vec3(.9, .95, 1) * min(.16, pow(max(0., shine), 2.) * .5) + mix(mine, vec3(1), .6) * smoothstep(5. * K, 0., rim) * lump * .2 * abs(amp));
  } else {
    // Every piece that hits the page makes a small ring. The pieces themselves are in DUST.
    for (float i = 0.; i < 24.; i++) {
      vec2 hit = hits(i); float u = t - (.3 + h(i) * .7);
      if (u > 0. && u < .9) { vec2 e = p - hit; float l = length(e), g = (l - u * 120.) / 16.; from -= e / max(l, 1.) * g * exp(-g * g) * 5. * (1. - u); c += mine * exp(-g * g) * .22 * (1. - u); }
    }
  }
  c += mix(mine, vec3(1), .45) * wave * .9;
  from -= d / max(r, 1.) * wave * 5.;
  // Not one letter moves and nothing changes its colour further away than this.
  c *= local; hole *= local * (on_ && kind == 3 ? .85 : 1.); split *= local; if (on_) c *= .7; shade = mix(1., shade, local); from = mix(p, from, local);
  // What has to stay readable lies on top, and only the light reaches it.
  for (int i = 0; i < ${KEPT}; i++) if (all(greaterThan(p, kept[i].xy)) && all(lessThan(p, kept[i].zw))) { o = vec4(c * .3, 0); o.a = max(o.r, max(o.g, o.b)); return; }
  // Panels that were hit lie a little further on, and askew. Where they were it is dark.
  float bare = 0.; vec2 f = from - moved;
  if (!on_) for (int i = 0; i < boxes; i++) {
    vec2 half_ = box[i].zw * .5, m = box[i].xy + half_; float u = t - shove[i].w, e = smoothstep(0., .15, u) * (1. - smoothstep(.84, 1.5, u)); if (e <= 0.) continue;
    vec2 k = turn(-shove[i].z * e) * (f - m - shove[i].xy * e);
    if (all(lessThan(abs(k), half_))) { from = m + k + moved; bare = 0.; break; }
    if (all(lessThan(abs(f - m), half_))) bare = e;
  }
  // Where nothing happens the real page and the real stage stay in sight.
  if (known(from) && (local > .002 || distance(from, p) > .01)) {
    vec2 k = (kind == 1 ? vec2(1, 0) : d / max(r, 1.)) * (wave * 1.5 + split);
    vec3 seen = vec3(see(from + k).r, see(from).g, see(from - k).b) * shade;
    seen = mix(seen, vec3(.02, .015, .04) + mine * .1, min(1., bare * 6.));
    seen = mix(mix(seen, floor(seen * 6. + .5) / 6., chunky), lay.rgb, lay.a);
    seen = mix(seen, vec3(dot(seen, vec3(.3, .5, .2))) * vec3(.62, .86, 1.1), cold * .7);
    seen = seen * (1. - dark * .85) * (1. - hole) + vec3(.016, .011, .03) * hole;
    o = vec4(min(vec3(1), seen + c), 1); return;
  }
  dark = max(dark, max(hole, lay.a * local)); c += lay.rgb * lay.a * local;
  c = c / (1. + max(0., max(c.r, max(c.g, c.b)) - 1.) * .7); c = min(c, 1.);
  o = vec4(c, max(dark, max(c.r, max(c.g, c.b))));
  o.a = max(o.a, max(o.r, max(o.g, o.b)));
}`

/** A thousand sparks, and not one of them is known to JavaScript: each works out its own place from its number and the time. */
export const DUST = `${HEAD}
in vec2 corner;
out vec2 uv; out vec4 tint; flat out float rock;
float h(float n) { return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }
/** Where a flying piece hits the page. Both programs have to agree. */
vec2 hits(float i) { float a = (h(i + 9.) - .5) * 3.; return at + vec2(way * cos(a), sin(a)) * reach * (.42 + .55 * h(i + 19.)); }
void main() {
  float n = float(gl_InstanceID), a = h(n), b = h(n + 1e3), c = h(n + 2e3), e = h(n + 3e3);
  vec2 p = vec2(-99), v = vec2(0, -1); float w = 2. + e * 3., long_ = 1., glow = 0.; rock = 0.;
  vec3 k = mix(mine, vec3(1, .9, .7), c * .7);
  float turn_ = h(n + 7.) * 6.28318; vec2 any = at + vec2(cos(turn_), sin(turn_)) * reach * sqrt(h(n + 17.)); // somewhere around the blow
  float there = length(any - at) * (1.2 - .35 * (.5 + .5 * way * (any.x - at.x) / max(length(any - at), 1.))) / reach;
  if (t < 0.) {
    // Nothing leaves the ring before the blow lands.
  } else if (n < 260. && kind != 6) {
    // What the blow throws out of the ring, the way it went.
    float u = t - a * .05, s = (b - .5) * 2.5, f = reach * (.16 + .8 * c * c); vec2 go = vec2(way * cos(s), sin(s)), fall = vec2(0, kind == 0 || kind == 5 ? 300. : 90.);
    p = at + go * f * (1. - exp(-u * 2.6)) + fall * u * u; v = go * f * 2.6 * exp(-u * 2.6) + 2. * fall * u; long_ = 2. + 5. * exp(-u * 3.); glow = max(0., 1. - u / (.6 + .9 * e)) * 1.2;
    if (kind == 0 && n < 120.) { rock = 1. + e; w = 3. + 8. * e * e; long_ = 1.; k = mix(vec3(.16, .13, .22), vec3(.5, .44, .58), c); glow = smoothstep(1.9, 1.4, u); }
    if (kind == 4 && n < 120.) { rock = 1. + e; w = 3. + 8. * e * e; long_ = 1.; k = mix(vec3(.62, .84, 1), vec3(1), c); glow = smoothstep(1.7, 1.2, u); }
  } else if (kind == 2) {
    // Sparks along the cuts.
    float i = mod(n, 3.), l = (b * 2. - 1.) * reach * .8, u = t - i * .14 - abs(l) / (reach * 3.), s = way * (-.34 + i * .62 - step(1.5, i) * 1.5); vec2 along = vec2(cos(s), sin(s)), side = vec2(-along.y, along.x) * (c < .5 ? -1. : 1.);
    float f = 15. + 90. * e * e; p = at + along * l + side * f * (1. - exp(-u * 3.)) + vec2(0, 150. * u * u); v = side * f * 3. * exp(-u * 3.) + along * 60. + vec2(0, 300. * u); long_ = 3.; glow = u > 0. ? max(0., 1. - u / (.3 + .6 * a)) * 1.3 : 0.;
  } else if (kind == 3) {
    // Embers, from wherever the fire has just been.
    float u = t + log(max(.02, 1. - there / .95)) / 2.; p = any + vec2(sin(u * 4. + n) * 12., -(40. + 80. * c) * u); k = mix(vec3(1, .45, .1), vec3(1, .85, .4), c); glow = u > 0. ? max(0., 1. - u / (.5 + .8 * a)) * 1.2 : 0.;
  } else if (kind == 4) {
    // Glitter on the ice.
    float u = t + log(max(.02, 1. - there / .95)) / 2.1; p = any + vec2(sin(u * 2. + n) * 8., 26. * u); k = vec3(.85, .95, 1); glow = u > 0. ? (.5 + .5 * sin(u * 7. + n)) * (1. - smoothstep(1.4, 2.4, t)) : 0.;
  } else if (kind == 7 && n < 308.) {
    // Pieces fly out of the ring and hit the page, one here and one there.
    float i = mod(n - 260., 24.), born = h(i) * .7, u = (t - born) / .3; vec2 to = hits(i), go = to - at;
    if (n < 284.) { float x = clamp(u, 0., 1.), rest = max(0., t - born - .3); p = at + go * x - vec2(0, 110. * x * (1. - x)) + vec2(way * 30. * rest, 620. * rest * rest); rock = 1. + e; w = 6. + 8. * e; k = mix(mine, vec3(1), .25 + .4 * c); glow = u > 0. ? smoothstep(1.3, .7, rest) : 0.; }
    else { float x = t - born - .3; p = to; rock = -2.; w = x > 0. ? 8. + 44. * (1. - exp(-x * 4.)) : 1.; glow = x > 0. ? max(0., 1. - x / .5) * 1.4 : 0.; }
  } else if (kind == 7) {
    float i = floor(h(n + 5.) * 24.), u = t - h(i) * .7 - .3, s = a * 6.28318, f = 30. + 120. * b * b; vec2 to = hits(i);
    v = vec2(cos(s), sin(s) - .5) * f + vec2(0, 620. * u); p = to + vec2(cos(s), sin(s) - .5) * f * u + vec2(0, 310. * u * u); long_ = 2.4; glow = u > 0. ? max(0., 1. - u / (.35 + .5 * c)) * 1.2 : 0.;
  } else if (kind == 8 && n < 350.) {
    // Loose pixels, and they know which way is down.
    float u = t - .1 - h(n + 5.) * .9; p = floor((any + vec2((a - .5) * 60. * u, -70. * u * (1. - b) + 380. * u * u)) / 6.) * 6.; rock = .5; w = 2. + 2. * floor(e * 3.); k = mix(mine, vec3(1), floor(c * 3.) / 4.) * (.45 + .25 * floor(a * 3.)); glow = u > 0. ? step(u, .9) : 0.;
  } else if (kind == 9 && n < 330.) {
    // Scraps of paper take their time.
    float u = t - .15 - h(n + 5.) * .6; p = any * .6 + at * .4 + vec2(sin(u * 3. + n) * 26., 70. * u + 60. * u * u); rock = 1. + e; w = 3. + 7. * e; k = vec3(.93, .89, .8) * (.7 + .3 * c); glow = u > 0. ? smoothstep(1.5, 1.2, u) : 0.;
  } else if (kind == 10 && n < 420.) {
    // What does not hold on any more falls.
    float u = t - .35 - h(n + 5.) * .9; p = vec2(any.x, at.y + reach * .25 * b) + vec2(0, 520. * u * u); v = vec2(0, 1); long_ = 1.6 + u * 2.; w = 3. + 4. * e; k = mix(mine, vec3(1, .6, .3), .35 * c); glow = u > 0. ? max(0., 1. - u / .9) : 0.;
  } else if (kind == 6) {
    float s = a * 6.28318 * 9.;
    if (t < 1.34) {
      float u = fract(t * (.2 + b * .2) + c), f = reach * (.08 + .8 * (1. - u) * (1. - u)); s += (1. - f / reach) * 4. + t * .35;
      p = at + vec2(cos(s), sin(s)) * f; v = vec2(-sin(s), cos(s)) - vec2(cos(s), sin(s)) * .5; long_ = 2. + 3. * u; glow = smoothstep(0., .15, u) * smoothstep(0., .3, t) * .95 * smoothstep(1., 1.25, f / (reach * .17)); k = mix(k, vec3(.66, .55, 1), .5);
    } else { float u = t - 1.34, f = reach * (.2 + .7 * b); v = vec2(cos(s), sin(s)); p = at + v * f * (1. - exp(-u * 1.8)); long_ = 2. + 5. * exp(-u * 3.); glow = max(0., 1. - u / (.5 + .7 * c)) * 1.3; }
  }
  vec2 dir = normalize(v + 1e-4), cr = corner;
  if (rock > 0.) { float s = now * (e - .5) * 7. + n; dir = rock < .9 ? vec2(1, 0) : vec2(cos(s), sin(s)); }
  vec2 off = dir * cr.x * w * long_ + vec2(-dir.y, dir.x) * cr.y * w;
  vec2 g = (p + off) / size * 2. - 1.; gl_Position = glow > 0. ? vec4(g.x, -g.y, 0, 1) : vec4(9, 9, 9, 1);
  uv = cr; tint = vec4(k, glow);
}`
export const DUST_PAINT = `#version 300 es
precision mediump float;
in vec2 uv; in vec4 tint; flat in float rock; out vec4 o;
void main() {
  if (rock > 0. && rock < .9) { o = vec4(tint.rgb, 1) * min(1., tint.a); return; }
  if (rock > 0.) { vec2 q = abs(uv); if (q.x + q.y * .7 > .9 || q.y > .8) discard; o = vec4(tint.rgb * (.7 + .5 * step(uv.x + uv.y, .1)), 1) * min(1., tint.a); return; }
  float d = length(uv), g = smoothstep(1., 0., d); g *= g;
  if (rock < -1.5) g = exp(-pow((d - .86) * 14., 2.)) * .8;
  vec3 c = min(vec3(1), tint.rgb * g * tint.a + g * g * g * tint.a * .8); o = vec4(c, max(c.r, max(c.g, c.b)));
}`

/** Ribbons: bolts of lightning and cracks in the page. Built once per blow. */
export const RIBBON = `${HEAD}
in vec2 spot; in vec2 side; in vec4 how; // how: across -1 to 1, along 0 to 1, width, when it appears
uniform vec2 moved;
out float across; out float along; flat out float born; out vec2 where;
void main() { vec2 p = spot + side * how.x * how.z + moved; where = p; across = how.x; along = how.y; born = how.w; vec2 g = p / size * 2. - 1.; gl_Position = vec4(g.x, -g.y, 0, 1); }`
export const RIBBON_PAINT = `${HEAD}${NOISE}
in float across; in float along; flat in float born; in vec2 where; out vec4 o;
uniform float look; // 0 a bolt, 1 a burn or a crack
void main() {
  float u = t - born; if (u < 0. || along > u * 9.) discard;
  float x = abs(across);
  if (look < .5) {
    // White inside, colour outside. It stands for a moment, flickers once and is gone.
    float live = exp(-u * 5.) + .55 * exp(-pow((u - .36) * 9., 2.)); float core = smoothstep(.16, .03, x), halo = pow(1. - x, 3.);
    vec3 c = min(vec3(1), (vec3(1) * core + mix(mine, vec3(.55, .75, 1), .55) * halo * .85) * live * 1.5); o = vec4(c, max(c.r, max(c.g, c.b))); return;
  }
  float cool = 1. - smoothstep(1.5, 2.5, t), n = noise(where * .13) * .6 + noise(where * .31) * .4;
  float edge = smoothstep(1., .55, x + (n - .5) * .9), core = smoothstep(.42 + n * .2, .08, x);
  float heat = exp(-u * 1.1) * (.75 + .5 * n); vec3 lava = mix(kind == 0 ? mine : vec3(1, .4, .1), vec3(1, .92, .7), core * heat);
  vec3 c = lava * core * heat * 1.4 * cool; o = vec4(min(c, 1.), edge * .93 * cool); o.a = max(o.a, max(o.r, o.g));
}`

/** The stage and the page beside it, broken into pieces. They fly out, leave a hole, and find their way back. */
export const SHARD = `${HEAD}
in vec2 spot; in vec2 mid; in vec2 luck; // a corner, the middle of its piece, and two lucky numbers of that piece
uniform vec2 moved; uniform float lying; // 1: the hole, 0: the piece that came out of it
out vec2 from; out vec2 where; out vec3 rim; flat out float out_; flat out float lit;
void main() {
  vec2 d = mid - at + moved; float r = length(d), u = t - r / (reach * 3.);
  out_ = u < 0. ? 0. : (1. - exp(-u * 7.)) * (1. - smoothstep(1.1, 1.75, u)); float e = out_ * (1. - lying); vec2 fall = vec2(0);
  // Ice breaks off later, and it does not come back.
  if (kind == 4) { u = t - ICE - r / (reach * 5.); out_ = u < 0. ? 0. : 1. - smoothstep(.45, 1.1, u); e = u < 0. ? 0. : min(1.4, u * 1.5); fall = vec2(0, 620. * u * u); }
  float a = (luck.y - .5) * 3.4 * e, c = cos(a), s = sin(a), flip = cos((luck.x - .4) * 3. * e);
  vec2 k = spot - mid; k.x *= flip; k = mat2(c, s, -s, c) * k * (1. + .3 * e);
  where = mid + moved + k + (d / max(r, 1.) * reach * (.07 + .22 * luck.x) + vec2(0, 26. * luck.y)) * e + fall;
  from = spot + moved; lit = .7 + .5 * flip; int i = gl_VertexID % 3; rim = vec3(i == 0, i == 1, i == 2);
  vec2 g = where / size * 2. - 1.; gl_Position = vec4(g.x, -g.y, 0, 1);
}`
export const SHARD_PAINT = `${HEAD}${NOISE}${SEE}
in vec2 from; in vec2 where; in vec3 rim; flat in float out_; flat in float lit;
uniform float lying; uniform vec2 moved;
out vec4 o;
void main() {
  if (out_ < .004) discard;
  float r = length(where - at);
  if (lying > .5) {
    // Behind the page it is dark, apart from what the blow left glowing.
    vec3 c = vec3(.014, .01, .03) + mine * exp(-r / (reach * .3)) * (.3 + .5 * fbm(where / 30. + now * .3)) * min(1., out_ * 1.4); o = vec4(c, 1) * smoothstep(0., .12, out_) * (inside(where) ? .6 : 1.); return;
  }
  if (kind == 4) { float n = fbm(from / 13.), b = min(rim.x, min(rim.y, rim.z)); vec3 i = mix(vec3(.5, .78, 1), mine, .15) * (.3 + .5 * lit + .5 * n * n) + vec3(1) * smoothstep(.07, 0., b) * .6; o = vec4(min(i, 1.), 1) * out_ * .8; return; }
  vec3 c = known(from) ? see(from) : vec3(.12, .1, .19) + .05 * noise(from * .08);
  float edge = min(rim.x, min(rim.y, rim.z)), w = fwidth(edge);
  c = c * mix(1., lit, out_) * 1.15 + mix(mine, vec3(1), .35) * smoothstep(w * 2.2, w * .4, edge) * .85 * out_;
  o = vec4(min(c, 1.), 1);
}`
