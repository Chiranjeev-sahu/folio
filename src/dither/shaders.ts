/* GLSL for the site's one-ink dither renderer. Everything is drawn at the resolution
   of the dither cell itself, so a full-width scene is only a few hundred pixels wide. */

export const vertex = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const head = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uDevelop; uniform vec3 uPointer; uniform vec3 uInk[4];
uniform float uMix; uniform vec2 uShift;
out vec4 color;
float bayer2(vec2 a){ a = floor(a); return fract(a.x * .5 + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }
float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 q){ return noise(q)*.55 + noise(q*2.1+7.)*.3 + noise(q*4.3+3.)*.15; }
vec4 ink(float l, vec2 cell){
  float v = clamp(l, 0., 1.) * 3.;
  int i = int(min(3., floor(v + bayer8(cell) * .984 + .008)));
  return vec4(uInk[i], 1.);
}`;

/* The engraving: sampled as luminance, with slow light moving across it. */
export const engraving = `${head}
uniform sampler2D uImage; uniform vec2 uImageSize; uniform vec2 uFocus; uniform float uZoom; uniform float uCalm;
void main(){
  vec2 cell = floor(gl_FragCoord.xy); vec2 uv = (cell + .5) / uRes; uv.y = 1. - uv.y;
  float rs = uRes.x / uRes.y, ri = uImageSize.x / uImageSize.y;
  vec2 span = (rs > ri ? vec2(1., ri / rs) : vec2(rs / ri, 1.)) / uZoom;
  vec2 st = (1. - span) * uFocus + uv * span;
  vec3 s = texture(uImage, st).rgb;
  float l = pow(clamp(max(s.r, s.g) * 1.62, 0., 1.), 1.12);
  float drift = fbm(uv * vec2(rs, 1.) * 2.1 + vec2(-uTime * .035, uTime * .02));
  l *= .62 + drift * .85;
  l += (drift - .5) * .07;
  float d = distance(uv * vec2(rs, 1.), uPointer.xy * vec2(rs, 1.));
  l += uPointer.z * exp(-d * d * 15.) * (.1 + l * .85);
  float calm = rs > 1. ? smoothstep(.34, .62, uv.x + (1. - uv.y) * .22) : smoothstep(.66, .4, uv.y);
  l *= mix(uCalm, 1., calm);
  l *= mix(mix(.3, 1., uCalm), 1., smoothstep(.03, .17, uv.y)); // the navigation sits here
  float front = distance(uv, vec2(.78, .42)) * .62 + fbm(uv * 5.) * .38;
  l *= smoothstep(front - .02, front + .3, uDevelop * 1.35);
  color = ink(l, cell);
}`;

/* Large lettering, lit by the same moving light. */
export const lettering = `${head}
uniform sampler2D uImage;
void main(){
  vec2 cell = floor(gl_FragCoord.xy); vec2 uv = (cell + .5) / uRes; uv.y = 1. - uv.y;
  float rs = uRes.x / uRes.y;
  float m = texture(uImage, uv).r;
  vec2 q = uv * vec2(rs, 1.);
  float d = distance(q, uPointer.xy * vec2(rs, 1.));
  float light = .16 + .5 * smoothstep(1.05, -.1, uv.y) + (fbm(q * 1.4 + vec2(uTime * .09, 0.)) - .5) * .62;
  light += uPointer.z * exp(-d * d * 9.) * .7;
  light *= smoothstep(uv.x - .1, uv.x + .25, uDevelop * 1.2);
  color = ink(m * clamp(light, 0., 1.), cell);
}`;

const sdf = `
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float box(vec3 p, vec3 b){ vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float cyl(vec3 p, float h, float r){ vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h); return min(max(d.x, d.y), 0.) + length(max(d, 0.)); }
float torus(vec3 p, vec2 t){ return length(vec2(length(p.xz) - t.x, p.y)) - t.y; }
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)) - r; }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float bowl(vec3 p, float r, float h, float t){ float w = sqrt(r*r - h*h); vec2 q = vec2(length(p.xz), p.y);
  return (h * q.x < w * q.y ? length(q - vec2(w, h)) : abs(length(q) - r)) - t; }
