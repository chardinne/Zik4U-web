'use client';

// SITE3 (D561 = A, 22/12/2026) — the home page as one live scene: music apps below, the layer
// (Zik4U), the founder's real galaxy above. The scene is drawn by lib/galaxy2/film.ts with the app's
// own shaders; this component holds the words, the data (refreshed when the copy is old) and the card
// of a touched planet (Decision 180: links to listen in the visitor's own app). Without WebGL 2, or
// without data (FOUNDER_GALAXY=off), the words stay and a still picture takes the scene's place.

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { FounderGalaxy } from '@/lib/founderGalaxy';
import { FOUNDER_REVALIDATE_SECONDS } from '@/lib/founderGalaxy';
import { FILM_TEXTS as T, loopLine } from '@/lib/filmTexts';
import { HOME_TEXTS, homeListenLinks, listensNumber, playsLine } from '@/lib/homeTexts';
import { startFilm, type Film } from '@/lib/galaxy2/film';
import { WaitlistForm } from '@/components/waitlist/WaitlistForm';
import styles from './film.module.css';

const STALE_MS = (FOUNDER_REVALIDATE_SECONDS + 60) * 1000;
const CARD_WIDTH = 280;
/** One frame of the scene itself (22/12/2026), for a browser without WebGL 2 or a page without data. */
const STILL_IMAGE = '/film-still.jpg';

// Generic drawings of music apps: no brand, no logo.
const APPS = [
  <><path key="a" d="M9 18V6l10-2v12" /><circle key="b" cx="6.5" cy="18" r="2.5" /><circle key="c" cx="16.5" cy="16" r="2.5" /></>,
  <><rect key="a" x="3" y="5.5" width="18" height="13" rx="3.5" /><path key="b" d="m10.5 9.5 4 2.5-4 2.5z" /></>,
  <path key="a" d="M4 10v4M8 6.5v11M12 9v6M16 5v14M20 10v4" />,
  <><path key="a" d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect key="b" x="3" y="14" width="4" height="6" rx="1.6" /><rect key="c" x="17" y="14" width="4" height="6" rx="1.6" /></>,
  <><circle key="a" cx="12" cy="12" r="8.5" /><circle key="b" cx="12" cy="12" r="2.4" /><path key="c" d="M12 6.4A5.6 5.6 0 0 1 17.6 12" /></>,
];

