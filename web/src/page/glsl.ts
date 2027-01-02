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
uniform float omen;  // 0 to 1 before the blow
uniform float t;     // seconds since the blow, below 0 before it
uniform float now;
uniform vec3 mine, other;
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
/** A letter nobody can read: a few strokes between the nine corners of a small grid. */
float rune(vec2 p, float n) {
  if (max(abs(p.x - .5), abs(p.y - .5)) > .5) return 0.;
  float v = 1.; p = (p - .5) * 3.2;
  for (float i = 0.; i < 4.; i++) {
    vec2 a = floor(vec2(hash(vec2(n, i)), hash(vec2(i, n + 3.))) * 3.) - 1., b = floor(vec2(hash(vec2(n + 5., i)), hash(vec2(i + 9., n))) * 3.) - 1.;
    a.x *= .7; b.x *= .7; vec2 ab = b - a; v = min(v, length(p - a - ab * clamp(dot(p - a, ab) / max(dot(ab, ab), .001), 0., 1.)));
  }
  return smoothstep(.2, .06, v);
}
float ngon(vec2 p, float n, float r) { float a = atan(p.y, p.x), s = 6.28318 / n; return cos(floor(.5 + a / s) * s - a) * length(p) - r; }
void main() {
  vec2 p = vec2(gl_FragCoord.x / dpr, size.y - gl_FragCoord.y / dpr);
  float reach = max(size.x, size.y);
  vec2 d = p - at; float r = length(d), a = atan(d.y, d.x);
  vec3 c = vec3(0); float dark = 0.;
  // The ring keeps its light. Around it the page goes dark.
  vec2 q = max(ring.xy - p, p - ring.zw); float out_ = max(q.x, q.y); float away = smoothstep(-30., 90., out_);
  float fade = t < 0. ? omen : 1. - smoothstep(1.6, 2.6, t);
  float burst = t < 0. ? 0. : exp(-t * 3.2);
  float front = t * reach * .85;
  // The wave of the blow runs over the page.
  float wave = t < 0. ? 0. : line(r - front, 26. + t * 40.) * exp(-t * 1.5);

  if (kind == 0) {
    // A circle as wide as the page, drawn while everybody waits.
    dark = .66 * fade * away;
    float R = min(max(size.x * .49, size.y * .36), size.y * .56); vec2 u = (p - size * .5) / R; u.y *= 1.12; float l = length(u); a = atan(u.y, u.x);
    float w = 1.6 / R;
    float show = t < 0. ? omen : fade;
    float drawn = smoothstep(0., .08, show * 1.15 - fract(a / 6.28318 + .25));
    float g = 0.;
    g += line(l - 1., w * 2.2) * 1.2 + line(l - .955, w) + line(l - .8, w) + line(l - .775, w * 1.6) + line(l - .5, w * 1.5) + line(l - .3, w);
    vec2 s = turn(now * .22) * u;
    g += line(ngon(s, 3., .4), w * 1.4) * step(l, .81) + line(ngon(-s, 3., .4), w * 1.4) * step(l, .81);
    vec2 s2 = turn(-now * .34) * u;
    g += line(ngon(s2, 4., .353), w) * step(l, .51) + line(ngon(turn(.7854) * s2, 4., .353), w) * step(l, .51);
    float m = 52., aa = atan(s2.y, s2.x) / 6.28318 * m, cell = floor(aa);
    if (l > .82 && l < .94) g += rune(vec2(fract(aa), (l - .82) / .115), cell) * 1.1;
    float m2 = 30., ab = atan(s.y, s.x) / 6.28318 * m2;
    if (l > .62 && l < .73) g += rune(vec2(fract(ab), (l - .62) / .1), floor(ab) + 60.) * .8;
    vec3 tint = mix(mine, vec3(1, .86, .55), .35 + .3 * sin(a * 2. + now));
    c += tint * g * drawn * (.5 + .5 * show + burst * 1.2) * mix(.35, 1., away);
    c += tint * exp(-l * 2.6) * (.16 * show + burst * .7);
  } else if (kind == 1) {
    // Clouds roll in from the top, and light up from within.
    dark = (.5 + .2 * smoothstep(size.y * .5, 0., p.y)) * fade * away;
    float n = fbm(p / 210. + vec2(now * .22, -now * .05)), high = smoothstep(size.y * .5, 0., p.y + n * 130.);
    dark = max(dark, high * n * 1.35 * fade * mix(.4, 1., away));
    float flick = t < 0. ? omen * .5 * smoothstep(.62, .9, noise(vec2(now * 2.4, 3.))) : exp(-t * 4.);
    c += mix(mine, vec3(.7, .84, 1), .6) * high * pow(n, 2.) * (flick * 2.4 + .12 * fade);
    c += vec3(.75, .87, 1) * burst * (.34 * exp(-abs(d.x) / (size.x * .28)) + .1);
  } else if (kind == 2) {
    // Dust stands in the air, lit from below by what is under the page.
    dark = .5 * fade * away;
    float n = fbm(p / 150. + vec2(now * .12, now * .3)), low = smoothstep(size.y * .35, size.y * 1.05, p.y + n * 110.);
    float heat = t < 0. ? omen * .35 : fade;
    c += mix(vec3(1, .3, .06), mine, .25) * low * n * n * 1.15 * heat;
    dark = max(dark, low * n * .8 * fade * away);
    c += vec3(1, .6, .3) * exp(-r / (reach * .22)) * burst * .7;
  } else {
    // A hole where the light goes, with what is left of it going round.
    float grow = t < 0. ? omen * omen * .42 : t < 1.3 ? .42 + .58 * smoothstep(0., .5, t) : max(0., 1. - smoothstep(1.3, 1.52, t));
    float H = min(size.x, size.y) * .15 * grow + .001;
    dark = .74 * (t < 1.3 ? max(omen, step(0., t)) : 1. - smoothstep(1.35, 2.3, t)) * mix(.5, 1., away);
    float l = r / H;
    vec2 e = turn(.32) * d; e.y *= 3.4; float el = length(e) / H;
    float swirl = fbm(vec2(atan(e.y, e.x) * 2.2 + 7. / max(el, .3) + now * 2.2, el * 1.6 - now * 1.4));
    float disk = smoothstep(1.2, 1.7, el) * exp(-max(el - 1.7, 0.) * .62) * (.35 + 1.5 * swirl * swirl);
    vec3 hot = mix(mix(vec3(1, .5, .16), mine, .45), vec3(1, .95, .85), smoothstep(3., 1.3, el));
    float arm = fbm(vec2(a * 1.5 + log(max(r, 1.)) * 3.2 - now * 3.2, log(max(r, 1.)) * 2.));
    float live = step(.02, grow);
    c += hot * disk * 1.5 * live * (e.y > 0. || l > 1. ? 1. : 0.);
    c += mix(mine, vec3(.6, .5, 1), .5) * pow(arm, 3.) * 1.5 * exp(-r / (reach * .3)) * live * min(1., grow * 1.6);
    float hole = smoothstep(1.03, .97, l) * live;
    bool front_ = e.y > 0. && el > 1.2;
    if (!front_) c *= 1. - hole;
    dark = max(dark, hole);
    c += vec3(1, .9, .75) * line(l - 1.05, .035) * live * 1.3;
    float out2 = t - 1.34;
    if (out2 > 0.) { wave = line(r - out2 * reach * 1.1, 40.) * exp(-out2 * 2.); c += mine * exp(-out2 * 5.) * exp(-r / (reach * .25)) * 1.2; }
  }
  c += mix(mine, vec3(1), .45) * wave * .9;
  if (held > .5 && away > .01) {
    // The page itself gives way: these are its own letters. Every browser without this throws the real panels about instead.
    float live = fade * step(-1., t); vec2 from = p - d / max(r, 1.) * wave * 38.; float shade = 1., gap = 0.;
    if (t < 0.) from += (vec2(noise(vec2(now * 21., 1.)), noise(vec2(now * 23., 5.))) - .5) * 7. * omen * omen;
    else if (kind == 0) for (float i = 0.; i < 24.; i++) {
      vec2 hit = vec2(h(i + 9.) * size.x, size.y * (.25 + .75 * h(i + 19.))); float u = t - (.52 + h(i) * 1.25);
      if (u > 0. && u < 1.) { vec2 e = p - hit; float l = length(e); from -= e / max(l, 1.) * sin((l - u * 420.) * .05) * exp(-abs(l - u * 420.) / 46.) * 17. * (1. - u); }
    }
    else if (kind == 1) { float s = sign(d.x + (noise(vec2(p.y * .012, 3.)) - .5) * 90.); from -= vec2(s * 26. * exp(-abs(d.x) / 300.) * step(0., d.y), 0) * live * smoothstep(0., .1, t); }
    else if (kind == 2) {
      // It breaks into slabs. Each tips over by itself, and they all find their way home.
      float S = 210.; vec2 g = floor(p / S), best = vec2(0), id = vec2(0); float n1 = 1e9, n2 = 1e9;
      for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 k = g + vec2(x, y); vec2 m = (k + .2 + .6 * vec2(hash(k), hash(k + 31.))) * S; float l = length(p - m); if (l < n1) { n2 = n1; n1 = l; best = m; id = k; } else n2 = min(n2, l); }
      float late = t - length(best - at) / (reach * 1.3), amp = late < 0. ? 0. : exp(-late * .9) * smoothstep(0., .1, late) * (1. - smoothstep(1.4, 2.1, t));
      float tip = (hash(id + 7.) - .5) * .34 * amp; vec2 lift_ = (vec2(hash(id + 3.), hash(id + 5.)) - vec2(.5, .35)) * 74. * amp;
      from = best + turn(tip) * (p - best - lift_); shade = 1. + (hash(id + 11.) - .5) * .7 * amp; gap = smoothstep(16. * amp + .01, 0., n2 - n1) * step(.02, amp);
    }
    else { float g = t < 1.34 ? smoothstep(0., .9, t) : exp(-(t - 1.34) * 4.) * cos((t - 1.34) * 9.); float w = exp(-r / (reach * .24)) * g; from = at + turn(w * 2.6) * d * (1. + w * 1.5); }
    vec2 uv = (from + slid) / size, k = d / max(r, 1.) * (wave * 4. + .25 * live) / size;
    vec3 seen = vec3(texture(paper, uv + k).r, texture(paper, uv).g, texture(paper, uv - k).b) * shade;
    seen = mix(seen, vec3(1, .42, .1) * (.4 + .6 * noise(p * .05)), gap) * (1. - dark * (kind == 2 ? .55 : .8)) * (kind == 3 ? 1. - smoothstep(1.02, .98, r / (min(size.x, size.y) * .15 * max(0., min(1., t < 1.34 ? 1. : 0.)) + .001)) : 1.);
    // All or nothing: a place where both could be seen would show every letter twice.
    float over = smoothstep(.01, .05, away);
    o = vec4(mix(c, min(vec3(1), seen + c), over), mix(max(dark, max(c.r, max(c.g, c.b))), 1., over)); o.a = max(o.a, max(o.r, max(o.g, o.b))); return;
  }
  c = c / (1. + max(0., max(c.r, max(c.g, c.b)) - 1.) * .7); c = min(c, 1.);
  o = vec4(c, max(dark, max(c.r, max(c.g, c.b))));
  o.a = max(o.a, max(o.r, max(o.g, o.b)));
}`

/** Thousands of sparks, and not one of them is known to JavaScript: each works out its own place from its number and the time. */
export const DUST = `${HEAD}
in vec2 corner;
out vec2 uv; out vec4 tint; flat out float rock;
float h(float n) { return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }
void main() {
  float n = float(gl_InstanceID), a = h(n), b = h(n + 1e3), c = h(n + 2e3), e = h(n + 3e3);
  float reach = max(size.x, size.y);
  vec2 p = vec2(-99), v = vec2(0, -1); float w = 2. + e * 3., long_ = 1., glow = 0.; rock = 0.;
  vec3 k = mix(mine, vec3(1, .9, .7), c * .7);
  if (t < 0.) {
    // From every corner of the page, all of it goes to one place.
    float life = .7 + b * .6, u = fract(now / life + a), s = a * 6.28318 * 7. + floor(now / life + a) * 2.4;
    vec2 from = at + vec2(cos(s), sin(s)) * reach * (.3 + .42 * c);
    float g = u * u; float bow = (1. - u) * .5; vec2 d = from - at; float cs = cos(bow), sn = sin(bow);
    p = at + mat2(cs, sn, -sn, cs) * d * (1. - g); v = -d; long_ = 3. + 9. * u; glow = omen * smoothstep(0., .2, u) * (1. - u * .5);
  } else if (kind == 0) {
    if (n < 46.) {
      // Stars fall on the page, one here and one there.
      float born = .1 + a * 1.25, u = (t - born) / .42; vec2 to = vec2(h(n + 9.) * size.x, size.y * (.25 + .75 * h(n + 19.)));
      vec2 go = vec2(-.38, 1.) * reach * .75; p = to - go * (1. - u); v = go; w = 16. + e * 16.; long_ = 13.; rock = -1.; p -= normalize(go) * w * long_ * .8; glow = u > 0. && u < 1. ? 1.4 : 0.;
    } else if (n < 92.) {
      // Each of them leaves a ring where it hit.
      float id = n - 46., u = t - (.1 + h(id) * 1.25 + .42); p = vec2(h(id + 9.) * size.x, size.y * (.25 + .75 * h(id + 19.))); rock = -2.;
      w = u > 0. ? 20. + 190. * (1. - exp(-u * 4.)) : 1.; glow = u > 0. ? max(0., 1. - u / .6) * 1.5 : 0.;
    } else {
      float id = floor(h(n + 5.) * 46.), born = .1 + h(id) * 1.25 + .42, u = t - born; vec2 to = vec2(h(id + 9.) * size.x, size.y * (.25 + .75 * h(id + 19.)));
      float s = a * 6.28318, f = (90. + 420. * b * b); v = vec2(cos(s), sin(s) - .5) * f; v.y += u * 620.;
      p = to + vec2(cos(s), sin(s) - .5) * f * u + vec2(0, 310. * u * u); long_ = 2.4; glow = u > 0. ? max(0., 1. - u / (.45 + .6 * c)) * 1.2 : 0.;
    }
  } else if (kind == 1) {
    // Embers along the burn, and a fan of sparks where it struck.
    float born = c * .25, u = t - born; bool fan = n < 420.;
    vec2 from = fan ? at : vec2(at.x + sin(b * 31.) * 60. * (.3 + b), at.y + b * (size.y - at.y)); float s = a * 6.28318, f = fan ? 200. + 900. * e * e : 30. + 160. * e;
    v = vec2(cos(s), sin(s)) * f * exp(-u * 2.) + vec2(0, fan ? 460. * u : -70.);
    p = from + vec2(cos(s), sin(s)) * f * (1. - exp(-u * 2.)) * .5 + vec2(0, fan ? 230. * u * u : -70. * u) + vec2(sin(u * 5. + n) * 6., 0);
    long_ = fan ? 4. : 1.; k = mix(vec3(.72, .86, 1), vec3(1, .55, .2), smoothstep(.1, .8, u)); glow = u > 0. ? max(0., 1. - u / (1. + 1.3 * c)) * 1.3 : 0.;
  } else if (kind == 2) {
    // Pieces of the page go up and come down again.
    float born = a * .5, u = t - born; vec2 from = vec2(h(n + 7.) * size.x, size.y * (.3 + .75 * b)); float f = 320. + 760. * c;
    v = vec2((e - .5) * 260., -f + 1500. * u); p = from + vec2((e - .5) * 260. * u, -f * u + 750. * u * u);
    if (n < 260.) { rock = 1. + e; w = 4. + 13. * e * e; k = mix(vec3(.16, .13, .22), vec3(.42, .36, .5), c); glow = u > 0. ? smoothstep(2., 1.5, u) : 0.; }
    else { k = mix(vec3(1, .42, .1), mine, c * .5); p = from + vec2(sin(u * 3. + n) * 20., -(60. + 240. * e) * u); v = vec2(0, -1); long_ = 1.6; w *= .8; glow = u > 0. ? max(0., 1. - u / 1.7) : 0.; }
  } else {
    float s = a * 6.28318 * 9.;
    if (t < 1.34) {
      float u = fract(t * (.5 + b * .6) + c), f = reach * (.06 + .6 * (1. - u) * (1. - u)); s += (1. - f / reach) * 7. + t * 1.4;
      p = at + vec2(cos(s), sin(s)) * f; v = vec2(-sin(s), cos(s)) - vec2(cos(s), sin(s)) * .5; long_ = 4. + 6. * u; glow = smoothstep(0., .15, u) * .95 * smoothstep(1., 1.25, f / (min(size.x, size.y) * .15)); k = mix(k, vec3(.66, .55, 1), .5);
    } else {
      float u = t - 1.34, f = reach * (.25 + .9 * b); v = vec2(cos(s), sin(s)); p = at + v * f * (1. - exp(-u * 2.6)); long_ = 2. + 14. * exp(-u * 3.); glow = max(0., 1. - u / (.5 + .7 * c)) * 1.3;
    }
  }
  vec2 dir = normalize(v + 1e-4), cr = corner;
  if (rock > 0.) { float s = now * (e - .5) * 9. + n; dir = vec2(cos(s), sin(s)); }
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
  else if (rock < 0.) { float x = uv.x * .5 + .5, slim = .07 + .5 * pow(x, 5.); g = pow(x, 2.6) * exp(-pow(uv.y / slim, 2.)) * smoothstep(1., .93, x); g += exp(-dot(vec2((uv.x - .82) * 13., uv.y) * 2.2, vec2((uv.x - .82) * 13., uv.y) * 2.2)); } vec3 c = min(vec3(1), tint.rgb * g * tint.a + g * g * g * tint.a * .8); o = vec4(c, max(c.r, max(c.g, c.b)));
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
  float heat = exp(-u * 1.1) * (.75 + .5 * n); vec3 lava = mix(vec3(1, .28, .05), vec3(1, .9, .6), core * heat);
  vec3 c = lava * core * heat * 1.4 * cool; o = vec4(min(c, 1.), edge * .93 * cool); o.a = max(o.a, max(o.r, o.g));
}`
