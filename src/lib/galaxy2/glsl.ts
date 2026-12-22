// SITE3 — the few shaders the site adds to the app's: the layer, the points of light, the sky's copy.
// No pow() of a base that can be negative (undefined on phones' GPUs, CANON-PRODUIT §9).

/** Crossings of the layer lit at the same time. */
export const RIPPLES = 10;

export const QUAD_VS = `#version 300 es
in vec2 p; uniform vec2 view; uniform vec4 box;
void main() { vec2 q = (box.xy + p * box.zw) / view; gl_Position = vec4(q.x * 2.0 - 1.0, 1.0 - q.y * 2.0, 0.0, 1.0); }`;

export const LAYER_FS = `#version 300 es
precision highp float;
uniform float viewH; uniform vec2 view; uniform float arcY, dp, power; uniform vec3 tintC; uniform vec2 rip[${RIPPLES}];
out vec4 frag;
void main() {
  vec2 xy = vec2(gl_FragCoord.x, viewH - gl_FragCoord.y);
  float R = max(view.x * 1.7, view.y * 1.25);
  float dx = xy.x - view.x * 0.5;
  float d = (length(vec2(dx, xy.y - (arcY + R))) - R) / dp;   // dp above the layer
  float sx = dx / (view.x * 0.42);
  float side = exp(-sx * sx);
  float hit = 0.0;
  for (int i = 0; i < ${RIPPLES}; i++) {
    float u = (xy.x - rip[i].x) / ((18.0 + 90.0 * max(rip[i].y, 0.0)) * dp);
    hit += exp(-u * u) * exp(-rip[i].y * 3.2) * step(0.0, rip[i].y);
  }
  float lum = (0.42 + 0.58 * side) * power;
  vec3 violet = vec3(0.49, 0.36, 1.0), blue = vec3(0.36, 0.62, 1.0);
  if (d >= 0.0) {
    vec3 c = mix(violet, blue, 0.25) * exp(-d / 9.0) * 0.62 * lum + mix(violet, tintC, 0.55) * exp(-d / 46.0) * 0.20 * lum;
    c += vec3(1.0, 0.97, 1.0) * exp(-d * d / 1.6) * (0.75 * lum + hit) + mix(violet, vec3(1.0), 0.4) * hit * exp(-d / 26.0) * 0.8;
    frag = vec4(1.0 - exp(-c * 1.5), clamp(exp(-d / 9.0) * 0.55 * power, 0.0, 1.0));
  } else {
    float below = exp(d / 60.0) * 0.16 * lum + hit * exp(d / 34.0) * 0.30 + exp(d / 3.0) * 0.25 * lum;
    frag = vec4(vec3(0.026, 0.021, 0.050) + mix(violet, tintC, 0.2) * below, 1.0) * power;
  }
}`;

export const POINTS_VS = `#version 300 es
in vec4 p; in vec4 c; uniform vec2 view; out vec4 col; out float reach;
void main() { gl_Position = vec4(p.x / view.x * 2.0 - 1.0, 1.0 - p.y / view.y * 2.0, 0.0, 1.0); gl_PointSize = p.z; reach = p.z * 0.5; col = vec4(c.rgb, p.w); }`;

export const POINTS_FS = `#version 300 es
precision highp float;
in vec4 col; in float reach; out vec4 frag;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0 * reach, s = col.a;
  float core = exp(-0.5 * d * d / (s * s));
  float wing = 0.055 * pow(1.0 + d * d / (s * s * 9.0), -1.5) * (1.0 - smoothstep(reach * 0.3, reach, d));
  vec3 v = col.rgb * (core + wing);
  frag = vec4(v, max(v.r, max(v.g, v.b)) * 0.5);
}`;

export const BLIT_FS = `#version 300 es
precision highp float;
uniform vec2 view; uniform sampler2D tex; uniform vec2 shift; uniform float gain; out vec4 frag;
void main() { vec2 u = gl_FragCoord.xy / view; frag = vec4(texture(tex, 0.5 + (u - 0.5) * 0.94 + shift).rgb * gain, gain); }`;
