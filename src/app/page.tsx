import localFont from 'next/font/local';
import Link from 'next/link';
import { getFounderGalaxy, FOUNDER_REVALIDATE_SECONDS } from '@/lib/founderGalaxy';
import { HOME_TEXTS } from '@/lib/homeTexts';
import { HomeFilm } from '@/components/home/HomeFilm';
import film from '@/components/home/film.module.css';
import styles from '@/components/home/home.module.css';

// SITE3 — home page (D561 = A, 22/12/2026; replaces M2 of 26/10/2026): one live scene, from the music
// apps to the founder's real galaxy, then one waitlist form, Kant, three ways in.
// No store button, no demo profile. Rebuilt every 15 minutes (ISR).
export const revalidate = 900;
if (FOUNDER_REVALIDATE_SECONDS !== revalidate) throw new Error('revalidate must match FOUNDER_REVALIDATE_SECONDS');

const bebas = localFont({ src: '../fonts/bebas-neue-400.woff2', weight: '400', variable: '--font-bebas', display: 'swap' });

const FOOTER_LINKS = [
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Terms', href: '/legal/terms' },
  { label: 'Creator Terms', href: '/legal/creator-terms' },
  { label: 'Legal notice', href: '/legal/notice' },
  { label: 'Delete account', href: '/delete-account' },
];

export default async function Home() {
  const galaxy = await getFounderGalaxy();
  return (
    <main className={bebas.variable}>
      <header className={film.head}>
        <Link href="/" className={film.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zik4u-logo.svg" alt="" width={28} height={28} />
          Zik4U
        </Link>
        <nav>
          {HOME_TEXTS.doors.map((d) => <Link key={d.href} href={d.href}>{d.label}</Link>)}
        </nav>
      </header>
      <HomeFilm initial={galaxy} />
      <div className={`${styles.root} ${styles.unzoomed} ${film.after}`}>
        <div className={styles.wrap}>
          <figure className={styles.kant}>
            <blockquote>{HOME_TEXTS.kantQuote}</blockquote>
            <figcaption>{HOME_TEXTS.kantSource}</figcaption>
          </figure>
          <section className={styles.section}>
            <div className={styles.label}>{HOME_TEXTS.doorsLabel}</div>
            <h2 className={styles.h2}>{HOME_TEXTS.doorsTitle}</h2>
            <div className={styles.doors}>
              {HOME_TEXTS.doors.map((d) => (
                <Link key={d.href} href={d.href} className={styles.door}>
                  <div><small>{d.label}</small><p>{d.body}</p></div><em>→</em>
                </Link>
              ))}
            </div>
          </section>
          <footer className={styles.footer}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zik4u-logo.svg" alt="Zik4U" width={22} height={22} className={styles.footerLogo} />
            <span>{HOME_TEXTS.footerNote}</span>
            {FOOTER_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </footer>
        </div>
      </div>
    </main>
  );
}
