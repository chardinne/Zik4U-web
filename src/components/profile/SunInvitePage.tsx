import { FounderSky } from '@/components/home/FounderSky';
import { WaitlistForm, WaitlistLink } from '@/components/waitlist/WaitlistForm';
import { appInviteLink, SUN_INVITE_PAGE_TEXTS, type SunInvitePage as Page } from '@/lib/sunInvite';
import styles from './sharedSun.module.css';

// SOLEIL1-e2 (Te16, Te18; D508, D511 = A) — the invitation page. Pure rendering: the data come
// from getSunInvite (the link checked by the server, the sun only when the inviter's card is public).

const MAIN: React.CSSProperties = {
  minHeight: '100vh', backgroundColor: '#0A0A1A', color: '#F0F0FF', fontFamily: 'Inter, system-ui, sans-serif',
  display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 16px 48px',
};

export function SunInvitePage({ page }: { page: Page }) {
  if (page.state === 'invalid') {
    return (
      <main style={MAIN} data-testid="sun-invite-invalid">
        <div style={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, marginTop: 40 }}>
          <p style={{ textAlign: 'center', fontSize: 18, fontWeight: 700, margin: 0 }}>{SUN_INVITE_PAGE_TEXTS.invalid}</p>
          <WaitlistForm defaultRole="listener" />
        </div>
      </main>
    );
  }
  return (
    <main style={MAIN} data-testid="sun-invite">
      <div style={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1 style={{ textAlign: 'center', fontSize: 22, lineHeight: '28px', fontWeight: 700, margin: '8px 0 0' }} data-testid="sun-invite-title">
          {SUN_INVITE_PAGE_TEXTS.title(page.username)}
        </h1>
        {page.sky && (
          <div className={styles.vars} style={{ width: '100%', marginTop: 12 }} data-testid="sun-invite-sky">
            <FounderSky galaxy={page.sky.galaxy} visitor={{ label: page.sky.label, boxClassName: styles.box }} />
          </div>
        )}
        <p style={{ textAlign: 'center', fontSize: 15, lineHeight: '22px', color: 'rgba(240,240,255,0.72)', margin: page.sky ? '4px 0 0' : '16px 0 0' }}>
          {SUN_INVITE_PAGE_TEXTS.body}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 24, width: '100%' }}>
          <WaitlistLink />
          <a href={appInviteLink(page.token)} data-testid="sun-invite-open"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 46, padding: '12px 22px', lineHeight: '20px', boxSizing: 'border-box', borderRadius: 12,
              fontWeight: 700, fontSize: 15, textDecoration: 'none', color: '#F0F0FF', border: '1px solid rgba(155,123,255,0.45)', textAlign: 'center' }}>
            {SUN_INVITE_PAGE_TEXTS.open}
          </a>
        </div>
        <div style={{ width: '100%', marginTop: 32, display: 'flex', justifyContent: 'center' }}>
          <WaitlistForm defaultRole="listener" />
        </div>
      </div>
    </main>
  );
}