export function HomeFilm({ initial }: { initial: FounderGalaxy | null }) {
  const [galaxy, setGalaxy] = useState(initial);
  const [flat, setFlat] = useState(false);
  const [card, setCard] = useState<{ index: number; left: number; top: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const film = useRef<Film | null>(null);

  useEffect(() => {
    if (initial && Date.now() - new Date(initial.fetchedAt).getTime() > STALE_MS) {
      fetch('/api/founder-galaxy', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((g: FounderGalaxy | null) => { if (g && g.tracks?.length) setGalaxy(g); })
        .catch(() => {});
    }
  }, [initial]);

  const live = galaxy && galaxy.tracks.length > 0 ? galaxy : null;
  const still = !live || flat;

  useEffect(() => {
    const box = root.current, screen = canvas.current;
    if (!live || !box || !screen) return;
    const pick = (q: string) => [...box.querySelectorAll<HTMLElement>(q)];
    const lost = () => setFlat(true);
    screen.addEventListener('webglcontextlost', lost);
    film.current = startFilm(live, { canvas: screen, sections: pick('[data-scene]'), anchors: pick('[data-anchor]'), tiles: pick('[data-app]') });
    if (process.env.NODE_ENV !== 'production') (window as unknown as { film: Film | null }).film = film.current;
    if (!film.current) requestAnimationFrame(lost);
    const close = () => setCard(null);
    window.addEventListener('scroll', close, { passive: true });
    return () => {
      window.removeEventListener('scroll', close);
      screen.removeEventListener('webglcontextlost', lost);
      film.current?.destroy();
      film.current = null;
    };
  }, [live]);

  function touch(e: React.MouseEvent) {
    if ((e.target as HTMLElement).closest('a, button, input, [data-card]')) return;
    const p = film.current?.planetUnder(e.clientX, e.clientY);
    if (!p) { setCard(null); return; }
    const w = window.innerWidth, h = window.innerHeight;
    setCard({
      index: p.index,
      left: Math.min(Math.max(p.x - CARD_WIDTH / 2, 16), w - CARD_WIDTH - 16),
      top: Math.min(Math.max(p.y + p.r + 10, 70), h - 170),
    });
  }

  const top = live?.tracks[0] ?? null;
  const song = card && live ? live.tracks[card.index] : null;
  return (
    <div ref={root} className={styles.film} onClick={touch} data-testid="home-film">
      {still
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={STILL_IMAGE} alt={HOME_TEXTS.fallbackCaption} className={`${styles.screen} ${styles.picture}`} data-testid="film-still" />
        : <canvas ref={canvas} className={styles.screen} role="img" aria-label={T.label} />}

      <section data-scene className={styles.scene}><div className={styles.stick}><div>
        <div className={styles.apps} data-anchor aria-hidden="true">
          {APPS.map((d, i) => <i key={i} data-app><svg viewBox="0 0 24 24">{d}</svg></i>)}
        </div>
        <h1 className={styles.title}>{T.layer.title}</h1>
        <p>{T.layer.body}</p>
        <a className={styles.go} href="#yours">{T.layer.button}</a>
      </div></div></section>

      <section data-scene className={`${styles.scene} ${styles.low}`}><div className={styles.stick}><div>
        <div className={styles.note} data-anchor>
          {top && <><span className={styles.art} aria-hidden="true" /><div><b>{top.title}</b><small>{top.artist}</small></div>
            <span className={styles.bars} aria-hidden="true"><u /><u /><u /><u /></span></>}
        </div>
        <h2 className={styles.title}>{T.play.title}</h2>
        <p>{T.play.body}</p>
      </div></div></section>

      <section data-scene className={styles.scene}><div className={styles.stick}><div>
        <h2 className={styles.title} data-anchor>{T.notice.title}</h2>
        <p><b>{T.notice.lead}</b> {T.notice.body}</p>
      </div></div></section>

      <section data-scene className={styles.scene}><div className={styles.stick}><div className={styles.shade}>
        <h2 className={styles.title}>{T.planet.title}</h2>
        <p>{top && <><b>{loopLine(top.title, top.playCount)}</b> </>}{T.planet.body}</p>
      </div></div></section>

      <section data-scene className={styles.scene}><div className={styles.stick}><div className={styles.shade}>
        <h2 className={styles.title}>{T.founder.title}</h2>
        {live && (
          <dl className={styles.numbers} data-testid="film-numbers">
            <div><dt>{T.founder.listens}</dt><dd>{listensNumber(live.listens)}</dd></div>
            {live.artists !== null && <div><dt>{T.founder.artists}</dt><dd>{listensNumber(live.artists)}</dd></div>}
          </dl>
        )}
        <p>{T.founder.body}</p>
        {live && <Link href="/bertrand" className={styles.more} data-testid="founder-page-link">{HOME_TEXTS.founderPageLink}<span aria-hidden="true"> →</span></Link>}
      </div></div></section>

      <section data-scene id="yours" className={`${styles.scene} ${styles.last}`}><div className={styles.stick}><div className={styles.shade}>
        <h2 className={styles.title}>{T.yours.title}</h2>
        <p>{T.yours.body}</p>
        <WaitlistForm defaultRole="listener" />
        <p className={styles.phones}>{T.yours.phones}</p>
      </div></div></section>

      {song && card && (
        <div className={styles.card} data-card data-testid="planet-card" style={{ left: card.left, top: card.top, width: CARD_WIDTH }}>
          <button type="button" aria-label={HOME_TEXTS.closeCard} onClick={() => setCard(null)}>×</button>
          <b>{song.title}</b>
          <small>{song.artist}</small>
          <em>{playsLine(song.playCount, song.peakLocalHour)}</em>
          <div>{HOME_TEXTS.listenLabel}{homeListenLinks(song.artist, song.title).map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}</div>
        </div>
      )}
    </div>
  );
}
