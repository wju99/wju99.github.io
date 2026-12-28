import { siteConfig } from '@/lib/site';

/**
 * Minimal concentric HUD core pixel motif echoing the J.A.R.V.I.S. hero centerpiece.
 */
function JarvisCorePixelMotif() {
  return (
    <svg
      viewBox="0 0 64 19"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="w-12 text-muted/80 sm:w-14"
    >
      {/* Side HUD brackets */}
      <rect x="14" y="6" width="1" height="7" fill="currentColor" opacity="0.55" />
      <rect x="15" y="5" width="2" height="1" fill="currentColor" opacity="0.55" />
      <rect x="15" y="13" width="2" height="1" fill="currentColor" opacity="0.55" />

      <rect x="49" y="6" width="1" height="7" fill="currentColor" opacity="0.55" />
      <rect x="47" y="5" width="2" height="1" fill="currentColor" opacity="0.55" />
      <rect x="47" y="13" width="2" height="1" fill="currentColor" opacity="0.55" />

      {/* Outer orbital ring */}
      <rect x="28" y="3" width="8" height="1" className="fill-mercor-light" />
      <rect x="28" y="15" width="8" height="1" className="fill-mercor-light" />
      <rect x="25" y="6" width="1" height="7" className="fill-mercor-light" />
      <rect x="38" y="6" width="1" height="7" className="fill-mercor-light" />
      <rect x="26" y="4" width="2" height="1" fill="currentColor" opacity="0.65" />
      <rect x="36" y="4" width="2" height="1" fill="currentColor" opacity="0.65" />
      <rect x="26" y="14" width="2" height="1" fill="currentColor" opacity="0.65" />
      <rect x="36" y="14" width="2" height="1" fill="currentColor" opacity="0.65" />

      {/* Pulsing Mercor blue core */}
      <rect x="30" y="7" width="4" height="5" className="fill-mercor" />
      <rect x="29" y="8" width="6" height="3" className="fill-mercor" />
      <rect x="31" y="9" width="2" height="1" fill="#f7f9fc" />

      {/* Horizontal telemetry hairlines */}
      <rect x="19" y="9" width="4" height="1" fill="currentColor" opacity="0.45" />
      <rect x="41" y="9" width="4" height="1" fill="currentColor" opacity="0.45" />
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
        <JarvisCorePixelMotif />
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
