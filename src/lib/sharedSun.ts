import { seedFromUserId, toFounderTracks, type FounderGalaxy } from '@/lib/founderGalaxy';
import { ARCHETYPE_LABELS } from '@/lib/cosmicCard';
import { galaxyPlace } from '@/lib/galaxy/galaxyPlace';
import { parseSunSignature } from '@/lib/galaxy/sunSignature';
import { starSpots } from '@/lib/galaxy2/filmLook';
import {
  buildSunReading,
  formatListens,
  SUN_READING_MIN_LISTENS,
  type SunReadingView,
} from '@/lib/galaxy/sunReading';

// SOLEIL1-b2 — the owner's sun on the link they shared from the app (texts Wb1-Wb6 and
// D495 = B, D496 = A, validated by Bertrand on 08/12/2026, claude/SOLEIL1-TEXTES.md).
//
// Only behind a valid share key (getSharedCard): without a key the card stays minimal and
// shows no sun (WEB-PRIV1). Under 30 real listens: no sun (protostar, lot SOLEIL1-d).
// Words = the reading as someone else sees it in the app (D491, sunReading.ts copied byte for
// byte): no rhythm figure, and never the sunspot (same reason as D493). Numbers = the profile's
// own counters (profiles), the ones the app and the story print (SOLEIL1-a2).

export const SHARED_SUN_TEXTS = {
  ctaTitle: 'Get your own sun', // Wb4 (replaces "Listen to what {name} hears")
  ctaSub: 'Drawn from your real listens. For real.', // Wb5 (replaces "Real music. Real identity. For real.")
} as const;

/** Wb6 — screen-reader label of the shared galaxy. */
export function sharedSunLabel(username: string, listens: number): string {
  const drawn = listens === 1 ? 'drawn from 1 real listen' : `drawn from ${formatListens(listens)} real listens`;
  return `@${username}'s sun, ${drawn}.`;
}

export interface SharedSky {
  galaxy: FounderGalaxy;
  /** Wb1 title, Wb2 subtitle, Wb3 lines (COLOR, LIGHT, SURFACE, PLACE). */
  reading: SunReadingView;
  /** Wb6. */
  label: string;
}

export interface SharedSkyInput {
  userId: string;
  username: string;
  /** get_sun_signature (00214). */
  signature: unknown;
  /** get_user_defining_tracks (7 days, cleaned titles, private listens left out). */
  tracks: unknown;
  /** profiles.total_scrobbles / unique_artists_count. */
  counts: { listens: unknown; artists: unknown } | null;
  archetype: string | null;
  /** SITE3 lot b — get_galaxy_memory: one star per artist, placed here (no artist's code leaves the server). */
  memory?: unknown;
}

const count = (v: unknown): number | null => {
  const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? Math.round(n) : null;
};

/** The sky of a shared card, or null (no signature, no counters, under 30 listens). Pure. */
export function buildSharedSky(input: SharedSkyInput): SharedSky | null {
  const sun = parseSunSignature(input.signature);
  const listens = count(input.counts?.listens);
  const artists = count(input.counts?.artists);
  if (!sun || listens === null || artists === null || listens < SUN_READING_MIN_LISTENS) return null;
  const archetype = input.archetype && input.archetype !== 'emerging' ? input.archetype : null;
  const reading = buildSunReading({
    reading: { owner: false, listens, artists, weekListens: null, usualWeek: null, eveningPct: null, morningPct: null },
    signature: sun,
    place: galaxyPlace(sun),
    loop: null,
    username: input.username,
  });
  return {
    galaxy: {
      seed: seedFromUserId(input.userId),
      sun,
      archetype,
      archetypeLabel: archetype ? ARCHETYPE_LABELS[archetype] ?? null : null,
      tracks: toFounderTracks(input.tracks),
      listens,
      artists,
      stars: starSpots(input.memory),
      lastClean: null,
      fetchedAt: new Date().toISOString(),
    },
    reading,
    label: sharedSunLabel(input.username, listens),
  };
}
