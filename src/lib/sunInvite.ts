import { createServiceClient } from '@/lib/supabase-server';
import { buildSharedSky, type SharedSky } from '@/lib/sharedSun';

// SOLEIL1-e2 — the invitation page zik4u.com/sun/<link> (texts Te16 and Te18 validated by Bertrand
// on 09/12/2026, D508 = A, D511 = A on 10/12/2026, claude/SOLEIL1e-TEXTES.md).
//
// The link is personal, single use, valid 14 days (D509): the server (get_sun_invite_public,
// Zik4U migration 00287, service key only) says whether it is still valid, whose it is, and whether
// that member's listening is visible to everyone (R7). Only then the inviter's sun is drawn — the
// sun alone, no planet and no reading (D511 = A). Otherwise the page says Te18 without a sun.
// The button "I have Zik4U: open the invitation" opens zik4u://pair/<link> in the app (D508).
// Store buttons come back on publication day (Decision 183 = A): the waitlist until then.

export const SUN_INVITE_PAGE_TEXTS = {
  title: (username: string) => `@${username} invited you to pair your suns.`, // Te18
  body: 'Zik4U turns your real listening into a living sun. Light yours, then pair it with theirs.', // Te18
  open: 'I have Zik4U: open the invitation', // Te18
  invalid: 'This invitation is no longer valid.', // Te16
} as const;

const TOKEN = /^[A-Za-z0-9_-]{32}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isInviteToken(raw: unknown): raw is string {
  return typeof raw === 'string' && TOKEN.test(raw);
}

/** The app link of the button (D508). */
export function appInviteLink(token: string): string {
  return `zik4u://pair/${token}`;
}

export interface InviteAnswer { valid: true; inviterId: string; username: string; isPublic: boolean }

/** get_sun_invite_public (00287). Anything unreadable = not valid (Te16). Pure. */
export function parseInvitePublic(raw: unknown): InviteAnswer | { valid: false } {
  if (!raw || typeof raw !== 'object') return { valid: false };
  const r = raw as Record<string, unknown>;
  if (r.valid !== true || typeof r.inviter_id !== 'string' || !UUID.test(r.inviter_id)
      || typeof r.username !== 'string' || r.username.trim() === '' || typeof r.public !== 'boolean') {
    return { valid: false };
  }
  return { valid: true, inviterId: r.inviter_id, username: r.username, isPublic: r.public };
}

export type SunInvitePage =
  | { state: 'invalid' }
  | { state: 'valid'; token: string; username: string; sky: SharedSky | null };

/** The whole page: the link checked by the server, then the sun when the card is public. */
export async function getSunInvite(rawToken: unknown): Promise<SunInvitePage> {
  if (!isInviteToken(rawToken)) return { state: 'invalid' };
  try {
    const sc = createServiceClient();
    const { data, error } = await sc.rpc('get_sun_invite_public', { p_token: rawToken });
    if (error) return { state: 'invalid' };
    const inv = parseInvitePublic(data);
    if (!inv.valid) return { state: 'invalid' };
    if (!inv.isPublic) return { state: 'valid', token: rawToken, username: inv.username, sky: null };
    return { state: 'valid', token: rawToken, username: inv.username, sky: await loadSun(sc, inv) };
  } catch {
    return { state: 'invalid' };
  }
}

/** The inviter's sun alone (D511 = A): no planet (tracks empty), counters of the profile. Any error = no sun. */
async function loadSun(sc: ReturnType<typeof createServiceClient>, inv: InviteAnswer): Promise<SharedSky | null> {
  try {
    const [sunRes, countsRes, archetypeRes] = await Promise.all([
      sc.rpc('get_sun_signature', { p_user_id: inv.inviterId }),
      sc.from('profiles').select('total_scrobbles, unique_artists_count').eq('user_id', inv.inviterId).maybeSingle(),
      sc.from('listener_archetypes').select('archetype').eq('user_id', inv.inviterId).maybeSingle(),
    ]);
    if (sunRes.error || countsRes.error) return null;
    const counts = countsRes.data as { total_scrobbles: unknown; unique_artists_count: unknown } | null;
    return buildSharedSky({
      userId: inv.inviterId,
      username: inv.username,
      signature: sunRes.data,
      tracks: [],
      counts: counts ? { listens: counts.total_scrobbles, artists: counts.unique_artists_count } : null,
      archetype: (archetypeRes.data as { archetype: string | null } | null)?.archetype ?? null,
    });
  } catch {
    return null;
  }
}
