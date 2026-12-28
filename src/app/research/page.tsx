import Link from 'next/link';
import { PROGRAMS } from '@/lib/lab';

export const metadata = { title: 'Research' };

export default function ResearchPage() {
  return (
    <main className="doc-main">
      <div className="site-shell">
        <header className="doc-head">
          <h1 className="doc-title">
            Four programmes,
            <br />
            and only what has been measured.
          </h1>
          <p className="doc-lede">
            What a model does with position when there is more of it than it can index, what it
            takes for a number to mean what it claims, and what happens to the cache beneath a
            changing prompt.
          </p>
        </header>

        {PROGRAMS.map((p) => (
          <section key={p.slug} id={p.slug} className="doc-section scroll-mt-8">
            <p className="doc-section-label">
              Programme {p.id}
              <br />
              {p.status.toLowerCase()}
            </p>
            <div className="doc-section-body">
              <h2 className="doc-section-heading">{p.title}</h2>
              <p className="doc-section-lede">{p.lead}</p>
              <p>{p.summary}</p>

              <h3 className="mono-label">Approach</h3>
              <ul>
                {p.approach.map((a, j) => (
                  <li key={j}>{a}</li>
                ))}
              </ul>

              {p.outputs?.length ? (
                <p className="doc-links">
                  {p.outputs.map((o) => (
                    <Link key={o.href} href={o.href}>
                      {o.label}
                    </Link>
                  ))}
                </p>
              ) : null}
            </div>
          </section>
        ))}

        <section className="doc-section">
          <p className="doc-section-label">Notes</p>
          <div className="doc-section-body">
            <h2 className="doc-section-heading">How the work is run</h2>
            <ul>
              <li>
                <strong>One variable per experiment.</strong> If two things change, the result is a
                joint effect and is labelled as one.
              </li>
              <li>
                <strong>Margins before data.</strong> The practical margin is written down before the
                run; the method is named pre-specified or post hoc.
              </li>
              <li>
                <strong>Records ship.</strong> Raw records, per-item indicators and a verification
                manifest accompany every result.
              </li>
              <li>
                <strong>Corrections get a log.</strong> Verdicts that change are recorded as changed.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
