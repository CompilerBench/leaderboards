/** The programs of the storm over the page. Light comes out premultiplied: what glows covers the page only as much as it shines. */
const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * mat2(1.6, 1.2, -1.2, 1.6) + 7.; a *= .5; } return v; }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
`
const HEAD = `#version 300 es
precision highp float;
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

export const SKY = `${HEAD}${NOISE}
uniform float dpr;
uniform sampler2D paper;  // the page itself, in browsers that can draw it
uniform float held;       // 1 when there is such a picture
uniform vec2 slid;        // how far somebody scrolled since it was taken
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
  vec2 p = vec2(gl_FragCoord.x / dpr, size.y - gl_FragCoord.y / dpr);
  vec2 d = p - at; float r = length(d);
  vec3 c = vec3(0);
  // The ring keeps its light. Around the blow the page goes a little darker. Everywhere else it stays as it is.
  vec2 q = max(ring.xy - p, p - ring.zw); float away = smoothstep(-30., 60., max(q.x, q.y));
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
  vec2 from = p; float shade = 1., gap = 0.; vec3 glow = mix(mine, vec3(1, .9, .7), .3);

  if (t < 0.) {
    // Nothing leaves the ring before the blow lands.
  } else if (kind == 0) {
    // Cracked into slabs. Each one sits a hair out of place until the cracks close, the nearest ones most.
    vec2 best, id; float rim; cells(p, 105., best, id, rim);
    float l = length(best - at), late = t - l / (reach * 1.3), amp = late < 0. ? 0. : smoothstep(0., .08, late) * (1. - smoothstep(1.3, 2.1, t)) * exp(-l / (reach * .5));
    from = best + turn((hash(id + 7.) - .5) * .03 * amp) * (p - best - (vec2(hash(id + 3.), hash(id + 5.)) - vec2(.5, .35)) * 7. * amp);
    shade = 1. + (hash(id + 11.) - .5) * .5 * amp; gap = smoothstep(8. * amp + .01, 0., rim) * step(.03, amp);
    if (held < .5) c += glow * gap * .5 * away;
  } else if (kind == 1) {
    // The sky has nothing to do with it: the light comes from the blow, and comes once more.
    float flick = exp(-t * 4.) + .6 * exp(-pow((t - .4) * 8., 2.));
    c += mix(mine, vec3(.7, .85, 1), .55) * flick * .5 * exp(-near_ / (reach * .42));
    dark *= 1.4;
  } else if (kind == 2) {
    for (float i = 0.; i < 3.; i++) {
      float u = t - i * .14, a = way * (-.34 + i * .62 - step(1.5, i) * 1.5); if (u < 0.) continue;
      vec2 along = vec2(cos(a), sin(a)); float l = dot(d, along), s = dot(d, vec2(-along.y, along.x)), on = step(abs(l), u * reach * 3.);
      float close = 1. - smoothstep(1.1, 1.9, u), thin = smoothstep(reach * .95, 0., abs(l));
      c += (mix(mine, vec3(1), line(s, 2.)) * line(s, 1.5 + 9. * exp(-u * 7.)) * (1.5 * exp(-u * 2.2) + .35 * close) + mine * line(s, 34.) * .5 * exp(-u * 4.)) * on * thin;
      from -= along * sign(s) * 4. * on * thin * smoothstep(0., .1, u) * close; gap = max(gap, smoothstep(2.6, .6, abs(s)) * on * thin * close);
    }
  } else if (kind == 3) {
    // The edge of the fire runs outwards. Behind it the page is charred for a moment, and then it is fine again.
    float n = fbm(p / 46. + vec2(0, now * .7)), e = reach * .95 * (1. - exp(-t * 2.)) - near_ + (n - .5) * 120.;
    float flame = smoothstep(-40., 0., e) * (1. - smoothstep(0., 30., e)), char_ = smoothstep(0., 26., e);
    vec3 hot = mix(mix(vec3(1, .26, .04), mine, .3), vec3(1, .88, .5), line(e, 9.));
    c += hot * (line(e, 7.) * 1.2 + flame * n * 1.5) * live + vec3(1, .36, .08) * char_ * pow(fbm(p / 22.), 4.) * 2.6 * live;
    dark = max(dark, char_ * .6 * live); from.y += (noise(vec2(p.x * .05, p.y * .05 + now * 4.)) - .5) * 4. * flame;
  } else if (kind == 4) {
    // Ice, one crystal after the other.
    vec2 best, id; float rim; cells(p, 46., best, id, rim);
    float e = reach * .95 * (1. - exp(-t * 2.1)) - length(best - at) * (1.2 - .35 * ahead) + (hash(id) - .5) * 90., in_ = smoothstep(0., 30., e) * live;
    float vein = smoothstep(5., 0., rim), frost = fbm(p / 15.);
    c += mix(vec3(.72, .9, 1), mine, .25) * in_ * (.1 + .16 * hash(id + 3.) + .5 * vein + .3 * pow(frost, 2.)) + vec3(.9, .97, 1) * in_ * exp(-e / 60.) * .5;
    from += (vec2(hash(id + 5.), hash(id + 9.)) - .5) * 5. * in_;
  } else if (kind == 5) {
    // Rings like in a pond. They bend what they pass.
    for (float i = 0.; i < 4.; i++) {
      float u = t - i * .17; if (u < 0.) continue;
      float g = (near_ - u * reach * .6) / 26.; from -= d / max(r, 1.) * g * exp(-g * g) * 9. * exp(-u * 1.1);
      c += (mix(mine, vec3(1), .5) * line(g, .12) * .8 + mine * exp(-g * g) * .3) * exp(-u * 1.7);
    }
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
    float g = t < 1.34 ? smoothstep(0., .9, t) : exp(-(t - 1.34) * 4.), w = exp(-r / (reach * .2)) * g; from = at + turn(w * .35) * d * (1. + w * .4); // only close to the hole
    float u = t - 1.34; wave = u > 0. ? line(r - u * reach, 24.) * exp(-u * 2.) : 0.;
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
  c *= local; gap *= local; shade = mix(1., shade, local); from = mix(p, from, local);
  if (held > .5 && away > .01) {
    vec2 uv = (from + slid) / size, k = d / max(r, 1.) * (wave * 1.5 + .15 * live) * local / size;
    vec3 seen = vec3(texture(paper, uv + k).r, texture(paper, uv).g, texture(paper, uv - k).b) * shade;
    seen = mix(seen, glow * (.35 + .5 * noise(p * .05)), gap) * (1. - dark * .85) * (1. - hole);
    // All or nothing: a place where both could be seen would show every letter twice.
    float over = smoothstep(.01, .05, away);
    o = vec4(mix(c, min(vec3(1), seen + c), over), mix(max(max(dark, hole), max(c.r, max(c.g, c.b))), 1., over)); o.a = max(o.a, max(o.r, max(o.g, o.b))); return;
  }
  dark = max(dark, hole);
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
  } else if (kind == 6) {
    float s = a * 6.28318 * 9.;
    if (t < 1.34) {
      float u = fract(t * (.2 + b * .2) + c), f = reach * (.08 + .8 * (1. - u) * (1. - u)); s += (1. - f / reach) * 4. + t * .35;
      p = at + vec2(cos(s), sin(s)) * f; v = vec2(-sin(s), cos(s)) - vec2(cos(s), sin(s)) * .5; long_ = 2. + 3. * u; glow = smoothstep(0., .15, u) * smoothstep(0., .3, t) * .95 * smoothstep(1., 1.25, f / (reach * .17)); k = mix(k, vec3(.66, .55, 1), .5);
    } else { float u = t - 1.34, f = reach * (.2 + .7 * b); v = vec2(cos(s), sin(s)); p = at + v * f * (1. - exp(-u * 1.8)); long_ = 2. + 5. * exp(-u * 3.); glow = max(0., 1. - u / (.5 + .7 * c)) * 1.3; }
  }
  vec2 dir = normalize(v + 1e-4), cr = corner;
  if (rock > 0.) { float s = now * (e - .5) * 7. + n; dir = vec2(cos(s), sin(s)); }
  vec2 off = dir * cr.x * w * long_ + vec2(-dir.y, dir.x) * cr.y * w;
  vec2 g = (p + off) / size * 2. - 1.; gl_Position = glow > 0. ? vec4(g.x, -g.y, 0, 1) : vec4(9, 9, 9, 1);
  uv = cr; tint = vec4(k, glow);
}`
export const DUST_PAINT = `#version 300 es
precision mediump float;
in vec2 uv; in vec4 tint; flat in float rock; out vec4 o;
void main() {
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
