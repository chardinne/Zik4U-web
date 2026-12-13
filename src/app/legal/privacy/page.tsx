import { generatePageMetadata } from '@/lib/seo';
import { LegalPage, Section, P, Strong, List, Table, Mail, A } from '@/components/legal/LegalPage';

// COMPLY1c — Privacy Policy rewritten to say what Zik4U does (texts validated by Bertrand
// on 16/10/2026, claude/COMPLY1c-TEXTES.md v2.1; long dashes replaced per the site rule).
// Guard: src/__tests__/comply1c-site.test.ts.

export const metadata = generatePageMetadata(
  'Privacy Policy',
  'How Zik4U collects, uses and protects your personal data, and the choices you have.',
  '/legal/privacy',
);

const LAST_UPDATED = 'December 12, 2026';
const PRIVACY = 'privacy@zik4u.com';

export default function PrivacyPolicyPage() {
  return (
    <LegalPage crumb="Privacy Policy" title="Privacy Policy" lastUpdated={LAST_UPDATED} current="privacy" altHref="/fr/legal/privacy">
      <Section title="1. Who we are">
        <P>
          Zik4U is a music social app and website (the &ldquo;Service&rdquo;). The person responsible for your data
          (the &ldquo;controller&rdquo;) is <Strong>Bertrand Chardinne, founder, acting for Zik4U, a French simplified
          joint-stock company (SAS) in formation</Strong>. Once the company is registered, it will take over this role
          and we will update this page.
        </P>
        <P>
          Contact for anything about your data: <Mail to={PRIVACY} />.
        </P>
      </Section>

      <Section title="2. The short version">
        <List
          items={[
            'Zik4U builds your music identity from what you really listen to.',
            'On Android, it reads only the "now playing" notifications of music apps, never your messages or other notifications.',
            'Your listening mood profile is on by default if you are 18 or older, and off unless you turn it on if you are 16 or 17. You can turn it off at any time; turning it off deletes it.',
            'Your listening moods are never shared with anyone. Your listener archetype is shown on your Music DNA card.',
            'Music research is off unless you turn it on. Partners only ever receive trends computed over 100 people or more, never you.',
            'We do not sell your personal data. We do not show ads. We do not use advertising identifiers.',
            'Our database is hosted in the United States. Section 10 explains how your data is protected there.',
            'You can download or delete your data at any time from the app.',
          ]}
        />
      </Section>

      <Section title="3. Data we collect">
        <P>
          <Strong>Account.</Strong> Email address, password (stored by our authentication provider in hashed form),
          username, display name, profile photo, bio, and the sign-in method you use (email, Google or Apple). Your
          age group (16 or 17, or 18 and older), and, if you give it, your confirmation that you are 18 or older for Music
          Match and music research. A record
          of each choice you make about your data (what you chose, when, which version of our terms, and where in the
          app). If you add them in Edit profile: your location (shown only to you), your usernames on other networks
          offered in the app (for example Instagram, TikTok, X, Snapchat or Facebook) and, if you are 18 or older, your relationship
          status (single or in a relationship). All three are optional, and you can remove them at any time.
        </P>
        <P>
          <Strong>Profile photo.</Strong> If you choose one, we keep only a square copy, without the information your
          phone attaches to pictures (such as where it was taken). It is stored privately and shown through temporary
          links. When you change or remove it, the previous photo is deleted. We may remove a photo that breaks our
          Terms; we then tell you why by email.
        </P>
        <P>
          <Strong>Accounts you block.</Strong> The list of members you have blocked. It is used only to keep you apart,
          is never shown to them, and is deleted when you unblock them or delete your account.
        </P>
        <P>
          <Strong>Listening (capture).</Strong> On Android, if you grant Zik4U notification access, the app reads the
          playback notifications of a fixed list of music apps and keeps: track title, artist, album, duration, how
          long you actually listened, time played, the app you listened in, a coded fingerprint of the track&apos;s ID
          in that app when the app provides one (never the ID itself), and a link to the cover art. How long you
          listened tells a real listen from a track skipped or left running; the fingerprint tells two versions of a
          track apart. Other members never see either. It ignores every other notification. Videos from channels
          that are not music (news, talks, ads) are not kept: a list we maintain, and the channels you remove
          yourself with &quot;Not music&quot;. You can
          revoke notification access at any time in your phone settings; capture then stops. Listens made in private
          mode are marked private.
        </P>
        <P>
          <Strong>What you create and share.</Strong> Posts, comments, reactions, playlists, follows, direct messages,
          and reports you send to us.
        </P>
        <P>
          <Strong>Listening mood profile</Strong> (see section 5). Computed every night from your listening of the
          previous day: a dominant listening mood, worked out from when and how you listened (time of day, how many
          different artists, repeats), not from the music itself or how you feel; a daily listening score (variety,
          repetition, regularity); the hours you listen at; how many posts and likes you made that day; and your top
          artists. A listener archetype is derived from your listening habits over the last 30 days.
        </P>
        <P>
          <Strong>Skipped tracks.</Strong> If your emotional mirror is on, Zik4U also records the tracks you start
          and then leave after at least 10 seconds, before they count as a listen (title, artist, the app, when you
          started it, how long you listened, and whether you moved to another track or closed the player). They are
          never shown or counted as listens. They help describe how you listen.
        </P>
        <P>
          <Strong>Emotional mirror</Strong> (see section 5), only if you turn it on: the emotions you give to tracks (and
          when), your weekly mirror, and how you answered (time taken, how long after listening).
        </P>
        <P>
          <Strong>Music Match</Strong> (see section 6) and <Strong>music research</Strong> (see section 7), only if you
          turn them on.
        </P>
        <P>
          <Strong>Purchases (when subscriptions open).</Strong> Subscriptions are bought through the Apple App Store or
          Google Play. We receive the product, its status and dates, and a store transaction reference, never your card
          details. Our purchase-management provider, RevenueCat, processes these receipts.
        </P>
        <P>
          <Strong>Creator payouts (when payouts open).</Strong> If you are a creator, our payout provider, Trolley,
          collects the identity, tax and bank information required to pay you. Because French law requires us to report
          creators&apos; earnings to the French tax authority (EU rules known as DAC7), Trolley also passes to us your
          name, address, date of birth, tax identification number, country of tax residence, VAT status and number,
          business status, and the account to which your payouts are sent. We also keep the invoices issued on your
          behalf.
        </P>
        <P>
          <Strong>Device and technical data.</Strong> Push notification token, device model, operating system, app version, and signals that show whether capture is working. Crash and error reports (the error, your device model, operating system and app version) through Sentry; these reports are not linked to your account. Our hosting providers process IP addresses in their technical logs. Our sign-in system also keeps the IP address and the name of the app or browser of each signed-in session to protect your account; this record is deleted when you sign out, when you delete your account, or after 12 months without using the app on that device. We also keep a log of the sign-ins, sign-outs and password or email changes on your account (date, IP address, app or browser) for one year, to protect your account and investigate misuse; it is deleted with your account.
        </P>
        <P>
          <Strong>App opens.</Strong> When you open the app, our server notes the date of your last visit (one date,
          replaced each day). We use it only to count how many members use Zik4U each day, as totals that name no one,
          and to apply the 3-year inactivity rule. It is never used to send you notifications, never combined with other
          data and never shared.
        </P>
        <P>
          <Strong>Analytics, only if you agree.</Strong> If you accept analytics, we record how you use the app.
          Firebase Analytics receives usage events linked to a pseudonymous identifier (a short code derived from your
          account, never your name or email). Our own database keeps how you interact with the music on profiles: the
          track you tap, preview or play, how long a preview stays open, and whose profile you were on. These records
          are deleted after 13 months. Analytics is off unless you accept. You can turn it off anytime in Settings,
          which stops recording and deletes these records.
        </P>
        <P>
          <Strong>Website.</Strong> If you join a waitlist on zik4u.com: your email address, the profile you pick
          (listener, creator or fan), and for creators your artist name. The website has no account login, no analytics
          and no advertising cookies (section 13).
        </P>
        <P>
          <Strong>Messages to us.</Strong> Emails you send to support or privacy.
        </P>
      </Section>

      <Section title="4. Why we use your data, and our legal basis (EU/EEA and UK)">
        <Table
          head={['Purpose', 'Data', 'Legal basis']}
          rows={[
            ['Run your account and the Service: capture, profile, feed, followers, messages, creator subscriptions', 'Account, listening, content, purchases', 'Performance of our contract with you'],
            ['Telling real listens apart and recognizing the exact track you played', "How long you listened, coded fingerprint of the track's ID", 'Legitimate interest: making sure listens counted on Zik4U, and paid to creators, are real, and recognizing the exact version you played. You can object by writing to us.'],
            ['Listening mood profile and listener archetype', 'Listening, listening mood profile', '18 and older: legitimate interest (personalizing your music identity, which is the purpose of Zik4U); you can object at any time by turning it off. 16 or 17: your consent (you turn it on)'],
            ['Emotional mirror and your answers', 'Listening, skipped tracks, your answers', 'Your explicit consent (you turn it on)'],
            ['Music Match', 'Listening, Music Match setting, 18+ confirmation', 'Your consent (you turn it on)'],
            ['Music research reports', 'See section 7', 'Your consent (off by default)'],
            ['Analytics', 'Usage events', 'Your consent'],
            ['Counting how many members use Zik4U each day; the 3-year inactivity rule', 'Date of your last visit', 'Legitimate interest: knowing how many people use Zik4U and deleting inactive accounts'],
            ['Notifications you allowed', 'Push token', "Performance of contract; your phone's permission"],
            ['Safety, moderation, fraud and abuse prevention, crash reports, service security', 'Content, reports, technical data', 'Legitimate interest: keeping Zik4U safe and working'],
            ['Keeping the record French law requires of hosting services', 'Username, email address, account creation date, identifier, date and IP address of each post, comment or message you published', 'Legal obligation (French law on confidence in the digital economy, LCEN)'],
            ["Reporting creators' earnings to the tax authority (DAC7) and issuing invoices on their behalf", 'Creator identity, tax and payout information, invoices', 'Legal obligation'],
            ['Paying creators, accounting and tax', 'Purchases, payouts', 'Legal obligation; performance of contract'],
            ['Showing the links to your other networks and your relationship status on your profile', 'Usernames on other networks, relationship status', 'Performance of our contract with you: you choose to add them, and you can remove them at any time'],
            ['Waitlists', 'Email, profile picked, artist name', 'Your consent (you sign up)'],
          ]}
        />
        <P>
          We do not make decisions about you based solely on automated processing that have legal or similarly
          significant effects on you.
        </P>
      </Section>

      <Section id="emotional-profile" title="5. Your listening moods and your emotional mirror">
        <P>
          <Strong>Your listening mood profile.</Strong> Every night, Zik4U sorts the listens of the day before into
          listening moods (for example Late Night, Explorer or Deep Focus) based on when and how you listened, and
          derives a listener archetype from your last 30 days. Your archetype is shown on your Music DNA card; your
          listening moods are never shared with anyone. If you are 18 or older it is on by default (legitimate interest:
          your music identity is what Zik4U is for); if you are 16 or 17 it stays off unless you turn it on. Turning it
          off deletes your archetype and the moods behind it.
        </P>
        <P>
          <Strong>Your emotional mirror (18 and older, only if you turn it on).</Strong> Zik4U describes each track by
          the emotions it usually carries (for example Nostalgia, Melancholy or Joy), worked out from the track itself:
          its sound and what it is about. Zik4U never uses your voice, your face or any body signal. With your
          permission, Zik4U uses these descriptions, your listens and your skipped tracks to show you a private weekly
          mirror, and invites you, at most once a week, to say how a few tracks felt to you. Your answers are private,
          dated, and can be changed or deleted one by one. Other members only see, for a track answered by 20 or more
          different people, its most frequent emotion, with no names and no numbers.
        </P>
        <P>
          <Strong>What it is not.</Strong> It reflects music, not your health. Zik4U makes no health or mental-health
          assessment, does not use it for advertising, and never alerts you about how you feel.
        </P>
        <P>
          <Strong>Your choice.</Strong> Your emotional mirror is based on your explicit consent, given when you turn it
          on. Turn it off anytime in <Strong>Settings › Privacy › Emotional mirror</Strong>: your mirror, your answers
          and your skipped tracks are deleted, and trends shown to others are recalculated without your answers.
        </P>
      </Section>

      <Section id="music-match" title="6. Music Match">
        <List
          items={[
            'Music Match lets adults discover people with compatible music tastes. It is off unless you turn it on, and requires you to confirm you are 18 or older.',
            'It compares listening only: artists you have in common and the same track played at the same time. It does not use your moods, your photo, your location, or your relationship status.',
            'You are visible only to other members who turned Music Match on.',
            <>
              Turn it off anytime in <Strong>Settings › Privacy › Music Match</Strong>: you disappear from all results
              immediately.
            </>,
            'Blocking someone removes them from your results and prevents any contact.',
          ]}
        />
      </Section>

      <Section id="research" title="7. Music research">
        <P>
          <Strong>Off unless you turn it on.</Strong> Zik4U works exactly the same either way. Only members who
          confirmed they are 18 or older can turn it on.
        </P>
        <P>
          <Strong>What we use.</Strong> The songs you play after you turn it on, when you play them, the listening
          patterns derived from when and how you play them (for example late at night, on repeat, or exploring new
          artists), and your archetype. Never listens made in private mode. Never your listening patterns or archetype
          if your listening mood profile is off.
        </P>
        <P>
          <Strong>What partners receive.</Strong> Weekly trends (for example, how many listeners an artist had, or at
          what times of day and in which listening patterns people listened) computed only over groups of <Strong>100 people or more</Strong>, with statistical
          noise added and figures rounded. Never your name, your profile, your songs, or any data about you as an
          individual. Partners must contractually commit never to try to re-identify anyone.
        </P>
        <P>
          <Strong>Who receives them.</Strong> Music companies (labels, publishers) and, later, AI research
          organizations. Zik4U may be paid for these reports.
        </P>
        <P>
          <Strong>Your choice.</Strong> Turn it off anytime in <Strong>Settings › Privacy › Music research</Strong>:
          your data leaves all future reports. Reports already delivered cannot be changed, but they hold no data about
          you as an individual. Every report we produce is logged.
        </P>
      </Section>

      <Section id="public-profile" title="8. What other people can see">
        <P>
          <Strong>What anyone can see.</Strong> Your display name, avatar and bio are public. Anyone, including
          visitors without a Zik4U account, can see them on your profile page. If you are a creator, your subscription
          tiers and prices are also public.
        </P>
        <P>
          <Strong>Links to your other networks and relationship status.</Strong> If you add them, they are shown on your
          profile in the app to signed-in members only, never to visitors without an account and never on our website.
          On a private account, only followers you have approved see them. Your relationship status is shown only if you
          are 18 or older. Tapping one of your links opens that network, whose own privacy policy then applies.
        </P>
        <P>
          <Strong>Search engines and AI assistants.</Strong> This minimal public profile (name, avatar, bio) may be
          indexed by search engines such as Google and read by AI assistants and their crawlers (for example ChatGPT,
          Claude, Gemini or Perplexity). If your account is set to private, your profile is excluded from our sitemap
          and marked so that search engines and AI crawlers do not index it.
        </P>
        <P>
          <Strong>What stays protected.</Strong> Your listening history, top artists and tracks, music signature,
          listener archetype, activity and compatibility scores are never shown to visitors without an account. On a
          private account, they are visible only to followers you have approved. On a creator&apos;s &ldquo;subscribers
          only&rdquo; profile, they are visible only to active subscribers.
        </P>
        <P>
          <Strong>Links you share.</Strong> When you share your profile card from the app, the link shows your full
          card to anyone who opens it, even if your account is private. You choose to share it. Shared cards are marked
          so that search engines and AI crawlers do not index them. The card stays up to date with your activity. You
          can revoke all links you have shared at any time in the app&apos;s privacy settings; revoked links then show
          only your minimal public profile.
        </P>
        <P>
          <Strong>Creator content.</Strong> Sharing a creator card never gives access to exclusive posts, drops or
          listening rooms, which remain reserved for subscribers.
        </P>
      </Section>

      <Section id="providers" title="9. Who processes your data for us">
        <P>
          We never sell your personal data. We share it only with the providers below, which process it on our
          instructions (Expo also has a limited use of its own, described below), and with the app stores as
          independent companies.
        </P>
        <Table
          head={['Provider', 'What for', 'Where']}
          rows={[
            ['Supabase', 'Database, sign-in, storage, server functions', 'United States (Virginia)'],
            ['Vercel', 'Website hosting', 'United States and global network'],
            ['Expo', 'Delivery of push notifications', 'United States'],
            ['Google Firebase', 'Push notification transport; analytics if you accept', 'United States'],
            ['Google / Apple', 'Sign-in, if you choose it', 'United States'],
            ['Sentry', 'Crash and error reports', 'United States'],
            ['Resend', 'Account emails (confirmation, password reset)', 'United States'],
            ['RevenueCat', 'Purchase receipts (when subscriptions open)', 'United States'],
            ['Apple App Store / Google Play', 'Payments, as independent controllers', 'Their own terms'],
            ['Trolley', 'Creator payouts and tax verification (when payouts open)', 'Canada'],
          ]}
        />
        <P>
          Expo also uses technical information about your device, such as its IP address, for its own aggregate
          statistics, as an independent controller under its own privacy policy (expo.dev/privacy).
        </P>
        <P>
          For creators who are paid, we send the information required by law to the French tax authority (DGFiP),
          which may share it with the tax authority of the country where they live.
        </P>
        <P>
          We may also disclose data when the law requires it, to protect people&apos;s safety, or to a successor if
          Zik4U&apos;s business is transferred (we would tell you first).
        </P>
      </Section>

      <Section id="transfers" title="10. International transfers">
        <P>
          Our main database is hosted in the United States, and several providers above are based there. When your data
          leaves the European Economic Area or the UK, it is protected by the European Commission&apos;s Standard
          Contractual Clauses included in our providers&apos; data processing agreements, and, where a provider is
          certified, by the EU–U.S. Data Privacy Framework. You can ask us for a copy of these safeguards at{' '}
          <Mail to={PRIVACY} />.
        </P>
      </Section>

      <Section id="retention" title="11. How long we keep your data">
        <List
          items={[
            <><Strong>Account and everything attached to it</Strong> (listening, content, messages, listening mood profile, settings): as long as your account exists.</>,
            <><Strong>When you delete your account</Strong>: it is erased from our live database immediately, except a minimal record that French law requires hosting services to keep for one year, so that the author of published content can be identified at a judge&apos;s request: your username, email address, account creation date, and the identifier, date and IP address of each post, comment or message you published (never their content, and none of your listening). This record is locked, used only to answer a legal request, and deleted after one year. Residual copies in backups and our providers&apos; technical logs disappear within 30 days.</>,
            <><Strong>Listening mood profile</Strong>: your daily listening moods are kept for 13 months, then deleted automatically; everything is deleted immediately when you turn it off.</>,
            <><Strong>Emotional mirror</Strong>: your answers and mirror are kept while it is on; everything is deleted immediately when you turn it off.</>,
            <><Strong>Skipped tracks</Strong>: kept for 90 days, then only counted per track without anyone&apos;s identity; deleted immediately when you turn off your emotional mirror.</>,
            <><Strong>Inactive accounts</Strong>: deleted after 3 years without any activity. We email you 30 days before, so you can keep your account by opening the app.</>,
            <><Strong>Sign-in sessions</Strong>: closed and deleted after 12 months without use.</>,
            <><Strong>Sign-in log</Strong>: 1 year, deleted with your account.</>,
            <><Strong>Technical logs we keep</Strong> (for example the health checks of the service): 1 year. <Strong>Records of actions taken in our administration tool</Strong>: 3 years, for security.</>,
            <><Strong>Crash and error reports</Strong>: up to 90 days.</>,
            <><Strong>Purchase, payout, invoice and tax reporting records</Strong>: kept as long as tax and accounting law requires (up to 10 years in France).</>,
            <><Strong>Waitlists</Strong>: until we invite you at launch, and at most 24 months, or earlier if you ask us.</>,
            <><Strong>Daily totals of app opens</Strong>: 25 months. <Strong>The date of your last visit</Strong>: until your account is deleted.</>,
            <><Strong>Usage analytics</Strong> (only if you accept): the records in our database are kept 13 months and deleted at once when you turn analytics off; events already sent to Google Analytics are kept 2 months by Google.</>,
            <><Strong>Emails to support</Strong>: up to 3 years after our last exchange.</>,
            <><Strong>Research reports</Strong>: contain no personal data.</>,
          ]}
        />
      </Section>

      <Section id="rights" title="12. Your rights">
        <P>
          <Strong>Everyone.</Strong> Wherever you live, you can:
        </P>
        <List
          items={[
            <><Strong>Download your data</Strong> in <Strong>Settings › My Data (GDPR / CCPA)</Strong>.</>,
            <><Strong>Delete your account</Strong> in <Strong>Settings › Delete account</Strong>, or from the web at <A href="/delete-account">zik4u.com/delete-account</A>.</>,
            <><Strong>Turn off</Strong> your listening mood profile, Music Match, music research, analytics and notifications at any time.</>,
            <><Strong>Correct</Strong> your profile information in the app.</>,
            <><Strong>Ask us</Strong> anything at <Mail to={PRIVACY} />. We answer within one month.</>,
          ]}
        />
        <P>
          <Strong>EU/EEA and UK.</Strong> You also have the rights of access, rectification, erasure, restriction,
          portability, objection (including to the listening mood profile, by turning it off), and to withdraw your
          consent to your emotional mirror at any time; and to withdraw consent at any time without affecting what was
          done before. You can complain to the French data protection authority,
          the <Strong>CNIL</Strong> (<A href="https://www.cnil.fr">www.cnil.fr</A>), or to the authority of the country
          where you live.
        </P>
        <P>
          <Strong>California and other U.S. states.</Strong> You have the right to know what personal information we
          collect, use and disclose; to access, correct and delete it; and not to be discriminated against for
          exercising these rights. <Strong>We do not sell or share your personal information</Strong> for
          cross-context behavioral advertising, and we do not use sensitive personal information to infer
          characteristics about you beyond providing the Service. Research reports contain only de-identified,
          aggregated information. If your browser sends a Global Privacy Control signal, we treat it as a request to
          opt out of sale or sharing. You may use an authorized agent; we will verify the request. If we decline a
          request, you can appeal by replying to our answer.
        </P>
      </Section>

      <Section id="cookies" title="13. Cookies and similar technologies">
        <P>
          <Strong>Website.</Strong> zik4u.com uses no advertising or analytics cookies and has no login. If your
          browser sends a Global Privacy Control signal, we set one technical cookie to remember it. No cookie banner is
          needed because no cookie requires your consent.
        </P>
        <P>
          <Strong>App.</Strong> The app does not use advertising identifiers. Analytics (Firebase) run only if you accept them.
        </P>
      </Section>

      <Section id="age" title="14. Age">
        <P>
          Zik4U is for people <Strong>16 and older</Strong>. Music Match and music research are for people{' '}
          <Strong>18 and older</Strong>. Age is declared by you; we do not verify identity documents. If we learn that
          an account belongs to someone under 16, we delete it. To report one, write to <Mail to={PRIVACY} />. If you tell
          us you are 16 or 17, your listening mood profile stays off unless you turn it on.
        </P>
      </Section>

      <Section id="security" title="15. Security">
        <P>
          Data is encrypted in transit (TLS) and at rest by our hosting provider. Access rules in the database restrict
          each member to the data they are allowed to see. Administrative access requires a physical security key. If
          a data breach is likely to put your rights at risk, we notify the CNIL within 72 hours and tell you without
          undue delay when the risk is high.
        </P>
      </Section>

      <Section id="changes" title="16. Changes to this policy">
        <P>
          When we change this policy, we update the date at the top. When a change matters, the app shows it to you
          before it applies.
        </P>
      </Section>

      <Section id="prospects" title="17. Professionals we contact (prospects)">
        <P>
          This section is for you if Zik4U wrote to you, or may write to you, in your professional capacity (label,
          artist management, booking agency, artist, curator or community leader).
        </P>
        <List
          items={[
            <><Strong>Who is responsible.</Strong> Bertrand Chardinne, founder, acting for Zik4U, a French simplified joint-stock company (SAS) in formation. Contact: <Mail to={PRIVACY} />.</>,
            <><Strong>What we keep.</Strong> Your name, role and organization; the professional email address published on your own website or your organization&apos;s; your country and language; the page where we found it and the date; short notes on your public professional activity (for example a recent release, a tour, or a public figure such as the number of your paid members), used only to make our message relevant to you; and our exchanges with you. We never keep personal or private addresses. The only contact detail we may take from LinkedIn is the professional email address you share with your connections; we collect nothing from Instagram or other social networks.</>,
            <><Strong>Where it comes from.</Strong> Public pages published by you or your organization. We may also know you as one of our founder&apos;s LinkedIn connections; in that case we may write once to the professional email address you share with your connections. Our first message tells you which page, or that we know you through LinkedIn.</>,
            <><Strong>Why, and on what legal basis.</Strong> To introduce Zik4U and offer you a professional relationship (founding creator profile, label partnership, or a conversation with the founder). Our legal basis is our legitimate interest in reaching the music professionals our service is built for (GDPR art. 6(1)(f)). Each message is read and sent by a person, never automatically. We rank the people we may contact by how relevant Zik4U is to their work; this ranking has no legal or similarly significant effect on you.</>,
            <><Strong>Who processes it for us.</Strong> Supabase (database, European Union), Google (Gmail, United States), Anthropic (AI assistant that helps us research public information and draft messages, United States), Hostinger (email sending). Transfers outside the EEA and the UK are covered by the safeguards described in section 10. We never sell or share your data.</>,
            <><Strong>How long.</Strong> If you do not reply, or reply that you are not interested, we delete your details 12 months after our last message. If you object, we delete them at once and keep only your email address on a do-not-contact list, so that we never write to you again.</>,
            <><Strong>Your rights.</Strong> <Strong>You can object at any time, without giving a reason: reply &ldquo;no&rdquo; to our message or write to <Mail to={PRIVACY} />.</Strong> You can also ask for access, correction or deletion, and complain to the CNIL (<A href="https://www.cnil.fr">www.cnil.fr</A>) or to your local authority.</>,
          ]}
        />
      </Section>

      <Section id="contact" title="18. Contact">
        <P>
          <Mail to={PRIVACY} />: Bertrand Chardinne, for Zik4U (French SAS in formation).
        </P>
      </Section>
    </LegalPage>
  );
}
