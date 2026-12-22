// SITE3 (D561 = A, 22/12/2026) — the home page's scene: the founder's real galaxy drawn by the app's
// own shaders (GALAXIE2) in WebGL 2, above "the layer" (a horizon of light) that his listens cross.
// One canvas behind the page; the scroll moves the camera (one key per section). Nothing is a video.
// Placement rules = the app's (buildSphere, planetLook, starSpots); colours in linear light.
// Weak phones: light sun surface first, then fewer pixels. "Reduce motion": the clock stands still,
// only the visitor's own scroll moves the scene.
// SITE3 lot b: without sections, the same engine draws the galaxy alone in its own box (the founder's
// page, a shared link, an invitation): one fixed view, no layer, no word to fade.

import type { FounderGalaxy } from '@/lib/founderGalaxy';
import { ARCHETYPE_VISUAL_PROFILE, DEFAULT_ARCHETYPE_PROFILE } from '@/lib/galaxy/audioMood';
import { galaxyPlace, type GalaxyPlace } from '@/lib/galaxy/galaxyPlace';
import { PLANET_STAR_DEPTH, planetParallax, planetPerspective, planetTilt, trackHash } from '@/lib/galaxy/planetLook';
import { orbitPoint, ORBIT_PERIOD_MS } from '@/lib/galaxy/planetOrbit';
import { buildSphere } from '@/lib/galaxy/sphereGeometry';
import { sunLook } from '@/lib/galaxy/sunSignature';
import { PLANET_GLSL, PROTOSTAR_GLSL, SKY_GLSL, SUN_GLSL } from './shaders';
import { BLIT_FS, LAYER_FS, POINTS_FS, POINTS_VS, QUAD_VS, RIPPLES } from './glsl';
import { FAMILY_ATMOSPHERE, MOBILE_KEYS, PORTRAIT_KEY, SKY_PRESETS, WIDE_KEYS, WIDE_MIN, cameraAt, clamp, ease, linearOf, mix, normalized, type CameraKey } from './filmLook';

type Uniforms = Record<string, number | readonly number[]>;
interface Program { p: WebGLProgram; u: Record<string, { at: WebGLUniformLocation | null; type: number }> }
interface Tex { t: WebGLTexture; w: number; h: number }

export interface FilmElements {
  canvas: HTMLCanvasElement;
  /** The sections, in order: one camera key each. None = the galaxy alone, in its box. */
  sections: HTMLElement[];
  /** What the layer sits above, on a phone, in the first three sections. */
  anchors: HTMLElement[];
  /** The music apps the listens leave from. */
  tiles: HTMLElement[];
}
export interface Film {
  /** A finger is down: the planets wait. */
  hold(on: boolean): void;
  /** The planet drawn under a point of the canvas (screen px from its corner): its track index and its box, or null. */
  planetUnder(x: number, y: number): { index: number; x: number; y: number; r: number } | null;
  /** Draws one still frame (tests and planches). */
  still(seconds: number): Promise<void>;
  destroy(): void;
}

const LISTEN_EVERY = 0.42; // s between two listens leaving an app
const LISTEN_LIFE = 2.7; // s from the app to the planet
const SLOW_FRAME_MS = 22;
const NEWCOMER_PROGRESS = 0.55;

