'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export function HeroBrandLockup() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const fadeDistance = Math.min(280, Math.max(160, window.innerHeight * 0.3));
      const t = Math.max(0, Math.min(1, window.scrollY / fadeDistance));
      const eased = t * t * (3 - 2 * t);
      const opacity = 1 - eased;

      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = opacity <= 0.05 ? 'none' : '';
    };

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      el.style.opacity = '';
      el.style.pointerEvents = '';
    };
  }, []);

  return (
    <div ref={containerRef} className="will-change-[opacity]">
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
    </div>
  );
}
