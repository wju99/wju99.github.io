'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface BorderedGroup {
  parent: HTMLElement;
  items: HTMLElement[];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function collectFadeTargets(container: HTMLElement): {
  targets: HTMLElement[];
  groups: BorderedGroup[];
} {
  const targets: HTMLElement[] = [];
  const groups: BorderedGroup[] = [];

  const visit = (node: HTMLElement) => {
    for (const child of Array.from(node.children)) {
      if (!(child instanceof HTMLElement)) continue;
      if (child.dataset.scrollFade === 'ignore') continue;

      const tag = child.tagName;

      if (tag === 'SECTION' || tag === 'ARTICLE' || tag === 'MAIN') {
        visit(child);
        continue;
      }

      if (tag === 'UL' || tag === 'OL') {
        const items = Array.from(child.children).filter(
          (el): el is HTMLElement => el instanceof HTMLElement,
        );
        if (items.length > 0) {
          targets.push(...items);
          if (child.classList.contains('border-y')) {
            groups.push({ parent: child, items });
          }
        }
        continue;
      }

      if (
        tag === 'DIV' &&
        child.classList.contains('divide-y') &&
        child.children.length > 1
      ) {
        const items = Array.from(child.children).filter(
          (el): el is HTMLElement => el instanceof HTMLElement,
        );
        if (items.length > 0) {
          targets.push(...items);
          if (child.classList.contains('border-y')) {
            groups.push({ parent: child, items });
          }
        }
        continue;
      }

      targets.push(child);
    }
  };

  visit(container);
  return { targets, groups };
}

export function ScrollFadeScope({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const { targets, groups } = collectFadeTargets(scope);
    if (targets.length === 0) return;

    const opacities = new Map<HTMLElement, number>();
    const offsets = new Map<HTMLElement, number>();
    let frameId = 0;

    const update = () => {
      frameId = 0;

      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const distFromBottom = docHeight - (scrollY + vh);

      // Keep top-of-page and bottom-of-page blocks fully readable at scroll boundaries
      const topRelease = 1 - Math.max(0, Math.min(1, scrollY / 100));
      const bottomRelease = 1 - Math.max(0, Math.min(1, distFromBottom / 160));

      const bottomEnterStart = vh * 1.0;
      const bottomEnterEnd = vh * 0.78;
      const topExitStart = Math.min(100, vh * 0.12);
      const topExitEnd = -12;

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        const prevOffset = offsets.get(el) ?? 0;
        const layoutTop = rect.top - prevOffset;
        const layoutBottom = rect.bottom - prevOffset;

        const isLead = el.dataset.scrollFade === 'lead';
        const elTopExitStart = isLead ? vh * 0.42 : topExitStart;
        const elTopExitEnd = isLead ? vh * 0.1 : topExitEnd;

        let bottomFactor = smoothstep(
          bottomEnterStart,
          bottomEnterEnd,
          layoutTop,
        );
        let topFactor = smoothstep(elTopExitEnd, elTopExitStart, layoutBottom);

        if (layoutTop < vh && layoutBottom > 0) {
          topFactor = Math.max(topFactor, topRelease);
          bottomFactor = Math.max(bottomFactor, bottomRelease);
        }

        const opacity = Math.min(bottomFactor, topFactor);
        opacities.set(el, opacity);

        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity <= 0.05 ? 'none' : '';

        if (opacity >= 0.995) {
          offsets.set(el, 0);
          el.style.transform = '';
        } else if (bottomFactor < topFactor) {
          const offset = (1 - bottomFactor) * 8;
          offsets.set(el, offset);
          el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        } else {
          const offset = -(1 - topFactor) * 6;
          offsets.set(el, offset);
          el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        }
      }

      // Sync outer hairlines of bordered lists with their first and last items
      for (const { parent, items } of groups) {
        const firstOpacity = opacities.get(items[0]) ?? 1;
        const lastOpacity = opacities.get(items[items.length - 1]) ?? 1;
        parent.style.borderTopColor = `rgba(220, 228, 244, ${firstOpacity.toFixed(3)})`;
        parent.style.borderBottomColor = `rgba(220, 228, 244, ${lastOpacity.toFixed(3)})`;
      }
    };

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);

      for (const el of targets) {
        el.style.opacity = '';
        el.style.transform = '';
        el.style.pointerEvents = '';
      }
      for (const { parent } of groups) {
        parent.style.borderTopColor = '';
        parent.style.borderBottomColor = '';
      }
    };
  }, []);

  return (
    <div ref={scopeRef} className={`content-enter ${className}`.trim()}>
      {children}
    </div>
  );
}
