/**
 * SOLEIL1-b2 — the owner's sun on the link they shared from the app (texts Wb1-Wb6 validated
 * by Bertrand on 08/12/2026, D495 = B: the living galaxy, D496 = A: "Get your own sun").
 */
import { readFileSync } from 'fs';
import { join } from 'path';
import { buildSharedSky, sharedSunLabel, SHARED_SUN_TEXTS } from '@/lib/sharedSun';

const root = join(__dirname, '..', '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

// Measured on 08/12/2026 (read only): the founder's sun, planets and counters.
const SIG = { v: 1, live: false, rays: 5, listens: 2678, variety: 0.17, activity: 0.25, hue_shift: 23.31 };
const TRACKS = [
  { track_id: '50a2e4139555338dcd6ddccc9deb37c2', title: 'Who Wants To', artist: 'Queen', play_count: 8, peak_local_hour: 20, has_local_tz: true },
  { track_id: '587196c1e73d14602c8e6782e1c6f2e2', title: 'Puisque tu pars', artist: 'Jean-Jacques Goldman', play_count: 4, peak_local_hour: 20, has_local_tz: true },
];
const INPUT = {
  userId: '00000000-0000-0000-0000-000000000001',
  username: 'bertrand',
  signature: SIG,
  tracks: TRACKS,
  counts: { listens: 2678, artists: 226 },
  archetype: 'cultural_nomad',
};

describe('SOLEIL1-b2 — texts, word for word', () => {
  it('Wb4, Wb5', () => {
    expect(SHARED_SUN_TEXTS).toEqual({ ctaTitle: 'Get your own sun', ctaSub: 'Drawn from your real listens. For real.' });
  });
  it('Wb6, with the singular', () => {
    expect(sharedSunLabel('bertrand', 2678)).toBe("@bertrand's sun, drawn from 2,678 real listens.");
    expect(sharedSunLabel('x', 1)).toBe("@x's sun, drawn from 1 real listen.");
  });
  it('no long dash in the visible texts', () => {
    for (const t of Object.values(SHARED_SUN_TEXTS)) expect(t).not.toContain('—');
    expect(sharedSunLabel('x', 40)).not.toContain('—');
  });
});

describe('SOLEIL1-b2 — the reading as someone else sees it (Wb1-Wb3, D491)', () => {
  const sky = buildSharedSky(INPUT)!;
  it('Wb1, Wb2: title and the profile counters', () => {
    expect(sky.reading.title).toBe("@bertrand's sun");
    expect(sky.reading.subtitle).toBe('from 2,678 real listens');
  });
  it('Wb3: COLOR, LIGHT, SURFACE, PLACE, never a rhythm figure, never the sunspot', () => {
    expect(sky.reading.lines.map((l) => [l.label, l.title, l.detail])).toEqual([
      ['COLOR', 'Born of evenings', 'Most of their listens happen in the evening or at night.'],
      ['LIGHT', 'Dimmer this week', null],
      ['SURFACE', 'Fine, steady grain', '226 artists across 2,678 listens.'],
      ['PLACE', 'The edge of the void', 'Loyal to a few artists, far from the crowd.'],
    ]);
    expect(JSON.stringify(sky.reading)).not.toMatch(/%|SUNSPOT|usual week|in 7 days|never goes out/);
  });
  it('the galaxy: same seed rule as the app, planets from the defining tracks, no live line', () => {
    expect(sky.galaxy.tracks.map((t) => t.title)).toEqual(['Who Wants To', 'Puisque tu pars']);
    expect(sky.galaxy.lastClean).toBeNull();
    expect(sky.galaxy.listens).toBe(2678);
    expect(sky.galaxy.archetype).toBe('cultural_nomad');
    expect(sky.label).toBe("@bertrand's sun, drawn from 2,678 real listens.");
  });
  it('no sky: under 30 listens, no signature, no counters', () => {
    expect(buildSharedSky({ ...INPUT, counts: { listens: 29, artists: 3 } })).toBeNull();
    expect(buildSharedSky({ ...INPUT, signature: null })).toBeNull();
    expect(buildSharedSky({ ...INPUT, signature: { ...SIG, v: 2 } })).toBeNull();
    expect(buildSharedSky({ ...INPUT, counts: null })).toBeNull();
  });
  it('the sun alone when nothing is on repeat; an emerging archetype is no archetype', () => {
    const s = buildSharedSky({ ...INPUT, tracks: null, archetype: 'emerging' })!;
    expect(s.galaxy.tracks).toEqual([]);
    expect(s.galaxy.archetype).toBeNull();
  });
});

describe('SOLEIL1-b2 — where it is read and drawn (WEB-PRIV1, SHARE-KEY1)', () => {
  const src = read('src/lib/sharedCard.ts');
  it('the galaxy is read only after the share-key gate, never for the founder card', () => {
    const gate = src.indexOf("if (keyError || !keyRow");
    expect(gate).toBeGreaterThan(0);
    expect(src.indexOf('loadSky(sc,')).toBeGreaterThan(gate);
    expect(src.indexOf('async function loadSky')).toBeGreaterThan(src.indexOf('async function loadCard'));
    const founder = src.slice(src.indexOf('export async function getFounderCard'), src.indexOf('async function loadCard'));
    expect(founder).not.toContain('loadSky');
  });
  it('the numbers are the profile counters', () => {
    expect(src).toContain(".from('profiles').select('total_scrobbles, unique_artists_count')");
  });
  it('drawn for a visitor: no live line, no listening hour, its own label', () => {
    const sky = read('src/components/home/FounderSky.tsx');
    expect(sky).toContain('{!visitor && galaxy.lastClean && now !== null && (');
    expect(sky).toContain('playsLine(track.playCount, visitor ? null : track.peakLocalHour)');
    expect(sky.split('aria-label={skyLabel(galaxy, visitor)}').length - 1).toBe(2);
    expect(sky).toContain('(visitor ? visitor.label :');
  });
  it('the shared card draws the sky on top and the new call (D496 = A)', () => {
    const card = read('src/components/profile/SharedFullCard.tsx');
    expect(card).toContain('{card.sky && <SharedSunSection sky={card.sky} />}');
    expect(card.indexOf('<SharedSunSection')).toBeLessThan(card.indexOf('<MusicDnaCard card={card}'));
    expect(card).toContain('{SHARED_SUN_TEXTS.ctaTitle}');
    expect(card).not.toContain('Listen to what');
  });
  it('the minimal card (no key) shows no sun', () => {
    const minimal = read('src/components/profile/MinimalProfileCard.tsx');
    expect(minimal).not.toMatch(/SharedSunSection|FounderSky|sharedSun/);
  });
});
