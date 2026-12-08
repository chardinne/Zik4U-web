import { FounderSky } from '@/components/home/FounderSky';
import type { SharedSky } from '@/lib/sharedSun';
import styles from './sharedSun.module.css';

// SOLEIL1-b2 (D495 = B, texts Wb1-Wb3 and Wb6 validated 08/12/2026) — the owner's living galaxy
// at the top of the shared card, then the reading of their sun as someone else sees it.
// Pure rendering: the data come from getSharedCard (after the share-key gate).

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

export function SharedSunSection({ sky }: { sky: SharedSky }) {
  const { reading } = sky;
  return (
    <section className={styles.vars} data-testid="shared-sun" style={{ display: 'flex', flexDirection: 'column', marginBottom: 22 }}>
      <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '2px', color: '#A78BFA', textAlign: 'center', marginBottom: 6 }}>{reading.title}</span>
      <FounderSky galaxy={sky.galaxy} visitor={{ label: sky.label, boxClassName: styles.box }} />
      <span style={{ fontSize: 13, color: '#9A9AC8', textAlign: 'center', marginTop: 6 }}>{reading.subtitle}</span>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 4 }}>
        {reading.lines.map((line, i) => (
          <div key={line.key} data-testid="shared-sun-line" style={{ padding: '12px 0', borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontFamily: MONO, fontSize: 10, fontWeight: 600, letterSpacing: '1.6px', color: '#8888BB' }}>{line.label}</div>
            <div style={{ fontSize: 16, marginTop: 3 }}>{line.title}</div>
            {line.detail && <div style={{ fontSize: 13, lineHeight: '18px', color: '#9A9AC8', marginTop: 3 }}>{line.detail}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
