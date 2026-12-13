// NETTOYAGE1 T4 (session 141, 12/12/2026; D413 = A, 27/11/2026): the card of a shared link shows the
// member's own bio only — never the generated « Evening · Fan of … · N plays » line the app retired.
import { readFileSync } from 'fs';
import { join } from 'path';

const src = readFileSync(join(__dirname, '..', 'lib', 'sharedCard.ts'), 'utf8');

describe('NETTOYAGE1 T4 — no generated bio on the site', () => {
  it('bioText is the member bio or nothing', () => {
    expect(src).toContain("bioText: user.bio && user.bio.trim() !== '' ? user.bio : null,");
    expect(src).not.toContain('generateMusicBio');
    expect(src).not.toContain("rpc('get_music_signature'");
  });
});

// Tp1 (validated 12/12/2026, EN and FR): the policy says what capture does not keep.
describe('NETTOYAGE1 Tp1 — the policy says non-music channels are not kept', () => {
  const en = readFileSync(join(__dirname, '..', 'app', 'legal', 'privacy', 'page.tsx'), 'utf8').replace(/\s+/g, ' ');
  const fr = readFileSync(join(__dirname, '..', 'app', 'fr', 'legal', 'privacy', 'page.tsx'), 'utf8').replace(/\s+/g, ' ');
  it('word for word', () => {
    expect(en).toContain('It ignores every other notification. Videos from channels that are not music (news, talks, ads) are not kept: a list we maintain, and the channels you remove yourself with &quot;Not music&quot;.');
    expect(fr).toContain('toutes les autres notifications. Les vidéos des chaînes qui ne sont pas de la musique (actualité, débats, publicités) ne sont pas gardées : une liste que nous tenons, et les chaînes que vous retirez vous-même avec « Not music ».');
    expect(fr).toContain("const LAST_UPDATED = '12 décembre 2026';");
  });
});
