import Link from 'next/link';
import { sortedPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

export const metadata = { title: 'Notes' };

function plainKind(kind: string) {
  const text = kind.toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function BlogIndex() {
  const posts = sortedPosts();
  return (
    <main className="doc-main">
      <div className="site-shell">
        <header className="doc-head">
          <h1 className="doc-title">Notes</h1>
          <p className="doc-lede">
            Papers, and the method around them. Written when there is something to record, not on
            a schedule.
          </p>
        </header>

        {posts.map((p) => (
          <article key={p.slug} className="doc-entry">
            <div className="doc-entry-aside">
              <span>{formatDate(p.date)}</span>
              <span>{plainKind(p.kind)}, {p.readingTime}</span>
            </div>
            <div>
              <h2 className="doc-entry-title">
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="doc-summary">{p.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