float ease(float x){ x = clamp(x, 0., 1.); return x < .5 ? 16.*x*x*x*x*x : 1. - pow(-2.*x + 2., 5.) / 2.; }`;

/* Each scene supplies: map(p) -> (distance, material), and backdrop(q) for light in the air. */
export const scenes = {
  /* AI GTM Engine: one record has to pass four checks. */
  gates: `
  vec2 map(vec3 p){
    p.y += .3; p.xz *= rot(1.02 + sin(uTime * .22) * .1 + uShift.x * .35);
    float t = fract(uTime * .085), x = mix(-2.5, 2.5, t), d = 1e3;
    for (int i = 0; i < 4; i++){
      float gx = -1.2 + float(i) * .8; vec3 q = p - vec3(gx, 0., 0.);
      float s = .84; q.yz *= rot(exp(-pow((x - gx) * 2.6, 2.)) * .5);
      d = min(d, max(box(q, vec3(.06, s, s)), -box(q, vec3(.2, s - .13, s - .13))) - .012);
    }
    float b = length(p - vec3(x, 0., 0.)) - .25;
    return b < d ? vec2(b, 1.) : vec2(d, .72);
  }
  float backdrop(vec2 q){ return 0.; }`,
  /* Outbound: a sealed letter. */
  envelope: `
  float letter(vec3 p){
    float d = box(p, vec3(1.34, .88, .055)) - .02;
    vec3 q = vec3(abs(p.x), p.y, p.z - .078);
    d = max(d, -cap(q, vec3(1.36, .9, 0.), vec3(0., -.1, 0.), .026));
    d = max(d, -cap(q, vec3(1.36, -.9, 0.), vec3(.3, .05, 0.), .018));
    return d;
  }
  vec2 map(vec3 p){
    float a = sin(uTime * .42) * .42 + uShift.x * .6;
    vec3 q = p - vec3(0., .12 + sin(uTime * .8) * .05, 0.);
    q.xy *= rot(-.1); q.xz *= rot(a - .25); q.yz *= rot(.14 + uShift.y * .25);
    float d = letter(q);
    float seal = length(vec2(max(length(q.xy - vec2(0., -.1)) - .2, 0.), max(abs(q.z - .09) - .02, 0.))) - .03;
    vec3 r = p - vec3(.42, .02, -.95); r.xy *= rot(.13); r.xz *= rot(a * .6 - .25); float e = letter(r);
    vec2 h = d < e ? vec2(d, .92) : vec2(e, .4);
    return seal < h.x ? vec2(seal, .34) : h;
  }
  float backdrop(vec2 q){ return 0.; }`,
  /* Reverse ICP: turn it over and work backward. */
  hourglass: `
  vec2 map(vec3 p){
    float c = uTime / 9., k = floor(c), f = fract(c);
    float turn = (k + ease(f / .2)) * 3.14159265;
    p.y -= .06; p.xy *= rot(turn + .1); p.xz *= rot(uTime * .16 + uShift.x * .8);
    float r = length(p.xz), y = abs(p.y);
    float w = .075 + .6 * smoothstep(0., .62, y) * (1. - .22 * smoothstep(.55, 1.05, y));
    float g = max((r - w) * .62, y - 1.02);
    float s = mod(k, 2.) < .5 ? 1. : -1., lv = smoothstep(.2, 1., f), py = p.y * -s;
    bool sand = (py > 0. && py < mix(.86, .06, lv)) || (py < 0. && py < mix(-1., -.34, lv) + (.6 - r) * .32);
    float d = cyl(p - vec3(0., sign(p.y) * 1.1, 0.), .07, .86) - .02;
    vec3 q = p; float a = atan(q.z, q.x), n = 2.0943951; a = mod(a + n * .5, n) - n * .5; q.xz = r * vec2(cos(a), sin(a));
    d = min(d, cap(q, vec3(.76, -1.08, 0.), vec3(.76, 1.08, 0.), .048));
    return d < g ? vec2(d, .82) : vec2(g, sand ? 1.05 : .3);
  }
  float backdrop(vec2 q){ return 0.; }`,
  /* Buying signals: listening for a change. */
  dish: `
  vec2 map(vec3 p){
    vec3 b = p - vec3(0., -.12, 0.);
    float d = cap(p, vec3(0., -.25, 0.), vec3(0., -1.15, 0.), .1);
    d = min(d, cyl(p - vec3(0., -1.17, 0.), .05, .52) - .015);
    for (int i = 0; i < 3; i++){ float a = float(i) * 2.0944 + .5; d = min(d, cap(p, vec3(0., -.68, 0.), vec3(cos(a) * .48, -1.15, sin(a) * .48), .034)); }
    b.xz *= rot(.62 + sin(uTime * .3) * .42 + uShift.x * .6); b.yz *= rot(-.92 + sin(uTime * .21) * .07);
    d = smin(d, length(b) - .19, .08);
    vec3 q = b - vec3(0., 1.42, 0.);
    float o = bowl(q, 1.36, -.74, .026);
    float f = length(b - vec3(0., 1.2, 0.)) - .1;
    for (int i = 0; i < 3; i++){ float a = float(i) * 2.0944; f = min(f, cap(b, vec3(cos(a) * 1.06, .7, sin(a) * 1.06), vec3(0., 1.2, 0.), .02)); }
    d = min(d, f);
    return o < d ? vec2(o * .9, .95) : vec2(d, .7);
  }
  float backdrop(vec2 q){
    float r = length(q - vec2(-.62, .52)), w = fract(r * 1.5 - uTime * .16);
    return smoothstep(.8, 1., w) * smoothstep(2.6, .7, r) * smoothstep(.55, .8, r) * .3;
  }`,
  /* Speed-to-Lead: someone is at the desk. */
  bell: `
  vec2 map(vec3 p){
    float f = fract(uTime / 4.2), press = smoothstep(0., .02, f) * smoothstep(.1, .04, f);
    float ring = exp(-f * 7.) * step(.02, f) * sin(uTime * 46.) * .02;
    p.y += .56; p.xz *= rot(uShift.x * .5);
    vec3 b = p; b.xy *= rot(ring);
    float r = length(b.xz);
    float dome = max(length(b * vec3(1., 1.12, 1.)) - 1.12, -b.y + .1) * .85;
    dome = smin(dome, torus(b - vec3(0., .12, 0.), vec2(1.14, .05)), .08);
    dome = max(dome, -(abs(r - .92) - .012 + step(b.y, .3)));
    float stem = cyl(b - vec3(0., 1.08, 0.), .1, .085);
    float knob = cyl(b - vec3(0., 1.23 - press * .09, 0.), .045, .2) - .05;
    float base = cyl(p - vec3(0., -.12, 0.), .1, 1.32) - .035;
    float d = min(dome, min(stem, knob));
    return d < base ? vec2(d, .92) : vec2(base, .36);
  }
  float backdrop(vec2 q){
    float f = fract(uTime / 4.2), r = length((q - vec2(0., -.05)) * vec2(1., 1.15)), w = f * 4.4 + .5;
    return exp(-pow((r - w) * 7., 2.)) * (1. - f) * .55 + exp(-pow((r - w + .34) * 9., 2.)) * (1. - f) * .3;
  }`,
} as const;
export type SceneName = keyof typeof scenes;

export const object = (scene: SceneName) => `${head}
${sdf}
${scenes[scene]}
vec3 normal(vec3 p){ vec3 n = vec3(0.); for (int i = 0; i < 4; i++){ vec3 e = .5773 * (2. * vec3(float(((i+3)>>1)&1), float((i>>1)&1), float(i&1)) - 1.); n += e * map(p + .0012 * e).x; } return normalize(n); }
float shade(vec3 ro, vec3 rd){ float s = 1., t = .04; for (int i = 0; i < 22; i++){ float h = map(ro + rd * t).x; s = min(s, 9. * h / t); t += clamp(h, .035, .28); if (s < .01 || t > 5.) break; } return clamp(s, 0., 1.); }
void main(){
  vec2 cell = floor(gl_FragCoord.xy);
  /* Changing scenes: the incoming one replaces the old cell by cell. */
  if (uMix < 1. && fbm(cell / uRes.y * 5.) * .55 + bayer8(cell) * .45 > uMix * 1.02) discard;
  vec2 q = (cell + .5 - uRes * .5) / min(uRes.y, uRes.x * 1.08) * 2.;
  /* On a wide field the object stands to the right, on a tall one it rises, leaving room for the words. */
  q -= vec2(max(uRes.x / uRes.y - 1.25, 0.) * 1.3, max(uRes.y / uRes.x - 1.35, 0.) * .9);
  vec3 ro = vec3(0., .95, 6.2), ta = vec3(0., -.02, 0.);
  vec3 w = normalize(ta - ro), u = normalize(cross(w, vec3(0., 1., 0.))), v = cross(u, w);
  vec3 rd = normalize(q.x * u + q.y * v + 3.05 * w);
  vec3 L = normalize(vec3(-.62, .92, .58));
  float t = 3.6, m = -1.; 
  for (int i = 0; i < 72; i++){ vec2 h = map(ro + rd * t); if (h.x < .0016 * t){ m = h.y; break; } t += h.x * .92; if (t > 10.) break; }
  float l = backdrop(q), floorY = -1.24;
  if (m > 0.){
    vec3 p = ro + rd * t, n = normal(p);
    float k = max(dot(n, L), 0.), s = k > 0. ? shade(p + n * .01, L) : 0.;
    float rim = pow(1. - max(dot(n, -rd), 0.), 3.);
    float spec = pow(max(dot(reflect(rd, n), L), 0.), 26.);
    float bounce = max(-n.y, 0.) * .1 + max(dot(n, normalize(vec3(.9, .15, .3))), 0.) * .16;
    l = m * (k * s * .8 + bounce + .035) + rim * .2 + spec * s * .55;
  } else if (rd.y < 0.){
    float g = (floorY - ro.y) / rd.y; vec3 p = ro + rd * g;
    float fall = exp(-dot(p.xz * vec2(.34, .3), p.xz * vec2(.34, .3)));
    l += fall * (.045 + .3 * shade(p + vec3(0., .01, 0.), L));
  }
  l *= 1.22;
  vec2 at = (cell + .5) / uRes; float wide = uRes.x / uRes.y;
  l *= mix(1., .4 + .6 * smoothstep(.28, .56, at.x), clamp((wide - 1.25) * 2., 0., 1.)) * mix(1., .4 + .6 * smoothstep(.3, .5, at.y), clamp((1. / wide - 1.35) * 2., 0., 1.));
  float front = length(q) * .3 + fbm(q * 2.) * .4;
  l *= smoothstep(front - .05, front + .3, uDevelop * 1.4);
  color = ink(l, cell);
}`;
