'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/models/qori-1', label: 'Qori 1' },
  { href: '/models/qori-ocr', label: 'Qori-OCR' },
  { href: '/publications', label: 'Publications' },
  { href: '/research', label: 'Research' },
  { href: '/blog', label: 'Notes' },
];

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Site">
      {links.map((l) => {
        const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
        return (
          <Link
            key={l.href}
            href={l.href}
            className="nav-link"
            aria-current={active ? 'page' : undefined}
          >
            {l.label}
          </Link>
        );
      })}
      <a
        href="https://github.com/okyssta/hadal"
        target="_blank"
        rel="noreferrer"
        className="nav-link"
      >
        GitHub
      </a>
    </nav>
  );
}
