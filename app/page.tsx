import Link from 'next/link';
import { ContactEmailButton } from '@/components/contact-email-button';
import { HeroNav } from '@/components/hero-nav';
import { JarvisHudCanvas } from '@/components/jarvis-hud-canvas';
import { ReadingProgress } from '@/components/reading-progress';
import { SiteFooter } from '@/components/site-footer';
import { siteConfig } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <ReadingProgress />

      <main id="top">
        {/* Full-viewport hero with centered top navigation and 3D ASCII J.A.R.V.I.S. HUD */}
        <section
          aria-label="Introduction"
          className="flex min-h-svh flex-col justify-between overflow-x-clip py-5 text-meta sm:py-7"
        >
          {/* Top bar: centered About / Blog / Contact navigation */}
          <header className="hero-enter flex items-center justify-center px-gutter">
            <HeroNav />
          </header>

          {/* Centerpiece: interactive 3D ASCII J.A.R.V.I.S. holographic interface */}
          <div className="flex grow items-center justify-center px-gutter py-6 sm:py-8">
            <JarvisHudCanvas />
          </div>

          {/* Bottom lockup: personal wordmark and bio */}
          <div
            className="hero-enter flex items-end justify-between gap-4 px-gutter text-lede"
            style={{ animationDelay: '80ms' }}
          >
            <div className="flex flex-col gap-1">
              <Link
                href="/"
                id="brand-name"
                className="interactive-press self-start text-[1.25rem] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-[1.375rem]"
              >
                {siteConfig.name}
              </Link>
              <p className="font-light text-pretty text-muted">
                {siteConfig.tagline}
              </p>
            </div>
          </div>
        </section>

        {/* Single-column editorial content */}
        <article
          id="about"
          className="prose-editorial mx-auto max-w-prose scroll-mt-0 px-gutter pt-24 pb-24 font-sans text-prose font-normal outline-none md:pt-40"
        >
          <h1 className="mb-8 text-title font-normal tracking-[-0.025em] text-balance text-ink">
            {siteConfig.about.heading}
          </h1>

          {siteConfig.about.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-ink/90">
              {paragraph}
            </p>
          ))}

          {/* Blog scaffold */}
          <section id="blog" className="scroll-mt-16">
            <h2>Blog</h2>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {siteConfig.blog.map((item) => (
                <li
                  key={item.id}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span className="text-lede font-normal tracking-[-0.01em] text-ink">
                    {item.title}
                  </span>
                  <span className="shrink-0 font-mono text-micro text-muted">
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
