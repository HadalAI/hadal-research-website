const SECTIONS: [string, string][] = [
  ['What this site collects', 'Nothing. There are no accounts, no sign-in, no cookies set by us, no analytics and no third-party trackers. Every page is readable without identifying yourself.'],
  ['Server logs', 'Our host records standard request metadata — IP address, user agent, path and timestamp — for delivery and abuse prevention. No profiles are built from it and nothing is sold or shared.'],
  ['If you write to us', 'Messages sent by email, GitHub or Discord are kept only as long as needed to answer them. Nothing from a conversation is published without asking first.'],
  ['Research data', 'Published experiments use public model checkpoints and synthetic item sets; they contain no personal data. Raw records are published with each paper so the analysis can be re-run.'],
  ['Changes', 'If this policy changes materially, the date below changes with it.'],
];

export const metadata = { title: 'Privacy' };

export default function PrivacyPage() {
  return (
    <main className="doc-main">
      <div className="site-shell">
        <header className="doc-head">
          <h1 className="doc-title">Privacy Policy</h1>
          <p className="doc-meta">Last updated 9 November 2026</p>
        </header>
        {SECTIONS.map(([title, body]) => (
          <section key={title} className="doc-section">
            <p className="doc-section-label">{title}</p>
            <p className="doc-section-body">{body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
