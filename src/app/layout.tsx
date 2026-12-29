import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/navigation';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './fonts.css';
import './globals.css';
import './pages.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hadal.run'),
  title: { default: 'Hadal — terminal coding agent', template: '%s — Hadal' },
  description:
    'Hadal is a fast, local-first TUI coding agent in Rust. Tools, MCP, skills, memory and one-line install in a single terminal binary.',
  openGraph: {
    type: 'website',
    siteName: 'Hadal',
    url: '/',
    title: 'Hadal — terminal coding agent',
    description:
      'Any subscription. Any model. One lean Rust terminal coding agent.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <div className="puffer-backdrop" aria-hidden="true">
          <img src="/pufferfish.svg" alt="" width={390} height={340} />
        </div>
        <div className="site-shell">
          <header className="site-head">
            <Link href="/" className="wordmark">
              Hadal
              <span className="wordmark-version">v0.3.1</span>
            </Link>
            <Navigation />
          </header>
        </div>

        <div className="site-main">{children}</div>

        <footer className="site-foot">
          <div className="site-shell foot-row">
            <span>© {new Date().getFullYear()} Hadal. A single Rust binary for your terminal.</span>
            <span className="foot-links">
              <a href="https://github.com/okyssta/hadal" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <Link href="/publications">Publications</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
