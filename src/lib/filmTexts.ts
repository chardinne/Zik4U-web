// SITE3 — texts of the new home page, validated by Bertrand on 22/12/2026 (D561 = A, on the prototype)
// and D562 = B (every phone, said as a direction: the capture is proven on Android only, so the page
// says which phone opens first). Asserted word for word by src/__tests__/site3-film.test.ts.
// No long dash, no streaming service name, no claim about other apps.

export const FILM_TEXTS = {
  label: 'The galaxy of Bertrand, founder of Zik4U, drawn from his real listens',
  layer: {
    title: 'Every app you play. One real you.',
    body: 'Zik4U is the layer above your music apps. It catches what you really play and draws it, live.',
    button: 'Join the waitlist',
  },
  play: {
    title: 'You press play. Where you always do.',
    body: "The streaming app, the video app, the free one, the paid one. You change nothing. You don't even open Zik4U.",
  },
  notice: {
    title: 'Zik4U notices. You do nothing.',
    lead: 'No streaming account to connect. No password. No playlist to build.',
    body: 'Your phone already announces every song. Zik4U keeps the title. Never the sound, never your other notifications.',
  },
  planet: {
    title: 'Loop it all week. It becomes a planet.',
    body: 'The more you play, the bigger it grows. Stop, and it drifts away.',
  },
  founder: {
    title: 'This is Bertrand. For real.',
    listens: 'real listens',
    artists: 'artists, one star each',
    body: 'He founded Zik4U. He never drew this: his music did. Touch a planet to see what he loops. Nobody can fake a galaxy.',
  },
  yours: {
    title: 'Yours starts as a spark.',
    body: 'Thirty real listens, and your sun lights up. A place in the universe that no one else has.',
    phones: 'Coming to every phone. Android opens first.',
  },
} as const;

/** "Chiens de la casse, 16 plays this week." */
export const loopLine = (title: string, plays: number) => `${title}, ${plays} ${plays === 1 ? 'play' : 'plays'} this week.`;
