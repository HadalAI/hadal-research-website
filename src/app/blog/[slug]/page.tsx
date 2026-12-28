import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { POSTS, postBySlug } from '@/lib/posts';
import { formatDate } from '@/lib/format';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return { title: 'Not found' };
  return { title: post.title, description: post.summary };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  return (
    <main className="doc-main">
      <div className="site-shell">
        <header className="doc-head">
          <Link href="/blog" className="doc-back">
            Notes
          </Link>
          <h1 className="doc-title compact">{post.title}</h1>
          <p className="doc-meta">
            <span>{post.authors}</span>
            <span>{formatDate(post.date)}</span>
            <span>{post.kind === 'PAPER' ? 'Paper' : 'Lab note'}, {post.readingTime}</span>
          </p>
          <p className="doc-meta">{post.tags.join(', ')}</p>
          {post.links.length > 0 && (
            <p className="doc-links">
              {post.links.slice(0, 2).map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noreferrer' : undefined}
                >
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </header>

        <article className="doc-article">{post.body}</article>

        {post.links.length > 0 && (
          <section className="doc-section">
            <p className="doc-section-label">Sources</p>
            <div className="doc-section-body">
              <ul>
                {post.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="doc-section">
          <p className="doc-section-label">Status</p>
          <p className="doc-section-body">
            {post.kind === 'PAPER'
              ? 'Unpublished manuscript. Not peer reviewed; no priority claim is made.'
              : 'Lab note. Describes the conditions a result was produced under, not a new claim.'}
          </p>
        </section>
      </div>
    </main>
  );
}
