// SITE3 — pure helpers of the home page's scene (tested by src/__tests__/site3-film.test.ts):
// colours in linear light, the app's sky presets and atmospheres (galaxy2Look.ts of the app), the
// camera keys, and where the app puts each artist's star.

import type { GalaxyPlace } from '@/lib/galaxy/galaxyPlace';

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };

export function normalized(v: readonly number[]): number[] {
  const l = Math.hypot(...v) || 1;
  return v.map((x) => x / l);
}
/** #RRGGBB (sRGB) → linear RGB; anything else = neutral grey. */
export function linearOf(hex: string): number[] {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [0.5, 0.5, 0.5];
  return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
}

/** 0 gas, 1 ice, 2 desert, 3 ocean, 4 lava, 5 icy, 6 moon, 7 haze. */
export const FAMILY_ATMOSPHERE: readonly { color: readonly number[]; strength: number; height: number }[] = [
  { color: [0.55, 0.62, 0.85], strength: 0.8, height: 0.035 },
  { color: [0.35, 0.6, 1.0], strength: 1.0, height: 0.04 },
  { color: [0.95, 0.65, 0.45], strength: 0.35, height: 0.025 },
  { color: [0.3, 0.55, 1.0], strength: 1.0, height: 0.03 },
  { color: [1, 1, 1], strength: 0, height: 0.02 },
  { color: [1, 1, 1], strength: 0, height: 0.02 },
  { color: [1, 1, 1], strength: 0, height: 0.02 },
  { color: [0.95, 0.62, 0.3], strength: 1.1, height: 0.05 },
];
export const SKY_PRESETS: Record<GalaxyPlace, { starDensity: number; galaxyDensity: number; cirrus: number; cirrusCol: readonly number[]; warmth: number; cloudStars: number }> = {
  void: { starDensity: 0.55, galaxyDensity: 1.0, cirrus: 0.7, cirrusCol: [0.5, 0.42, 0.36], warmth: 0.05, cloudStars: 0 },
  nebula: { starDensity: 1.1, galaxyDensity: 0.0, cirrus: 0.15, cirrusCol: [0.4, 0.35, 0.4], warmth: 0.1, cloudStars: 0 },
  core: { starDensity: 1.5, galaxyDensity: 0.0, cirrus: 0.1, cirrusCol: [0.6, 0.45, 0.3], warmth: 0.75, cloudStars: 0.75 },
  arm: { starDensity: 1.5, galaxyDensity: 0.1, cirrus: 0.2, cirrusCol: [0.45, 0.4, 0.38], warmth: 0.3, cloudStars: 0.85 },
};

/** One view of the scene: centre of the galaxy (share of the screen), half its side (share of the
 *  short side), height of the layer (> 1.1 = below the screen), how much the camera holds the ringed
 *  planet, how much the sky is the visitor's own. */
export interface CameraKey { x: number; y: number; s: number; arc: number; focus: number; alt: number }
export const WIDE_MIN = 861;
export const WIDE_KEYS: readonly CameraKey[] = [
  { x: 0.67, y: 0.4, s: 0.37, arc: 0.82, focus: 0, alt: 0 },
  { x: 0.7, y: 0.15, s: 0.26, arc: 0.34, focus: 0, alt: 0 },
  { x: 0.68, y: 0.42, s: 0.38, arc: 0.86, focus: 0, alt: 0 },
  { x: 0.71, y: 0.5, s: 1.95, arc: 1.4, focus: 1, alt: 0 },
  { x: 0.68, y: 0.5, s: 0.43, arc: 1.4, focus: 0, alt: 0 },
  { x: 0.7, y: 0.46, s: 0.43, arc: 1.4, focus: 0, alt: 1 },
];
export const MOBILE_KEYS: readonly CameraKey[] = [
  { x: 0.5, y: 0.3, s: 0.45, arc: 0.52, focus: 0, alt: 0 },
  { x: 0.5, y: 0.22, s: 0.38, arc: 0.42, focus: 0, alt: 0 },
  { x: 0.5, y: 0.27, s: 0.42, arc: 0.5, focus: 0, alt: 0 },
  { x: 0.5, y: 0.33, s: 1.75, arc: 1.4, focus: 1, alt: 0 },
  { x: 0.5, y: 0.29, s: 0.47, arc: 1.4, focus: 0, alt: 0 },
  { x: 0.5, y: 0.25, s: 0.47, arc: 1.4, focus: 0, alt: 1 },
];
/** The galaxy alone in its box (SITE3 lot b): whole, a little above the middle. */
export const PORTRAIT_KEY: CameraKey = { x: 0.5, y: 0.49, s: 0.5, arc: 1.4, focus: 0, alt: 0 };
/** The view for the sections' tops on the screen (px): at rest on a key, eased between two. */
export function cameraAt(keys: readonly CameraKey[], tops: readonly number[]): CameraKey {
  let i = 0;
  while (i < tops.length - 1 && tops[i + 1] <= 1) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const f = i < tops.length - 1 ? ease((-tops[i] / Math.max(1, tops[i + 1] - tops[i]) - 0.12) / 0.76) : 0;
  return { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), s: a.s * (b.s / a.s) ** f, arc: mix(a.arc, b.arc, f), focus: mix(a.focus, b.focus, f), alt: mix(a.alt, b.alt, f) };
}

// ── the artists' stars (galaxyMemory.ts of the app, D521-D522) ──
/** [x, y] in units of half the galaxy's side from its centre, light (log2 of the plays), tone 0-2. */
export type StarSpot = readonly [number, number, number, number];
export const MAX_STARS = 600;
const STAR_KEY = /^[0-9a-f]{10}$/;
const round = (x: number) => Math.round(x * 10000) / 10000;

/**
 * get_galaxy_memory's stars → where the app draws them. Computed on the server: the artists' codes
 * never reach the browser. Anything unexpected = no star (never a wrong sky).
 */
export function starSpots(raw: unknown): StarSpot[] {
  const r = raw as { v?: unknown; stars?: unknown } | null;
  if (!r || typeof r !== 'object' || r.v !== 1 || !Array.isArray(r.stars)) return [];
  const out: StarSpot[] = [];
  for (const [i, s] of (r.stars as unknown[]).slice(0, MAX_STARS).entries()) {
    if (!Array.isArray(s) || typeof s[0] !== 'string' || !STAR_KEY.test(s[0]) || typeof s[1] !== 'number' || !(s[1] >= 1)) return [];
    const h = Math.abs((s[0] as string).split('').reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 0));
    const j1 = (h % 1009) / 1009, j2 = (Math.floor(h / 1009) % 997) / 997, j3 = (Math.floor(h / 1006033) % 991) / 991;
    const t = Math.floor(i / 2), rf = Math.min(0.8 + 0.18 * (1 - Math.exp(-t / 120)) + (j1 - 0.5) * 0.04, 0.99);
    const ang = (i % 2) * Math.PI + t * 0.055 + (j2 - 0.5) * 0.32 - Math.PI / 2;
    out.push([round(rf * Math.cos(ang)), round(rf * 0.75 * Math.sin(ang) + (j3 - 0.5) * 0.04), round(Math.log2(1 + s[1])), j3 < 0.33 ? 0 : j3 < 0.66 ? 1 : 2]);
  }
  return out;
}
