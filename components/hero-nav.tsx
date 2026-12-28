import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export function HeroNav() {
  return (
    <nav aria-label="Primary" className="flex items-center justify-center">
      <ul className="flex items-center gap-6 text-meta font-medium tracking-[-0.01em] sm:gap-8">
        {siteConfig.nav.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              id={`nav-${item.label.toLowerCase()}`}
              className="interactive-press inline-block py-1 text-ink underline-offset-4 hover:text-mercor-deep hover:underline hover:decoration-mercor"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