/** Starts the scene; null when WebGL 2 is not there (the page then shows its still picture). */
export function startFilm(g: FounderGalaxy, el: FilmElements): Film | null {
  const { canvas, sections, anchors, tiles } = el;
  const ctx = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!ctx) return null;
  const gl: WebGL2RenderingContext = ctx;
  const sticks = sections.map((s) => s.firstElementChild as HTMLElement);
  const alone = sections.length === 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── the member's galaxy, in units of half its side ──
  const sphere = buildSphere(2, g.seed, g.tracks);
  const planets = sphere.planets.map((p) => {
    const h = trackHash(p.trackId), tilt = (planetTilt(p.trackId) * Math.PI) / 180;
    return {
      index: p.index, angle: p.angle, family: p.family, bpm: p.bpm, ringed: p.ringed, tilt,
      r: p.pr / sphere.perspMax, tint: normalized(linearOf(p.moodColor)), light: linearOf(p.moodColor),
      period: 80 + (h % 90), spin0: (h % 628) / 100, ringN: normalized([Math.sin(tilt) * 0.3, 0.86, 0.48]),
    };
  });
  const look = sunLook((g.archetype && ARCHETYPE_VISUAL_PROFILE[g.archetype]) || DEFAULT_ARCHETYPE_PROFILE, g.sun);
  const sunLin = linearOf(look.primary), sunMax = Math.max(...sunLin) || 1;
  const sunLight = sunLin.map((c) => 2.6 * (0.78 + 0.22 * (c / sunMax)));
  const activity = clamp(g.sun.activity / 1.5);
  const place: GalaxyPlace = galaxyPlace(g.sun) ?? 'arm';

  // ── programs ──
  function compile(vs: string, fs: string): Program | null {
    const p = gl.createProgram();
    if (!p) return null;
    for (const [kind, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(kind);
      if (!s) return null;
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.bindAttribLocation(p, 1, 'c');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    const u: Program['u'] = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const f = gl.getActiveUniform(p, i);
      if (f) u[f.name.replace('[0]', '')] = { at: gl.getUniformLocation(p, f.name), type: f.type };
    }
    return { p, u };
  }
  const all = {
    sun: compile(QUAD_VS, SUN_GLSL), planet: compile(QUAD_VS, PLANET_GLSL), sky: compile(QUAD_VS, SKY_GLSL),
    proto: compile(QUAD_VS, PROTOSTAR_GLSL), layer: compile(QUAD_VS, LAYER_FS), points: compile(POINTS_VS, POINTS_FS), blit: compile(QUAD_VS, BLIT_FS),
  };
  if (Object.values(all).some((p) => p === null)) return null;
  const P = all as { [K in keyof typeof all]: Program };

  function set(pg: Program, vals: Uniforms) {
    gl.useProgram(pg.p);
    for (const k in vals) {
      const f = pg.u[k], v = vals[k];
      if (!f) continue;
      if (typeof v === 'number') { if (f.type === gl.FLOAT) gl.uniform1f(f.at, v); else gl.uniform1i(f.at, v); }
      else if (f.type === gl.FLOAT_VEC2) gl.uniform2fv(f.at, v as number[]);
      else if (f.type === gl.FLOAT_VEC3) gl.uniform3fv(f.at, v as number[]);
      else gl.uniform4fv(f.at, v as number[]);
    }
  }
  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const ptArray = gl.createVertexArray(), ptBuffer = gl.createBuffer();
  gl.bindVertexArray(ptArray); gl.bindBuffer(gl.ARRAY_BUFFER, ptBuffer);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);

  // ── images, each asked for only when it is about to be seen ──
  const tex: Record<string, Tex | undefined> = {};
  const asked = new Map<string, Promise<void>>();
  let dead = false;
  function upload(name: string, img: TexImageSource & { width: number; height: number }, repeat: boolean) {
    const t = gl.createTexture();
    if (!t) return;
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    tex[name] = { t, w: img.width, h: img.height };
  }
  const dark = document.createElement('canvas');
  dark.width = dark.height = 1; dark.getContext('2d')?.fillRect(0, 0, 1, 1);
  upload('black', dark, false);
  /** The picture `file` of public/galaxy2 if it is there; otherwise asks for it and returns undefined. */
  function need(file: string): Tex | undefined {
    if (!tex[file] && !asked.has(file)) {
      asked.set(file, new Promise((done) => {
        const img = new Image();
        img.onload = () => { if (!dead) upload(file, img, file.startsWith('planet-')); done(); };
        img.onerror = () => done();
        img.src = `/galaxy2/${file}`;
      }));
    }
    return tex[file];
  }
  function bind(pg: Program, slot: number, name: string, t: Tex) {
    gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(gl.TEXTURE_2D, t.t);
    set(pg, { [name]: slot, [`${name}Px`]: [t.w, t.h] });
  }

  // ── size, and the skies computed once each ──
  let W = 0, H = 0, dp = 1, cap = 2, quality = 1, cssH = 1;
  const skies: Record<'own' | 'yours', { t: WebGLTexture; full: boolean } | null> = { own: null, yours: null };
  const frame = gl.createFramebuffer();
  function dropSkies() {
    for (const k of ['own', 'yours'] as const) { const s = skies[k]; if (s) gl.deleteTexture(s.t); skies[k] = null; }
  }
  function makeSky(k: 'own' | 'yours') {
    const at: GalaxyPlace = k === 'own' ? place : 'nebula';
    const plate = at === 'void' ? tex.black : need(`plate2-${at}.jpg`), map = at === 'void' ? tex.black : need(`plate2-${at}-map.jpg`);
    const full = !!plate && !!map;
    const old = skies[k];
    if (old && (old.full || !full)) return;
    if (old) gl.deleteTexture(old.t);
    const t = gl.createTexture();
    if (!t || !tex.black) return;
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); gl.bindVertexArray(quad);
    const pl = full && plate ? plate : tex.black, mp = full && map ? map : tex.black;
    const cover = (i: Tex) => (W / H > i.w / i.h ? [i.w, (i.w * H) / W] : [(i.h * W) / H, i.h]); // never stretched
    const real = full && at !== 'void';
    set(P.sky, {
      view: [W, H], viewH: H, box: [0, 0, W, H], size: [W, H], seed: k === 'own' ? (g.seed % 97) * 1.37 : 12.3, exposure: 1, sunPos: [0, 0], sunR: 0,
      plateSize: cover(pl), mapSize: cover(mp), ...SKY_PRESETS[at], plateGain: real ? 1 : 0, useMap: real ? 1 : 0,
    });
    bind(P.sky, 0, 'plate', pl); bind(P.sky, 1, 'skyMap', mp);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.enable(gl.BLEND);
    skies[k] = { t, full };
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    dp = Math.min(window.devicePixelRatio || 1, cap); cssH = r.height || 1;
    const w = Math.round(r.width * dp), h = Math.round(r.height * dp);
    if (w === 0 || h === 0 || (w === W && h === H)) return;
    W = canvas.width = w; H = canvas.height = h; dropSkies();
  }

  // ── the camera ──
  const isWide = () => window.innerWidth >= WIDE_MIN;
  const shortSide = () => (alone ? Math.min(W, H) : Math.min(W, H * (isWide() ? 1 : 0.62)));
  function camera(): CameraKey {
    if (alone) return PORTRAIT_KEY;
    const wide = isWide(), short = shortSide();
    const keys = (wide ? WIDE_KEYS : MOBILE_KEYS).map((k) => ({ ...k }));
    if (!wide) {
      // on a phone the layer sits just above the words it explains, whatever the height of the screen
      [34, 54, 90].forEach((gap, i) => {
        const y = anchors[i].getBoundingClientRect().top - sticks[i].getBoundingClientRect().top - gap;
        keys[i].arc = y / cssH;
        keys[i].y = (y * [0.57, 0.54, 0.54][i] + 14) / cssH;
        keys[i].s = Math.min(keys[i].s, (keys[i].arc * 0.5 * H) / short);
      });
    }
    return cameraAt(keys, sections.map((s) => s.getBoundingClientRect().top));
  }
  /** The words fade as they leave, so they never cross the scene. */
  function fadeWords() {
    for (const s of sticks) {
      const y = s.getBoundingClientRect().top;
      s.style.opacity = String(y < 0 ? clamp(1 + y / (cssH * 0.22)) : clamp(1.35 - y / (cssH * 0.55)));
    }
  }

  // ── drawing ──
  function box(pg: Program, v: Uniforms, x: number, y: number, w: number, h: number) {
    set(pg, { view: [W, H], viewH: H, box: [x, y, w, h], ...v });
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  const pts: number[] = [];
  function dot(x: number, y: number, sigma: number, c: readonly number[], k: number, reach: number) {
    pts.push(x, y, clamp(sigma * reach, 4, 200), sigma, c[0] * k, c[1] * k, c[2] * k, 0);
  }
  function flush() {
    if (pts.length === 0) return;
    gl.bindVertexArray(ptArray); gl.bindBuffer(gl.ARRAY_BUFFER, ptBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STREAM_DRAW);
    set(P.points, { view: [W, H] }); gl.drawArrays(gl.POINTS, 0, pts.length / 8);
    pts.length = 0;
  }
  let hits: { index: number; x: number; y: number; r: number }[] = [];
  let tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;

  function draw(t: number) {
    if (W === 0) return;
    fadeWords();
    const cam = camera(), short = shortSide();
    const own = 1 - ease(cam.alt * 2), spark = ease(cam.alt * 2 - 1);
    const half = cam.s * short * mix(0.02, 1, own), orbitR = half * sphere.orbitR, turn = (2 * Math.PI * t * 1000) / ORBIT_PERIOD_MS;
    let cx = cam.x * W, cy = cam.y * H;
    if (cam.focus > 0 && planets.length > 0) {
      const p = orbitPoint(planets[0].angle + turn, 0, 0, orbitR);
      cx -= p.x * cam.focus; cy -= p.y * cam.focus;
    }
    makeSky('own');
    gl.viewport(0, 0, W, H); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0.004, 0.004, 0.009, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    const travel = alone ? 0.4 : clamp(-sections[0].getBoundingClientRect().top / Math.max(1, sections.length * cssH * 1.28));
    const blit = (k: 'own' | 'yours', gain: number) => {
      const s = skies[k];
      if (!s) return;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.t);
      box(P.blit, { tex: 0, gain, shift: [tiltX * 0.006, (travel - 0.5) * 0.03 + tiltY * 0.006] }, 0, 0, W, H);
    };
    blit('own', 1);
    if (travel > 0.45) makeSky('yours'); // asked for a little before it is seen
    if (cam.alt > 0.01) { gl.viewport(0, 0, W, H); blit('yours', ease(cam.alt * 1.4)); }

    // the artists' stars: one per artist, where the app puts them
    if (own > 0.02) {
      for (const [sx, sy, light, tone] of g.stars) {
        const x = cx + sx * half - tiltX * 6 * dp, y = cy + sy * half - tiltY * 6 * dp;
        if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
        dot(x, y, (0.55 + 0.3 * light) * (dp / 2) * mix(1, 1.6, cam.focus), STAR_TONES[tone] ?? STAR_TONES[1], Math.min(1, 0.62 + 0.07 * light) * own * mix(1, 0.55, cam.focus), 14);
      }
      flush();
    }

    const items = planets.map((c) => {
      const p = orbitPoint(c.angle + turn, cx, cy, orbitR), drift = planetParallax(p.z, orbitR) * dp * 0.6;
      return { c, x: p.x - tiltX * drift, y: p.y - tiltY * drift, z: p.z, r: c.r * half * planetPerspective(p.z, orbitR) };
    }).sort((a, b) => a.z - b.z);
    hits = [];
    const planet = ({ c, x, y, z, r }: (typeof items)[number]) => {
      if (r < 0.6) return;
      const e = r * (c.ringed ? 2.4 : 1.35);
      if (x + e < 0 || x - e > W || y + e < 0 || y - e > H) return;
      const small = `planet-${c.family}-albedo-256.jpg`, smallAux = `planet-${c.family}-aux-256.jpg`;
      const fine = r >= 45 ? need(`planet-${c.family}-albedo-1024.jpg`) : undefined, fineAux = r >= 45 ? need(`planet-${c.family}-aux-1024.jpg`) : undefined;
      const albedo = fine && fineAux ? fine : need(small), aux = fine && fineAux ? fineAux : need(smallAux), ring = need('ring.png');
      if (!albedo || !aux || !ring) return;
      const at = FAMILY_ATMOSPHERE[c.family] ?? FAMILY_ATMOSPHERE[0];
      bind(P.planet, 0, 'albedoTex', albedo); bind(P.planet, 1, 'auxTex', aux); bind(P.planet, 2, 'ringTex', ring);
      box(P.planet, {
        texSize: [albedo.w, albedo.h], ringW: c.ringed ? ring.w : 0, center: [x, y], radius: r,
        lightDir: normalized([cx - x, y - cy, PLANET_STAR_DEPTH * orbitR - z]), sunColor: sunLight, ambient: [0.006, 0.007, 0.01],
        spin: c.spin0 + (2 * Math.PI * t) / c.period - tiltX * 0.35, cloudSpin: (2 * Math.PI * t) / (c.period * 0.7),
        tiltRoll: c.tilt, tiltPitch: 0.35 + tiltY * 0.25, family: c.family, tint: c.tint, tintAmount: 0.22,
        atmoColor: at.color, atmo: at.strength * mix(1, 0.45, cam.focus), atmoHeight: at.height,
        breath: 1 + 0.18 * Math.sin((2 * Math.PI * t * c.bpm) / 240 + c.index), exposure: 0.9 * own,
        ringN: normalized([c.ringN[0] - tiltX * 0.2, c.ringN[1], c.ringN[2] + tiltY * 0.2]), ringIn: 1.32, ringOut: 2.3,
      }, x - e, y - e, 2 * e, 2 * e);
      hits.push({ index: c.index, x: x / dp, y: y / dp, r: Math.max(26, (r * 1.3) / dp) });
    };
    if (own > 0.02) {
      for (const it of items) if (it.z < 0) planet(it);
      const sunR = half * sphere.nucleusR * 1.15 * mix(1, 0.5, cam.focus), reach = sunR * 7;
      const x0 = Math.max(0, cx - reach), y0 = Math.max(0, cy - reach), x1 = Math.min(W, cx + reach), y1 = Math.min(H, cy + reach);
      if (x1 > x0 && y1 > y0) {
        box(P.sun, {
          center: [cx, cy], radius: sunR, sunCol: sunLin, power: 0.55 + 0.6 * activity, variety: g.sun.variety, time: t,
          pulse: g.sun.live ? 0.5 + 0.5 * Math.sin(t * Math.PI) : 0, glowScale: 0.75 + 0.3 * activity, exposure: own, seed: (g.seed % 50) * 0.7,
          flares: 0, flareA: [0, 0, 0], spot: 0, spotPos: [0.42, 0.24], corona: 0, quality,
        }, x0, y0, x1 - x0, y1 - y0);
      }
      for (const it of items) if (it.z >= 0) planet(it);
    }
    // the visitor's own beginning: under 30 real listens, a protostar (D499)
    if (spark > 0.01) {
      const r = short * 0.3 * spark, e = r * 1.35, x = cam.x * W, y = cam.y * H;
      box(P.proto, { center: [x, y], radius: r, tilt: 0.244, progress: NEWCOMER_PROGRESS, time: t, exposure: 0.95 * spark, seed: 11, quality }, x - e, y - e, 2 * e, 2 * e);
    }
    const arc = cam.arc * H;
    if (arc < H * 1.1) listens(t, arc, items, cx, cy, half);
  }

  /** The layer, and the listens that leave the music apps, cross it, and reach a planet or a star. */
  function listens(t: number, arc: number, items: { c: (typeof planets)[number]; x: number; y: number }[], cx: number, cy: number, half: number) {
    const R = Math.max(W * 1.7, H * 1.25), arcAt = (x: number) => arc + R - Math.sqrt(Math.max(0, R * R - (x - W / 2) ** 2));
    const ripples: number[] = [], trails: { at: (v: number) => [number, number, number]; u: number; col: readonly number[] }[] = [];
    const spots = tiles.map((e) => e.getBoundingClientRect());
    for (let k = Math.floor(t / LISTEN_EVERY); k >= 0 && k > t / LISTEN_EVERY - LISTEN_LIFE / LISTEN_EVERY - 1; k--) {
      const u = (t - k * LISTEN_EVERY) / LISTEN_LIFE, b = spots[(k * 5 + (k % 3)) % spots.length];
      if (u > 1 || !b || b.width === 0) continue;
      const h = trackHash(`listen${k}`), x0 = (b.left + b.width / 2) * dp;
      const y0 = b.top * dp > arc + 20 * dp && b.top < cssH ? (b.top + 4) * dp : arc + 0.2 * H;
      const goal = items.length > 0 && (h % 10 < 6 || g.stars.length === 0) ? items[h % items.length] : null, star = goal ? null : g.stars[h % Math.max(1, g.stars.length)];
      const x1 = goal ? goal.x : cx + (star ? star[0] : 0) * half, y1 = goal ? goal.y : cy + (star ? star[1] : 0) * half;
      const xm = x0 + ((h % 41) - 20) * dp, ym = arcAt(xm), bx = mix(xm, x1, 0.15), by = mix(ym, y1, 0.62);
      const at = (v: number): [number, number, number] => {
        if (v < 0.32) { const q = ease(v / 0.32); return [mix(x0, xm, q), mix(y0, ym, q), 0]; }
        const q = 1 - (1 - (v - 0.32) / 0.68) ** 2, a = (1 - q) ** 2, m = 2 * q * (1 - q), z = q * q;
        return [a * xm + m * bx + z * x1, a * ym + m * by + z * y1, q];
      };
      if (u >= 0.32 && ripples.length < RIPPLES * 2) ripples.push(xm, (u - 0.32) * LISTEN_LIFE);
      trails.push({ at, u, col: goal ? goal.c.light.map((c) => 0.35 + 0.65 * c) : [1, 0.95, 0.9] });
    }
    while (ripples.length < RIPPLES * 2) ripples.push(-9999, -1);
    gl.useProgram(P.layer.p);
    const f = P.layer.u.rip;
    if (f) gl.uniform2fv(f.at, new Float32Array(ripples));
    box(P.layer, { arcY: arc, dp, power: clamp((1.08 * H - arc) / (0.08 * H)), tintC: LAYER_TINT }, 0, 0, W, H);
    for (const { at, u, col } of trails) {
      for (let i = 0; i < 16; i++) {
        const v = u - i * 0.0085;
        if (v < 0) break;
        const [x, y, q] = at(v), fade = (1 - i / 16) ** 2 * (1 - q ** 6);
        dot(x, y, (i ? 1 : 1.7) * dp, q > 0 ? col : [0.78, 0.72, 1], (i ? 0.5 : 1) * fade, 12);
      }
    }
    flush();
  }

  // ── the loop ──
  let raf = 0, last: number | null = null, clock = 12, frames = 0, spent = 0, manual = false;
  const end = sections[sections.length - 1];
  let held = false;
  const offScreen = () => {
    if (!alone) return end.getBoundingClientRect().bottom < 0;
    const r = canvas.getBoundingClientRect();
    return r.bottom < 0 || r.top > window.innerHeight;
  };
  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    if (manual || offScreen()) { last = null; return; }
    const dt = last === null ? 16 : now - last;
    last = now;
    if (!reduced && !held) clock += Math.min(dt, 100) / 1000;
    tiltX += (aimX - tiltX) * 0.06; tiltY += (aimY - tiltY) * 0.06;
    draw(clock);
    if (dt < 250) { frames++; spent += dt; }
    if (frames === 90) {
      if (spent / frames > SLOW_FRAME_MS) { if (quality) quality = 0; else if (cap > 1) { cap = Math.max(1, cap - 0.5); resize(); } }
      frames = 0; spent = 0;
    }
  }
  const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse' && !reduced) { aimX = (e.clientX / window.innerWidth) * 2 - 1; aimY = (e.clientY / window.innerHeight) * 2 - 1; } };
  const onTilt = (e: DeviceOrientationEvent) => { if (e.gamma !== null && e.beta !== null && !reduced) { aimX = clamp(e.gamma / 25, -1, 1); aimY = clamp((e.beta - 45) / 25, -1, 1); } };
  const watcher = new ResizeObserver(resize);
  watcher.observe(canvas);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('deviceorientation', onTilt);
  resize();
  raf = requestAnimationFrame(loop);

  return {
    hold(on) { held = on; },
    planetUnder(x, y) {
      for (let i = hits.length - 1; i >= 0; i--) if (Math.hypot(hits[i].x - x, hits[i].y - y) < hits[i].r) return hits[i];
      return null;
    },
    async still(seconds) {
      manual = true; resize();
      for (let i = 0; i < 4; i++) { draw(seconds); await Promise.all(asked.values()); } // what a frame asks for, the next one shows
      draw(seconds);
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf); watcher.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onTilt);
      for (const s of sticks) s.style.opacity = '';
      // The context is NOT lost on purpose: React's strict mode starts the scene twice on one canvas.
      dropSkies();
      for (const t of Object.values(tex)) if (t) gl.deleteTexture(t.t);
      for (const pg of Object.values(P)) gl.deleteProgram(pg.p);
    },
  };
}

const LAYER_TINT = [0.95, 0.32, 0.42];
/** Photographic tones of the artists' stars: warm, white, cool (galaxy2Look.ts of the app). */
const STAR_TONES: readonly (readonly number[])[] = [[1, 0.86, 0.7], [1, 0.97, 0.93], [0.75, 0.84, 1]];
