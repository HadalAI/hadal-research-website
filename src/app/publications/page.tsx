import Link from 'next/link';
import { PUBLICATIONS } from '@/lib/lab';
import CopyCitation from '@/components/copy-citation';
import { formatDate } from '@/lib/format';

export const metadata = { title: 'Publications' };

function plainLabel(value: string) {
  const text = value.replace(/\s*·\s*/g, ', ').toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function PublicationsPage() {
  return (
    <main className="doc-main">
      <div className="site-shell">
        <header className="doc-head">
          <h1 className="doc-title">Publications</h1>
          <p className="doc-lede">
            Every entry carries its records and the analysis code that produced its numbers.
            Preprints are labelled as preprints.
          </p>
        </header>

        {PUBLICATIONS.map((pub) => (
          <article key={pub.slug} className="doc-entry">
            <div className="doc-entry-aside">
              <span>{formatDate(pub.date)}</span>
              <span>
                {pub.version}, {plainLabel(pub.venue)}
              </span>
            </div>
            <div>
              <h2 className="doc-entry-title">
                <Link href={`/blog/${pub.slug}`}>{pub.title}</Link>
              </h2>
              <p className="doc-meta">{pub.authors}</p>
              <p className="doc-summary">{pub.abstract}</p>
              <p className="doc-links">
                {pub.links.map((l) =>
                  l.external ? (
                    <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  ) : (
                    <Link key={l.label} href={l.href}>
                      {l.label}
                    </Link>
                  )
                )}
                <CopyCitation bibtex={pub.bibtex} />
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
