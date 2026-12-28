'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/lib/site';

function formatDcTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: siteConfig.location.timezone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

export function DcClock() {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const tick = () => setTimeStr(formatDcTime(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time
      id="dc-live-clock"
      className="inline-flex min-h-[1.5rem] items-center tabular-nums text-muted"
      suppressHydrationWarning
    >
      {timeStr || '\u00A0'}
    </time>
  );
}
