'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site';

export function ContactEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <button
      type="button"
      id="copy-email-button"
      onClick={handleCopy}
      className="interactive-press group inline-flex items-baseline gap-2.5 text-heading font-normal tracking-[-0.02em] text-ink"
    >
      <span className="underline decoration-mercor decoration-1 underline-offset-4 transition-colors group-hover:text-mercor-deep group-hover:decoration-mercor-deep group-hover:decoration-2">
        {siteConfig.email}
      </span>
      <span className="font-sans text-micro text-muted transition-colors group-hover:text-mercor-deep">
        {copied ? 'Copied' : 'Copy →'}
      </span>
    </button>
  );
}
