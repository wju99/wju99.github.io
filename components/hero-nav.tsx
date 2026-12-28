'use client';

import Link from 'next/link';
import { useState } from 'react';
import { siteConfig } from '@/lib/site';

export function HeroNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Primary" className="relative flex items-end">
      {/* Desktop navigation */}
      <ul className="hidden items-center gap-6 sm:flex">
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

      {/* Mobile minimal two-line toggle matching sfdata.com */}
      <button
        type="button"
        id="mobile-nav-toggle"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((prev) => !prev)}
        className="interactive-press flex h-11 w-11 flex-col items-end justify-center gap-1.5 sm:hidden"
      >
        <span
          className={`block h-[1.5px] w-5 bg-ink transition-transform duration-200 ${
            mobileOpen ? 'translate-y-[3.75px] rotate-45' : ''
          }`}
        />
        <span
          className={`block h-[1.5px] w-5 bg-ink transition-transform duration-200 ${
            mobileOpen ? '-translate-y-[3.75px] -rotate-45' : ''
          }`}
        />
      </button>

      {mobileOpen && (
        <div className="absolute right-0 bottom-12 z-40 min-w-[10rem] border border-hairline bg-paper/95 px-4 py-3 backdrop-blur-sm sm:hidden">
          <ul className="flex flex-col gap-2.5 text-meta">
            {siteConfig.nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-0.5 text-ink transition-colors hover:text-mercor-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
