'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@vercel/analytics';
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

const PRODUCTION_HOSTS = new Set(['coooder.space', 'www.coooder.space']);

function filterAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const parsed = new URL(event.url);
    // Drop localhost / preview deployments so personal testing never pollutes prod stats
    if (!PRODUCTION_HOSTS.has(parsed.hostname)) {
      return null;
    }
    return event;
  } catch {
    return event;
  }
}

export default function AnalyticsProvider() {
  const pathname = usePathname();

  // 1. Outbound link & RSS click tracking via passive event delegation
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor || !anchor.href) return;

      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.pathname === '/feed.xml') {
          track('rss_click', { from: window.location.pathname });
          return;
        }
        if (
          (url.protocol === 'http:' || url.protocol === 'https:') &&
          url.hostname !== window.location.hostname
        ) {
          const label = (anchor.textContent || anchor.getAttribute('aria-label') || '').trim().slice(0, 60);
          track('outbound_click', {
            host: url.hostname,
            from: window.location.pathname,
            label: label || url.hostname,
          });
        }
      } catch {
        // Ignore malformed hrefs
      }
    };

    document.addEventListener('click', handleClick, { passive: true });
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // 2. Blog article read-completion tracking (>= 75% scroll depth & >= 10s dwell)
  useEffect(() => {
    if (!pathname || !pathname.startsWith('/blog/') || pathname === '/blog/') {
      return;
    }

    const enteredAt = Date.now();
    let fired = false;

    const checkScroll = () => {
      if (fired) return;
      const elapsedMs = Date.now() - enteredAt;
      if (elapsedMs < 10_000) return;

      const docEl = document.documentElement;
      const scrollable = docEl.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const ratio = window.scrollY / scrollable;
      if (ratio >= 0.75) {
        fired = true;
        track('article_read_complete', {
          path: pathname,
          dwell_sec: Math.round(elapsedMs / 1000),
        });
        window.removeEventListener('scroll', checkScroll);
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, [pathname]);

  return <Analytics beforeSend={filterAnalyticsEvent} />;
}
