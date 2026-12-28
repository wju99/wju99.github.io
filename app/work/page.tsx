import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects and experience index.',
};

export default function WorkPage() {
  return (
    <div className="flex min-h-svh flex-col justify-between">
      {/* Subpage top bar mirroring sfdata.com/careers (no company logo, no night toggle) */}
      <header className="hero-enter flex items-center justify-between gap-4 px-gutter py-5 text-meta sm:py-7">
        <Link
          href="/"
          id="work-home-link"
          className="interactive-press font-serif text-[1.125rem] tracking-[-0.01em] text-ink transition-colors hover:text-mercor-deep"
        >
          {siteConfig.name}
        </Link>
        <Link
          href="/"
          className="interactive-press text-micro text-muted transition-colors hover:text-mercor-deep"
        >
          &larr; Home
        </Link>
      </header>

      <main className="mx-auto w-full max-w-prose grow px-gutter pt-16 pb-24 md:pt-28">
        <h1 className="mb-12 font-serif text-title font-normal tracking-[-0.015em] text-ink">
          Work
        </h1>

        {siteConfig.workGroups.map((group) => (
          <section key={group.category} className="mt-12 first-of-type:mt-0">
            <h2 className="mb-3 text-byline font-normal text-muted">
              {group.category}
            </h2>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {group.items.map((item) => (
                <li key={item.id}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <span className="font-serif text-lede text-ink transition-colors group-hover:text-mercor-deep">
                        {item.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-byline text-muted">
                        <span>{item.meta}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block text-mercor transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-mercor-deep"
                        >
                          &rarr;
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="font-serif text-lede text-ink">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-byline text-muted">
                        {item.meta}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  );
}
