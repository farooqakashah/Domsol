'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { buildRealtySoftConfig } from '@/lib/spw/config';
import type { RealtySoftConfig } from '@/types/spw';

interface SpwScriptLoaderProps {
  language: RealtySoftConfig['language'];
  apiKey: string;
  locale: string;
}

/**
 * Mounts `window.RealtySoftConfig` and the SPW loader script.
 * Include this ONCE per locale layout — it re-registers the config
 * (with the right `language`) whenever the locale segment changes.
 *
 * IMPORTANT: this is a Client Component. SPW reaches into the real DOM
 * after this script executes; nothing else in the React tree should try
 * to read or write inside `.rs_*`/`.rs-*` containers after mount.
 */
export function SpwScriptLoader({ language, apiKey, locale }: SpwScriptLoaderProps) {
  const pathname = usePathname();

  useEffect(() => {
    window.RealtySoftConfig = buildRealtySoftConfig(language, apiKey, locale);

    let cancelled = false;
    let attempts = 0;

    const tryInit = () => {
      if (cancelled) return;
      const rs = window.RealtySoft;
      if (rs) {
        const rsAny = rs as any;
        if (typeof rsAny.reinit === 'function') return rsAny.reinit();
        if (typeof rsAny.init === 'function') return rsAny.init();
        if (typeof rsAny.refresh === 'function') return rsAny.refresh();
        if (typeof rs.reset === 'function') rs.reset();
        if (typeof rs.search === 'function') rs.search();
        return;
      }
      if (attempts++ < 40) {
        setTimeout(tryInit, 150); // wait up to 6s for loader
      }
    };

    tryInit();

    return () => {
      cancelled = true;
    };
  }, [language, apiKey, locale, pathname]);

  return (
    <Script
    src="https://smartpropertywidget.com/spw/dist/realtysoft-loader.js"
    strategy="afterInteractive"
    data-cfasync="false"
    data-no-defer="1"
    data-no-minify="1"
/>
  );
}
