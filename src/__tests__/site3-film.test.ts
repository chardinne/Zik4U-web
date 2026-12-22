/// <reference types="node" />
import { createHash } from 'crypto';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { FILM_TEXTS as T, loopLine } from '@/lib/filmTexts';
import { buildSharedSky } from '@/lib/sharedSun';
import * as SHADERS from '@/lib/galaxy2/shaders';
import { LAYER_FS } from '@/lib/galaxy2/glsl';
import { MOBILE_KEYS, WIDE_KEYS, cameraAt, linearOf, starSpots } from '@/lib/galaxy2/filmLook';
import { translate, NAMES } from '../../scripts/galaxy2/translate';

// SITE3 (D561 = A, D562 = B, 22/12/2026) — the home page is one live scene drawn by the app's own
// shaders, from the music apps to the founder's real galaxy. Guards: shaders and maps copied byte for
// byte from the app (develop d6930e20), validated words, no artist code sent to the browser, no
// promise the capture does not keep.

const root = join(__dirname, '..', '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const sha = (p: string) => createHash('sha256').update(readFileSync(join(root, p))).digest('hex');

const FILES: Record<string, string> = JSON.parse(read('scripts/galaxy2/app-files.json'));

describe('SITE3 — the app\'s galaxy, byte for byte', () => {
  it('keeps the shaders and the maps of the app', () => {
    for (const [f, h] of Object.entries(FILES)) expect([f, sha(f)]).toEqual([f, h]);
    expect(readdirSync(join(root, 'public/galaxy2')).map((f) => `public/galaxy2/${f}`).sort()).toEqual(Object.keys(FILES).filter((f) => f.startsWith('public/')).sort());
    expect(readdirSync(join(root, 'scripts/galaxy2/sksl')).sort()).toEqual(NAMES.map((n: string) => `${n}.sksl`).sort());
  });
  it('ships exactly their translation (scripts/galaxy2/generate.js)', () => {
    for (const n of NAMES as string[]) {
      const out = (SHADERS as Record<string, string>)[`${n.toUpperCase()}_GLSL`];
      expect(out).toBe(translate(read(`scripts/galaxy2/sksl/${n}.sksl`)));
      expect(out).not.toMatch(/float2|float3|float4|half|uniform shader|\.eval\(/);
    }
  });
  it('never raises a base that can be negative in the site\'s own shader', () => {
    expect(LAYER_FS).not.toContain('pow(');
  });
});

describe('SITE3 — words', () => {
  it('keeps the validated texts word for word', () => {
    expect([T.layer.title, T.play.title, T.notice.title, T.planet.title, T.founder.title, T.yours.title]).toEqual([
      'Every app you play. One real you.', 'You press play. Where you always do.', 'Zik4U notices. You do nothing.',
      'Loop it all week. It becomes a planet.', 'This is Bertrand. For real.', 'Yours starts as a spark.',
    ]);
    expect(T.layer.body).toBe('Zik4U is the layer above your music apps. It catches what you really play and draws it, live.');
    expect(`${T.notice.lead} ${T.notice.body}`).toBe('No streaming account to connect. No password. No playlist to build. Your phone already announces every song. Zik4U keeps the title. Never the sound, never your other notifications.');
    expect(T.yours.phones).toBe('Coming to every phone. Android opens first.');
    expect(loopLine('Chiens de la casse', 16)).toBe('Chiens de la casse, 16 plays this week.');
    expect(loopLine('X', 1)).toBe('X, 1 play this week.');
  });
  it('names no service, claims nothing about other apps, promises no iPhone today', () => {
    const all = JSON.stringify(T);
    expect(all).not.toMatch(/Spotify|Apple|YouTube|Deezer|SoundCloud|Tidal|Airbuds/i);
    expect(all).not.toMatch(/nobody else|no other app|the only|the first app|—/i);
    expect(all).not.toMatch(/iPhone|iOS|whatever (the|your) phone/i);
  });
});

describe('SITE3 — the artists\' stars', () => {
  const raw = { v: 1, stars: [['b3948d6231', 18], ['0123456789', 1], ['abcdef0123', 234]], traces: [] };
  it('places them in the disc, without their codes', () => {
    const s = starSpots(raw);
    expect(s).toHaveLength(3);
    for (const [x, y, light, tone] of s) {
      expect(Math.hypot(x, y / 0.75)).toBeLessThanOrEqual(1.03);
      expect(light).toBeGreaterThanOrEqual(1);
      expect([0, 1, 2]).toContain(tone);
    }
    expect(JSON.stringify(s)).not.toMatch(/b3948d6231|0123456789|abcdef/);
  });
  it('draws no star rather than a wrong one', () => {
    for (const bad of [null, {}, { v: 2, stars: [] }, { v: 1, stars: [['Queen', 3]] }, { v: 1, stars: [['0123456789', 0]] }]) expect(starSpots(bad)).toEqual([]);
  });
  it('counts the artists with the app\'s counter, not the archetype\'s month', () => {
    const src = read('src/lib/founderGalaxy.ts');
    expect(src).toContain("from('profiles').select('unique_artists_count')");
    expect(src).not.toContain("select('archetype, unique_artists')");
    expect(src).toContain("sc.rpc('get_galaxy_memory', { p_user_id: u.id })");
  });
});

describe('SITE3 — the camera', () => {
  it('has one view per scene, rests on each and moves between two', () => {
    const page = read('src/components/home/HomeFilm.tsx');
    expect((page.match(/<section data-scene/g) ?? []).length).toBe(6);
    expect([WIDE_KEYS.length, MOBILE_KEYS.length]).toEqual([6, 6]);
    const at = (y: number) => cameraAt(MOBILE_KEYS, [0, 1, 2, 3, 4, 5].map((i) => i * 1000 - y));
    for (let i = 0; i < 6; i++) expect(at(i * 1000)).toEqual(MOBILE_KEYS[i]);
    expect(at(2500).focus).toBeCloseTo(0.5);
    expect(at(9000)).toEqual(MOBILE_KEYS[5]);
  });
  it('reads colours in linear light', () => {
    expect(linearOf('#FFFFFF')).toEqual([1, 1, 1]);
    expect(linearOf('red')).toEqual([0.5, 0.5, 0.5]);
  });
});

describe('SITE3 — the page', () => {
  const film = read('src/lib/galaxy2/film.ts'), page = read('src/components/home/HomeFilm.tsx');
  it('stands still for "reduce motion", leaves the screen in peace, lightens on a weak phone', () => {
    expect(film).toContain("matchMedia('(prefers-reduced-motion: reduce)')");
    expect(film).toContain('if (!reduced && !held) clock +=');
    expect(film).toContain('getBoundingClientRect().bottom < 0');
    expect(film).toContain('SLOW_FRAME_MS');
  });
  it('keeps its words without WebGL 2 or without data', () => {
    expect(film).toContain('if (!ctx) return null;');
    expect(page).toContain('data-testid="film-still"');
    expect(readFileSync(join(root, 'public/film-still.jpg')).length).toBeGreaterThan(20000);
  });
  it('keeps the three ways in, the slogan and Kant on the home page', () => {
    const home = read('src/app/page.tsx');
    expect((home.match(/HOME_TEXTS\.doors\.map/g) ?? []).length).toBe(2);
    expect(home).toContain('HOME_TEXTS.kantQuote');
    expect(T.founder.title).toContain('For real.');
  });
  it('shows a song only when its planet is touched, with links to listen (D180)', () => {
    expect(page).toContain('homeListenLinks(song.artist, song.title)');
    expect(page).toContain('target="_blank" rel="noopener noreferrer"');
  });
});

describe('SITE3 lot b — the same galaxy wherever the site draws one', () => {
  const sky = read('src/components/home/FounderSky.tsx');
  it('is drawn by the app shaders first, by the still pictures without WebGL 2', () => {
    expect(sky).toContain('startFilm(galaxy, { canvas: screen, sections: [], anchors: [], tiles: [] })');
    expect(sky).toContain('if (!film.current) requestAnimationFrame(onFlat);');
    expect(sky).toContain("screen.addEventListener('webglcontextlost', onFlat);");
    expect(sky.indexOf('? <LiveSky ')).toBeLessThan(sky.indexOf(': <ShaderSky '));
  });
  it('a shared link has its artists stars, an invitation keeps the sun alone (D511 = A)', () => {
    const base = {
      userId: '00000000-0000-4000-8000-000000000001', username: 'ana', tracks: [], counts: { listens: 40, artists: 2 }, archetype: null,
      signature: { v: 1, listens: 40, hue_shift: 0, activity: 1, variety: 0.2, live: false },
    };
    const memory = { v: 1, stars: [['0123456789', 3], ['abcdef0123', 1]], traces: [] };
    expect(buildSharedSky({ ...base, memory })?.galaxy.stars).toEqual(starSpots(memory));
    expect(starSpots(memory)).toHaveLength(2);
    expect(buildSharedSky(base)?.galaxy.stars).toEqual([]);
    expect(JSON.stringify(buildSharedSky({ ...base, memory }))).not.toContain('abcdef0123');
    expect(read('src/lib/sunInvite.ts')).not.toContain('get_galaxy_memory');
  });
});
