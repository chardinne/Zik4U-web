/**
 * SOLEIL1-e2 — the invitation page zik4u.com/sun/<link> (Te16 and Te18 validated by Bertrand on
 * 09/12/2026, D508 = A; D511 = A on 10/12/2026: the inviter's sun alone, only when his card is public).
 */
import { readFileSync } from 'fs';
import { join } from 'path';
import { appInviteLink, isInviteToken, parseInvitePublic, SUN_INVITE_PAGE_TEXTS } from '@/lib/sunInvite';

const root = join(__dirname, '..', '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const TOKEN = 'Ab3_-xYz0123456789abcdefGHIJKLMN';
const ID = 'bfda6f6f-3d5e-48b3-af59-e5ce37199da3';

describe('SOLEIL1-e2 — texts, word for word', () => {
  it('Te18, Te16', () => {
    expect(SUN_INVITE_PAGE_TEXTS.title('bertrand')).toBe('@bertrand invited you to pair your suns.');
    expect(SUN_INVITE_PAGE_TEXTS.body).toBe('Zik4U turns your real listening into a living sun. Light yours, then pair it with theirs.');
    expect(SUN_INVITE_PAGE_TEXTS.open).toBe('I have Zik4U: open the invitation');
    expect(SUN_INVITE_PAGE_TEXTS.invalid).toBe('This invitation is no longer valid.');
  });
  it('"Join the waitlist" is the waitlist link of the site (same words, Decision 176)', () => {
    expect(read('src/components/profile/SunInvitePage.tsx')).toContain('<WaitlistLink />');
    expect(read('src/lib/waitlist.ts')).toContain("button: 'Join the waitlist',");
  });
});

describe('SOLEIL1-e2 — the link and the server answer', () => {
  it('only a 32-character link reaches the server; the app link of the button (D508)', () => {
    expect(isInviteToken(TOKEN)).toBe(true);
    expect(isInviteToken(`${TOKEN}x`)).toBe(false);
    expect(isInviteToken("x' or 1=1")).toBe(false);
    expect(appInviteLink(TOKEN)).toBe(`zik4u://pair/${TOKEN}`);
  });
  it('get_sun_invite_public: anything unreadable is Te16', () => {
    expect(parseInvitePublic({ valid: true, inviter_id: ID, username: 'bertrand', public: true }))
      .toEqual({ valid: true, inviterId: ID, username: 'bertrand', isPublic: true });
    expect(parseInvitePublic({ valid: false })).toEqual({ valid: false });
    expect(parseInvitePublic({ valid: true, inviter_id: ID, username: 'bertrand' })).toEqual({ valid: false });
    expect(parseInvitePublic({ valid: true, inviter_id: 'x', username: 'b', public: true })).toEqual({ valid: false });
    expect(parseInvitePublic(null)).toEqual({ valid: false });
  });
});

describe('SOLEIL1-e2 — what the page reads and shows', () => {
  const lib = read('src/lib/sunInvite.ts');
  const page = read('src/app/sun/[token]/page.tsx');
  it('reads the link through the server function only, with the service key', () => {
    expect(lib).toContain("sc.rpc('get_sun_invite_public', { p_token: rawToken })");
    expect(lib).not.toMatch(/from\('sun_pair_invites'\)/);
  });
  it('R7 / D511 = A: the sun only when the card is public, the sun alone (no planet, no reading)', () => {
    expect(lib).toContain("if (!inv.isPublic) return { state: 'valid', token: rawToken, username: inv.username, sky: null };");
    expect(lib).toContain('tracks: [],');
    expect(lib).not.toContain('get_user_defining_tracks');
    expect(read('src/components/profile/SunInvitePage.tsx')).not.toContain('reading.lines');
  });
  it('never indexed, never leaks the link through the Referer header', () => {
    expect(page).toContain("robots: { index: false, follow: false }");
    expect(page).toContain("referrer: 'no-referrer'");
  });
  it('no store link before the store listings (Decision 183 = A)', () => {
    for (const f of ['src/components/profile/SunInvitePage.tsx', 'src/lib/sunInvite.ts', 'src/app/sun/[token]/page.tsx']) {
      expect(read(f)).not.toMatch(/apps\.apple\.com|play\.google\.com|Get it on Google Play|Google Play/);
    }
  });
});
