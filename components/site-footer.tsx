import { siteConfig } from '@/lib/site';

/**
 * Tiny crisp-edge pixel silhouette of the Lincoln Memorial —
 * a subtle Washington, D.C. motif mirroring sfdata.com's footer detail.
 */
function LincolnMemorialPixelMotif() {
  return (
    <svg
      viewBox="0 0 64 19"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="w-12 text-muted/85 sm:w-14"
    >
      {/* Stepped attic parapet roof (Mercor light blue accent) */}
      <rect x="20" y="4" width="24" height="2" className="fill-mercor" />

      {/* Classical entablature & cornice */}
      <rect x="15" y="6" width="34" height="2" fill="currentColor" />

      {/* Fluted Doric colonnade */}
      <rect x="17" y="8" width="2" height="6" fill="currentColor" />
      <rect x="21" y="8" width="2" height="6" fill="currentColor" />
      <rect x="25" y="8" width="2" height="6" fill="currentColor" />
      <rect x="29" y="8" width="2" height="6" fill="currentColor" />
      <rect x="33" y="8" width="2" height="6" fill="currentColor" />
      <rect x="37" y="8" width="2" height="6" fill="currentColor" />
      <rect x="41" y="8" width="2" height="6" fill="currentColor" />
      <rect x="45" y="8" width="2" height="6" fill="currentColor" />

      {/* Stepped stylobate plinth */}
      <rect x="13" y="14" width="38" height="1" fill="currentColor" />
      <rect x="10" y="15" width="44" height="1" fill="currentColor" />

      {/* Subtle Reflecting Pool accent */}
      <rect x="18" y="17" width="8" height="1" className="fill-mercor-light" />
      <rect x="28" y="17" width="8" height="1" className="fill-mercor" />
      <rect x="38" y="17" width="8" height="1" className="fill-mercor-light" />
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
        <LincolnMemorialPixelMotif />
      </div>

      <div className="flex flex-col items-end text-right">
        <a
          href="#top"
          className="transition-colors hover:text-mercor-deep"
        >
          Back to top &uarr;
        </a>
        <span>
          &copy; {year} {siteConfig.name}
        </span>
      </div>
    </footer>
  );
}
