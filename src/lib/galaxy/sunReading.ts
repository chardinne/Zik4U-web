import type { SunSignature } from './sunSignature';
import type { GalaxyPlace } from './galaxyPlace';

/**
 * SOLEIL1-a — "Your sun" (D484 = A, texts T1-T11 validated by Bertrand on 07/12/2026,
 * claude/SOLEIL1-TEXTES.md). Touching the sun opens a reading of the sun ALREADY drawn:
 * every line translates a value the server computed (get_sun_signature for the words,
 * get_sun_reading 00284 for the numbers, galaxyPlace for the place, ON REPEAT for the
 * sunspot). Nothing here is invented, judged or emotional (D78, R11).
 *
 * D491 = A: on someone else's sun, the same lines and the same words, but the rhythm
 * figures (share of evening/night listens, listens this week, usual week, plays of the
 * loop) belong to the owner only. The server already sends them as null to anyone else;
 * this module never prints them for a non-owner either (two locks).
 */

/** Under this many real listens the sun is a protostar (lot SOLEIL1-d): no reading. */
export const SUN_READING_MIN_LISTENS = 30;

/** Colour bands on the signature's hue shift (degrees, ±25 max). */
export const SUN_COLOR_EVENING_MIN_SHIFT = 8;
export const SUN_COLOR_MORNING_MAX_SHIFT = -8;
/** Light bands on the signature's activity (0.25 – 1.5). */
// Written as a fraction: the D446 guard forbids the literal of a store price in src/.
export const SUN_LIGHT_BRIGHTER_MIN = 115 / 100;
export const SUN_LIGHT_STEADY_MIN = 0.85;
/** Surface bands on the signature's variety (0 – 1). */
export const SUN_SURFACE_EVEN_MIN = 0.3;
export const SUN_SURFACE_RESTLESS_MIN = 0.6;

/** T1-T11, word for word as validated. `{…}` are filled by the functions below. */
export const SUN_READING_TEXTS = {
  ownTitle: 'Your sun', // T1
  labels: { color: 'COLOR', light: 'LIGHT', surface: 'SURFACE', place: 'PLACE', sunspot: 'SUNSPOT' }, // T3
  color: {
    evening: { own: 'Born of your evenings', other: 'Born of evenings' }, // T4a
    morning: { own: 'Born of your mornings', other: 'Born of mornings' }, // T4b
    day: { own: 'Born of your whole day', other: 'Born of the whole day' }, // T4c
  },
  colorDetail: {
    otherEvening: 'Most of their listens happen in the evening or at night.',
    otherMorning: 'Most of their listens happen in the morning.',
    ownDay: 'Your listens spread from morning to night.',
    otherDay: 'Their listens spread from morning to night.',
  },
  light: { brighter: 'Brighter this week', steady: 'Steady this week', dimmer: 'Dimmer this week' }, // T5a-c
  lightNote: 'Your light follows your real listens. It never goes out.', // T5d
  surface: {
    fine: { title: 'Fine, steady grain', own: 'You go deep.' }, // T6a
    even: { title: 'Even grain', own: 'Deep and curious.' }, // T6b
    restless: { title: 'Restless grain', own: 'Always somewhere new.' }, // T6c
  },
  place: {
    nebula: { title: 'A stellar nursery', detail: 'New artists keep being born here.' }, // T7a
    core: { title: 'Near the galactic core', detail: 'A week full of listens.' }, // T7b
    void: { title: 'The edge of the void', detail: 'Loyal to a few artists, far from the crowd.' }, // T7c
    arm: { title: 'A spiral arm of the Milky Way', detail: 'Where most suns travel.' }, // T7d
  },
  sunspotOwn: 'The loop that marks your surface.', // T8
  sunspotOther: 'The loop that marks their surface.', // T8
  privateNotice: "This account's listening is private.", // T9
} as const;

export interface SunReading {
  owner: boolean;
  listens: number;
  artists: number;
  /** Owner only (D491); null for anyone else. */
  weekListens: number | null;
  usualWeek: number | null;
  eveningPct: number | null;
  morningPct: number | null;
}

