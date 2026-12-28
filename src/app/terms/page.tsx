const SECTIONS: [string, string][] = [
  ['1. What this site is', 'The public website for Hadal, an upcoming AI agent, alongside archived research papers, notes and model documentation. It is not a service, an account system or a marketplace.'],
  ['2. Research status', 'Papers published here are preprints unless marked otherwise. They are not peer reviewed, they may be corrected, and no priority claim is made. Where a correction changes a verdict, the correction log is published alongside it.'],
  ['3. Licensing', 'Site source code is Apache-2.0. Paper code is MIT. Paper text, documentation and data are CC BY 4.0. Attribution should follow the citation metadata shipped with each paper.'],
  ['4. No warranty', 'Content is provided “as is”, without warranty of any kind. Results describe the conditions recorded in each paper and should not be assumed to transfer to other models, hardware or prompts.'],
  ['5. Limitation of liability', 'To the maximum extent permitted by law, Hadal and its authors are not liable for any indirect or consequential loss arising from use of this site or from reliance on a published result.'],
  ['6. Contact', 'Questions about a result are best raised as an issue on the repository that ships its records.'],
];

export const metadata = { title: 'Terms' };

export default function TermsPage() {
  return (
    <main className="doc-main">
      <div className="site-shell">
        <header className="doc-head">
          <h1 className="doc-title">Terms of Use</h1>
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
