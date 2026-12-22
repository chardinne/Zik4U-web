// SITE1-2 — texts of the new home page (M2), validated by Bertrand: Decision 176 = A (26/10/2026,
// planche-site1-M2.png and planche-site1-cas-limites.png), Decision 177 = B (live line).
// Asserted word for word by src/__tests__/site1-galaxy.test.ts. No long dash in visible text.

export const HOME_TEXTS = {
  kantQuote: '“Music is a language of the affects.”',
  kantSource: 'Immanuel Kant, 1790',
  liveLabel: 'live',
  fallbackCaption: 'This is the galaxy of Bertrand, founder of Zik4U.',
  doorsLabel: 'Who are you?',
  doorsTitle: 'Three ways in.',
  doors: [
    { label: 'Listeners', body: 'See your real music identity.', href: '/listeners' },
    { label: 'Creators', body: 'Let fans into what you really listen to.', href: '/creators' },
    { label: 'Fans', body: "Get inside your favorite artist's actual world.", href: '/fans' },
  ],
  footerNote: 'Zik4U never plays music: every play opens your own music app.',
  // SITE2 (Decision 188 = V2, 27/10/2026): link to /bertrand, in the founder's scene since SITE3.
  founderPageLink: "See Bertrand's full Music DNA",
  listenLabel: 'Listen on',
  closeCard: 'Close',
} as const;

/** Decision 180: the planet card opens the song in the visitor's own music app, like the app's
 *  card. Search by artist and title, no third-party music API, nothing sent but the search. */
export function homeListenLinks(artist: string, title: string) {
  const q = encodeURIComponent(`${artist} ${title}`.trim());
  return [
    { label: 'Spotify', href: `https://open.spotify.com/search/${q}` },
    { label: 'Apple Music', href: `https://music.apple.com/search?term=${q}` },
    { label: 'YouTube', href: `https://www.youtube.com/results?search_query=${q}` },
  ] as const;
}

/** "8 PM" for 20, "12 AM" for 0, "12 PM" for 12. */
export function hourLabel(h: number): string {
  const hh = ((h % 24) + 24) % 24;
  const n = hh % 12 === 0 ? 12 : hh % 12;
  return `${n} ${hh < 12 ? 'AM' : 'PM'}`;
}

/** "<n> plays this week · mostly around <hour>" (validated card line); "1 play" when there is one. */
export function playsLine(plays: number, peakHour: number | null): string {
  const p = `${plays} ${plays === 1 ? 'play' : 'plays'} this week`;
  return peakHour === null ? p : `${p} · mostly around ${hourLabel(peakHour)}`;
}

/** "4 min ago", "2 h ago", "3 d ago" (never "0 min"). */
export function agoLabel(fromIso: string, nowMs: number): string {
  const min = Math.max(1, Math.floor((nowMs - new Date(fromIso).getTime()) / 60000));
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 48) return `${h} h ago`;
  return `${Math.floor(h / 24)} d ago`;
}

export const lastHeardLabel = (playedAt: string, title: string, nowMs: number) => `Last heard ${agoLabel(playedAt, nowMs)} · ${title}`;
export const listensNumber = (n: number) => n.toLocaleString('en-US');