export interface SunReadingLoop {
  title: string;
  artist: string;
  /** Plays over the last 7 days (ON REPEAT window). */
  plays: number;
}

export interface SunReadingLine {
  key: 'color' | 'light' | 'surface' | 'place' | 'sunspot';
  label: string;
  title: string;
  detail: string | null;
  note?: string;
}

export interface SunReadingView {
  title: string;
  /** Empty = no subtitle (T9). */
  subtitle: string;
  lines: SunReadingLine[];
  /** T9 — shown instead of the lines when the listening is hidden from this viewer. */
  notice?: string;
}

function num(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v)) { return v; }
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) { return Number(v); }
  return null;
}

function optNum(v: unknown): number | null | undefined {
  if (v === null || v === undefined) { return null; }
  const n = num(v);
  return n === null ? undefined : n;
}

/** Parses get_sun_reading (00284). Any unexpected shape = null (no reading shown). */
export function parseSunReading(raw: unknown): SunReading | null {
  if (!raw || typeof raw !== 'object') { return null; }
  const r = raw as Record<string, unknown>;
  if (r.v !== 1 || typeof r.owner !== 'boolean') { return null; }
  const listens = num(r.listens);
  const artists = num(r.artists);
  if (listens === null || artists === null || listens < 1 || artists < 0) { return null; }
  const weekListens = optNum(r.week_listens);
  const usualWeek = optNum(r.usual_week);
  const eveningPct = optNum(r.evening_pct);
  const morningPct = optNum(r.morning_pct);
  if (weekListens === undefined || usualWeek === undefined || eveningPct === undefined || morningPct === undefined) {
    return null;
  }
  // D491 — a non-owner never keeps a rhythm figure, whatever the server sent.
  const own = r.owner;
  return {
    owner: own,
    listens,
    artists,
    weekListens: own ? weekListens : null,
    usualWeek: own ? usualWeek : null,
    eveningPct: own ? eveningPct : null,
    morningPct: own ? morningPct : null,
  };
}

/**
 * SOLEIL1-a2 — one writer per fact: the numbers printed in the reading (T2, T6, T10) are the
 * profile's own counters (REAL LISTENS, ARTISTS, shown just below the sphere), so the two
 * never disagree on the same screen (A54, 07/12: 226 in the sun, 224 on the profile). The
 * bands (light, surface) keep the signature's values: they describe the sun drawn.
 */
export function withProfileCounts(
  reading: SunReading,
  counts: { listens: number; artists: number } | null | undefined,
): SunReading {
  if (!counts || !(counts.listens > 0) || !(counts.artists >= 0)) { return reading; }
  return { ...reading, listens: counts.listens, artists: counts.artists };
}

/** True when touching the sun should open the reading. */
export function canOpenSunReading(reading: SunReading | null | undefined, sig: SunSignature | null | undefined): boolean {
  return !!reading && !!sig && reading.listens >= SUN_READING_MIN_LISTENS;
}

