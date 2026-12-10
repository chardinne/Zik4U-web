import { cache } from 'react';
import type { Metadata } from 'next';
import { getSunInvite, SUN_INVITE_PAGE_TEXTS } from '@/lib/sunInvite';
import { SunInvitePage } from '@/components/profile/SunInvitePage';

// SOLEIL1-e2 (D508, D509, D511 = A) — zik4u.com/sun/<link>, the page of a personal invitation.
// Never indexed; the link never leaves through the Referer header.

interface Props {
  params: Promise<{ token: string }>;
}

export const dynamic = 'force-dynamic';

// One server read per request (metadata and page).
const readInvite = cache(getSunInvite);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const page = await readInvite(token);
  const title = page.state === 'valid' ? SUN_INVITE_PAGE_TEXTS.title(page.username) : SUN_INVITE_PAGE_TEXTS.invalid;
  return {
    title,
    description: page.state === 'valid' ? SUN_INVITE_PAGE_TEXTS.body : undefined,
    robots: { index: false, follow: false },
    referrer: 'no-referrer',
    openGraph: { title, description: page.state === 'valid' ? SUN_INVITE_PAGE_TEXTS.body : undefined },
  };
}

export default async function SunInviteRoute({ params }: Props) {
  const { token } = await params;
  return <SunInvitePage page={await readInvite(token)} />;
}
