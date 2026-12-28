import Link from 'next/link';
import { ContactEmailButton } from '@/components/contact-email-button';
import { DcClock } from '@/components/dc-clock';
import { HeroNav } from '@/components/hero-nav';
import { NationalMallCanvas } from '@/components/national-mall-canvas';
import { ReadingProgress } from '@/components/reading-progress';
import { SiteFooter } from '@/components/site-footer';
import { siteConfig } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <ReadingProgress />

      <main>
        {/* Full-viewport hero mirroring sfdata.com's serene breathing room */}
        <section
          aria-label="Introduction"
          className="flex min-h-svh flex-col justify-between overflow-x-clip py-5 text-meta sm:py-7"
        >
          {/* Top bar: live D.C. clock left, Washington Monument coordinates right (no night mode switch) */}
          <header className="hero-enter flex items-center justify-between gap-4 px-gutter text-micro">
            <DcClock />
            <span className="tabular-nums text-muted">
              {siteConfig.location.coordinates}
            </span>
          </header>

          {/* Centerpiece: interactive 3D ASCII Washington Monument & National Mall */}
          <div className="flex grow items-center justify-center px-gutter py-6 sm:py-8">
            <NationalMallCanvas />
          </div>

          {/* Bottom lockup: personal typographic wordmark (no company logo) + primary nav */}
          <div
            className="hero-enter flex items-end justify-between gap-4 px-gutter text-lede"
            style={{ animationDelay: '80ms' }}
          >
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                id="brand-name"
                className="interactive-press self-start font-serif text-[1.25rem] leading-tight tracking-[-0.01em] text-ink sm:text-[1.375rem]"
              >
                {siteConfig.name}
              </Link>
              <p className="text-pretty text-muted">{siteConfig.tagline}</p>
            </div>

            <HeroNav />
          </div>
        </section>

        {/* Single-column editorial content scaffold (no invented content) */}
        <article
          id="about"
          className="prose-editorial mx-auto max-w-prose scroll-mt-0 px-gutter pt-24 pb-24 font-sans text-prose font-normal outline-none md:pt-40"
        >
          <h1 className="mb-4 font-serif text-title font-normal tracking-[-0.015em] text-balance text-ink">
            {siteConfig.about.heading}
          </h1>
          <p className="mb-14 text-byline text-muted">{siteConfig.about.byline}</p>

          {siteConfig.about.paragraphs.map((slot, idx) => (
            <p key={idx} className="scaffold-slot">
              {slot}
            </p>
          ))}

          {siteConfig.about.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((slot, idx) => (
                <p key={idx} className="scaffold-slot">
                  {slot}
                </p>
              ))}
            </section>
          ))}

          {/* Selected work list scaffold */}
          <section id="work" className="scroll-mt-16">
            <h2>Selected work</h2>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {siteConfig.selectedWork.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href ?? '/work'}
                    className="no-prose-link group flex items-baseline justify-between gap-4 py-3.5 transition-colors"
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
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/work"
                id="view-all-work-link"
                className="no-prose-link interactive-press group inline-flex items-baseline gap-2 font-serif text-heading text-ink"
              >
                <span className="underline decoration-mercor decoration-1 underline-offset-4 transition-colors group-hover:text-mercor-deep group-hover:decoration-mercor-deep group-hover:decoration-2">
                  View all work
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block text-mercor transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-mercor-deep"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </section>

          {/* Writing / notes scaffold */}
          <section id="writing" className="scroll-mt-16">
            <h2>Writing</h2>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {siteConfig.writing.map((item) => (
                <li
                  key={item.id}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span className="font-serif text-lede text-ink">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-byline text-muted">
                    {item.meta}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Contact scaffold */}
          <section id="contact" className="scroll-mt-16">
            <h2>Contact</h2>
            <div className="mt-4 flex flex-col gap-5">
              <div>
                <ContactEmailButton />
              </div>
              <ul className="flex flex-wrap items-center gap-6 text-byline text-muted">
                {siteConfig.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="no-prose-link interactive-press text-muted underline-offset-4 transition-colors hover:text-mercor-deep hover:underline hover:decoration-mercor"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