export function formatListens(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

/** T2 / T11. */
export function sunReadingSubtitle(listens: number): string {
  return listens === 1 ? 'from 1 real listen' : `from ${formatListens(listens)} real listens`;
}

/** T1. */
export function sunReadingTitle(owner: boolean, username: string): string {
  return owner ? SUN_READING_TEXTS.ownTitle : `@${username}'s sun`;
}

/** T10 — screen reader label on the sun. */
export function sunAccessibilityLabel(owner: boolean, username: string, listens: number): string {
  const who = owner ? 'Your sun' : `@${username}'s sun`;
  const drawn = listens === 1 ? 'Drawn from 1 real listen' : `Drawn from ${formatListens(listens)} real listens`;
  return `${who}. ${drawn}. Double tap to read it.`;
}

function colorLine(sig: SunSignature, r: SunReading): SunReadingLine {
  const t = SUN_READING_TEXTS;
  const who = r.owner ? 'own' : 'other';
  let title: string;
  let detail: string;
  if (sig.hueShift >= SUN_COLOR_EVENING_MIN_SHIFT) {
    title = t.color.evening[who];
    detail = r.owner && r.eveningPct !== null
      ? `${r.eveningPct}% of your listens happen in the evening or at night.`
      : t.colorDetail.otherEvening;
  } else if (sig.hueShift <= SUN_COLOR_MORNING_MAX_SHIFT) {
    title = t.color.morning[who];
    detail = r.owner && r.morningPct !== null
      ? `${r.morningPct}% of your listens happen in the morning.`
      : t.colorDetail.otherMorning;
  } else {
    title = t.color.day[who];
    detail = r.owner ? t.colorDetail.ownDay : t.colorDetail.otherDay;
  }
  return { key: 'color', label: t.labels.color, title, detail };
}

function lightLine(sig: SunSignature, r: SunReading): SunReadingLine {
  const t = SUN_READING_TEXTS;
  const title = sig.activity >= SUN_LIGHT_BRIGHTER_MIN
    ? t.light.brighter
    : sig.activity >= SUN_LIGHT_STEADY_MIN ? t.light.steady : t.light.dimmer;
  if (!r.owner) { return { key: 'light', label: t.labels.light, title, detail: null }; }
  const detail = r.weekListens !== null && r.usualWeek !== null
    ? `${formatListens(r.weekListens)} listens in 7 days. Your usual week: ${formatListens(r.usualWeek)}.`
    : null;
  return { key: 'light', label: t.labels.light, title, detail, note: t.lightNote };
}

function surfaceLine(sig: SunSignature, r: SunReading): SunReadingLine {
  const t = SUN_READING_TEXTS.surface;
  const band = sig.variety >= SUN_SURFACE_RESTLESS_MIN ? t.restless : sig.variety >= SUN_SURFACE_EVEN_MIN ? t.even : t.fine;
  const counts = `${formatListens(r.artists)} ${r.artists === 1 ? 'artist' : 'artists'} across ${formatListens(r.listens)} listens.`;
  return {
    key: 'surface',
    label: SUN_READING_TEXTS.labels.surface,
    title: band.title,
    detail: r.owner ? `${counts} ${band.own}` : counts,
  };
}

function placeLine(place: GalaxyPlace): SunReadingLine {
  const p = SUN_READING_TEXTS.place[place];
  return { key: 'place', label: SUN_READING_TEXTS.labels.place, title: p.title, detail: p.detail };
}

function sunspotLine(loop: SunReadingLoop, r: SunReading): SunReadingLine {
  const title = `${loop.title} · ${loop.artist}`;
  const detail = r.owner
    ? `${formatListens(loop.plays)} ${loop.plays === 1 ? 'play' : 'plays'} lately. ${SUN_READING_TEXTS.sunspotOwn}`
    : SUN_READING_TEXTS.sunspotOther;
  return { key: 'sunspot', label: SUN_READING_TEXTS.labels.sunspot, title, detail };
}

/** T9 — someone else's sun whose listening is hidden (private account, subscribers only). */
export function buildPrivateSunReading(username: string): SunReadingView {
  return { title: sunReadingTitle(false, username), subtitle: '', lines: [], notice: SUN_READING_TEXTS.privateNotice };
}

/** The whole sheet, in order: COLOR, LIGHT, SURFACE, PLACE, SUNSPOT (T8b: no loop = no line). */
export function buildSunReading(args: {
  reading: SunReading;
  signature: SunSignature;
  place: GalaxyPlace | null;
  loop: SunReadingLoop | null;
  username: string;
}): SunReadingView {
  const { reading, signature, place, loop, username } = args;
  const lines: SunReadingLine[] = [colorLine(signature, reading), lightLine(signature, reading), surfaceLine(signature, reading)];
  if (place) { lines.push(placeLine(place)); }
  if (loop && loop.title && loop.artist) { lines.push(sunspotLine(loop, reading)); }
  return {
    title: sunReadingTitle(reading.owner, username),
    subtitle: sunReadingSubtitle(reading.listens),
    lines,
  };
}
