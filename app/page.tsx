import Link from 'next/link';
import { ContactEmailButton } from '@/components/contact-email-button';
import { HeroBrandLockup } from '@/components/hero-brand-lockup';
import { HeroNav } from '@/components/hero-nav';
import { JarvisHudCanvas } from '@/components/jarvis-hud-canvas';
import { ReadingProgress } from '@/components/reading-progress';
import { ScrollFadeScope } from '@/components/scroll-fade-scope';
import { SiteFooter } from '@/components/site-footer';
import { siteConfig } from '@/lib/site';

export default function HomePage() {
  const { about } = siteConfig;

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

          {/* Bottom lockup: personal wordmark and bio (fades out on scroll down, fades back in on scroll up) */}
          <HeroBrandLockup />
        </section>

        {/* Single-column editorial content */}
        <ScrollFadeScope>
        <article
          id="about"
          className="prose-editorial mx-auto max-w-prose scroll-mt-0 px-gutter pt-24 pb-24 font-sans text-prose font-normal outline-none md:pt-40"
        >
          <h1 className="mb-8 text-title font-normal tracking-[-0.025em] text-balance text-ink">
            {about.heading}
          </h1>

          {/* Larger intro paragraph that fades out as you scroll into the story */}
          <p
            data-scroll-fade="lead"
            className="!mb-12 text-[1.1875rem] leading-[1.6] font-light tracking-[-0.015em] text-pretty text-ink sm:!mb-14 sm:text-[1.3125rem]"
          >
            {about.intro}
          </p>

          {/* Archival childhood photo */}
          <figure className="mx-auto mb-16 max-w-[360px] sm:mb-24">
            <div className="overflow-hidden border border-hairline bg-white p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/young-will.jpg"
                alt="Young William sitting on a baseball dugout bench wearing an E cap with his hands in his pockets"
                width={420}
                height={415}
                loading="lazy"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 text-center font-mono text-micro text-muted">
              Young William (colorized 2011)
            </figcaption>
          </figure>

          {/* Story subheading */}
          <h3 className="!mt-0 !mb-5 !text-heading !font-normal tracking-[-0.02em] text-ink">
            {about.storyHeading}
          </h3>

          {/* Opening paragraph */}
          <p className="text-ink/85">{about.lead}</p>

          {/* The evaluation challenge */}
          <p className="text-ink/85">{about.challengeIntro}</p>

          <p className="!mb-4 text-ink/85">{about.approachesIntro}</p>

          <ul className="mb-8 divide-y divide-hairline border-y border-hairline">
            {about.approaches.map((item) => (
              <li
                key={item.label}
                className="grid gap-1 py-3.5 sm:grid-cols-[9.5rem_1fr] sm:items-baseline sm:gap-4"
              >
                <span className="font-mono text-micro font-medium tracking-[0.01em] text-mercor-deep">
                  {item.label}
                </span>
                <span className="text-pretty text-ink/85">{item.detail}</span>
              </li>
            ))}
          </ul>

          {/* Bottleneck & production traces */}
          <p className="text-ink/85">{about.bottleneck}</p>

          {/* Concrete production trace example callout */}
          <aside className="my-8 border-l-2 border-mercor bg-mercor-tint/40 py-3.5 pr-4 pl-4 sm:py-4 sm:pr-5 sm:pl-5">
            <div className="mb-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-mercor-deep uppercase">
              {about.example.label}
            </div>
            <p className="!mb-0 text-[0.9375rem] leading-[1.65] text-ink/90">
              {about.example.body}
            </p>
          </aside>

          {/* Core takeaway & numbered pillars */}
          <p className="!mb-5 text-ink/85">{about.takeawayIntro}</p>

          <ol className="mb-8 divide-y divide-hairline border-y border-hairline">
            {about.pillars.map((pillar) => (
              <li
                key={pillar.index}
                className="flex items-baseline gap-4 py-4"
              >
                <span className="shrink-0 font-mono text-micro font-medium text-mercor-deep">
                  {pillar.index}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-medium tracking-[-0.01em] text-ink">
                    {pillar.title}
                  </span>
                  {pillar.detail && (
                    <span className="text-pretty text-ink/80">
                      {pillar.detail}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="!mb-5 font-medium leading-[1.68] tracking-[-0.01em] text-ink">
            {about.closing}
          </p>

          <p className="!mb-5 font-medium leading-[1.68] tracking-[-0.01em] text-ink">
            {about.currentRole}
          </p>

          <p className="!mb-0 font-medium leading-[1.68] tracking-[-0.01em] text-ink">
            {about.whatsNext}
          </p>

          {/* Blog section */}
          <section id="blog" className="scroll-mt-16">
            <h2>Blog</h2>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {siteConfig.blog.map((item) => (
                <li key={item.id}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      id={`blog-post-${item.id}`}
                      className="no-prose-link group flex items-baseline justify-between gap-4 py-3.5 transition-colors"
                    >
                      <span className="text-lede font-normal tracking-[-0.01em] text-ink transition-colors group-hover:text-mercor-deep">
                        {item.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-micro text-muted">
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
                    <div className="flex cursor-default items-baseline justify-between gap-4 py-3.5">
                      <span className="text-lede font-normal tracking-[-0.01em] text-ink/65">
                        {item.title}
                      </span>
                      <span className="shrink-0 font-mono text-micro text-muted">
                        {item.meta}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Chat section */}
          <section id="chat" className="scroll-mt-16">
            <h2>Chat</h2>
            <p className="!mb-5 text-ink/85">{siteConfig.chat.note}</p>
            <div className="flex flex-col gap-4">
              <div>
                <ContactEmailButton />
              </div>
              <ul className="flex flex-wrap items-center gap-6 text-byline text-muted">
                {siteConfig.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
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
        </ScrollFadeScope>
      </main>

      <SiteFooter />
    </>
  );
}
