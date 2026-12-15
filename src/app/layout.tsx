import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/navigation';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hadal.run'),
  title: { default: 'Hadal — terminal coding agent', template: '%s — Hadal' },
  description:
    'Hadal is a fast, local-first TUI coding agent in Rust. 313 providers, 3,544 models, tools, MCP, skills, memory and one-line install in a single terminal binary.',
  openGraph: {
    type: 'website',
    siteName: 'Hadal',
    url: '/',
    title: 'Hadal — terminal coding agent',
    description:
      'Any subscription. Any model. One lean Rust terminal coding agent with 313 providers and 3,544 models.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="sheet">
          <header className="site-head">
            <Link href="/" className="wordmark">Hadal</Link>
            <Navigation />
          </header>
        </div>

        {children}

        <div className="sheet">
          <footer className="site-foot">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span>© {new Date().getFullYear()} Hadal</span>
              <span className="flex flex-wrap gap-4">
                <a href="https://github.com/okyssta/hadal" target="_blank" rel="noreferrer">GitHub</a>
                <Link href="/publications">Publications</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
