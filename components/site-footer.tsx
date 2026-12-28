import Link from 'next/link';
import { siteConfig } from '@/lib/site';

/**
 * Tiny crisp-edge pixel silhouette of the National Mall horizon
 * (Lincoln Memorial, Reflecting Pool, Washington Monument) —
 * a subtle Washington, D.C. nod mirroring sfdata.com's footer motif.
 */
function NationalMallPixelMotif() {
  return (
    <svg
      viewBox="0 0 64 19"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="w-12 text-muted/85 sm:w-14"
    >
      {/* Lincoln Memorial (left) */}
      <rect x="6" y="12" width="11" height="1" fill="currentColor" />
      <rect x="7" y="13" width="1" height="3" fill="currentColor" />
      <rect x="9" y="13" width="1" height="3" fill="currentColor" />
      <rect x="11" y="13" width="1" height="3" fill="currentColor" />
      <rect x="13" y="13" width="1" height="3" fill="currentColor" />
      <rect x="15" y="13" width="1" height="3" fill="currentColor" />
      <rect x="5" y="16" width="13" height="1" fill="currentColor" />

      {/* Reflecting Pool ripples (Mercor light blue accent) */}
      <rect x="20" y="16" width="4" height="1" className="fill-mercor" />
      <rect x="26" y="16" width="5" height="1" className="fill-mercor-light" />
      <rect x="33" y="16" width="4" height="1" className="fill-mercor" />

      {/* Washington Monument obelisk (center-right) */}
      <rect x="44" y="2" width="1" height="1" className="fill-mercor" />
      <rect x="43" y="3" width="3" height="1" className="fill-mercor" />
      <rect x="43" y="4" width="3" height="12" fill="currentColor" />
      <rect x="41" y="16" width="7" height="1" fill="currentColor" />

      {/* Quiet Mall trees / east horizon */}
      <rect x="52" y="14" width="2" height="2" fill="currentColor" opacity="0.6" />
      <rect x="56" y="13" width="2" height="3" fill="currentColor" opacity="0.5" />

      {/* Baseline */}
      <rect x="3" y="17" width="58" height="1" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-gutter py-7 text-micro text-muted">
      <div className="flex flex-col">
        <span>{siteConfig.location.line1}</span>
        <span>{siteConfig.location.line2}</span>
      </div>

      <div className="flex items-center justify-center">
        <NationalMallPixelMotif />
      </div>

      <div className="flex flex-col items-end text-right">
        <Link
          href="/work"
          className="transition-colors hover:text-mercor-deep"
        >
          Work Index
        </Link>
        <span>
          &copy; {year} {siteConfig.name}
        </span>
      </div>
    </footer>
  );
}
