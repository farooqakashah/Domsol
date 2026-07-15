# SPW Integration — Complete Minimal Example

Minimum viable Next.js (App Router) integration with Smart Property Widget.
Extracted from the working domsol setup, stripped of i18n/branding extras.

---

## 1. Prereqs (external — do these first)

1. Create account at https://smartpropertywidget.com
2. Open **Client → Integration** tab, copy the API key
3. Register the owner email that will receive inquiries

---

## 2. Environment variables

**`.env.local`**
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
SPW_API_KEY=VBE7-2c47054e5f1370a24aba696c0808c82d9ffa0838                # mandatory
SPW_OWNER_EMAIL=info@your-domain.com      # inquiry recipient
SPW_ENABLED_LISTING_TYPES=resale,rental   # any of: resale,rental,commercial,development,offplan
SPW_DEFAULT_LISTING_TYPE=resale
```

---

## 3. Config builder — `src/lib/spw-config.ts`

```ts
export interface SpwConfig {
  apiKey: string;
  language: string;
  ownerEmail: string;
  privacyPolicyUrl: string;
  propertyPageSlug: string;
  resultsPage: string;
  translationPlugin: string;
  enabledListingTypes: string[];
  defaultListingType: string;
  currency: string;
  perPage: number;
  mapPerPage: number;
  enableMapView: boolean;
  branding: {
    companyName: string;
    logoUrl: string;
    websiteUrl: string;
    primaryColor: string;
  };
}

export function buildSpwConfig(): SpwConfig {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-domain.com';

  return {
    apiKey: process.env.SPW_API_KEY ?? '',
    language: 'en_US',
    ownerEmail: process.env.SPW_OWNER_EMAIL ?? 'info@your-domain.com',
    privacyPolicyUrl: '/privacy',
    translationPlugin: 'none',              // 'custom' if you localize URLs yourself
    propertyPageSlug: 'property',           // must match your Next.js route segment
    resultsPage: '/properties',             // where the search results widget lives
    enabledListingTypes: (process.env.SPW_ENABLED_LISTING_TYPES ?? 'resale,rental')
      .split(',').map(s => s.trim()).filter(Boolean),
    defaultListingType: process.env.SPW_DEFAULT_LISTING_TYPE ?? 'resale',
    currency: 'EUR',
    perPage: 12,
    mapPerPage: 50,
    enableMapView: true,
    branding: {
      companyName: 'Your Company',
      logoUrl: `${siteUrl}/logo.svg`,
      websiteUrl: siteUrl,
      primaryColor: '#273346',
    },
  };
}
```

---

## 4. Root layout — inject config + load script — `src/app/layout.tsx`

```tsx
import type { ReactNode } from 'react';
import Script from 'next/script';
import { buildSpwConfig } from '@/lib/spw-config';

export default function RootLayout({ children }: { children: ReactNode }) {
  const spwConfigJson = JSON.stringify(buildSpwConfig());

  return (
    <html lang="en">
      <body>
        {/* Config MUST be defined before the loader runs */}
        <Script
          id="spw-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.RealtySoftConfig=${spwConfigJson};`,
          }}
        />

        <main>{children}</main>

        {/* Loader script — fetches properties via API using the key in config */}
        <Script
          src="https://smartpropertywidget.com/spw/dist/realtysoft-loader.js"
          strategy="afterInteractive"
          data-no-defer="1"
          data-no-minify="1"
          data-cfasync="false"
        />
      </body>
    </html>
  );
}
```

Key points:
- `beforeInteractive` on config → guaranteed to exist when loader executes
- `afterInteractive` on loader → doesn't block first paint
- `data-cfasync="false"` → tells Cloudflare Rocket Loader to leave it alone
- `data-no-defer` / `data-no-minify` → tells common WP/HTML optimizers to leave it alone

---

## 5. React wrapper for soft navigation — `src/components/SmartPropertyWidget.tsx`

SPW auto-inits on script load, but Next.js soft-navigates without a page reload —
you must nudge SPW to re-scan the DOM after every route change.

```tsx
'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    RealtySoftConfig?: Record<string, unknown>;
    RealtySoft?: {
      init?: () => void;
      reinit?: () => void;
      refresh?: () => void;
    };
  }
}

export function SmartPropertyWidget({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;

    const tryInit = () => {
      if (cancelled) return;
      const rs = window.RealtySoft;
      if (rs?.reinit) return rs.reinit();
      if (rs?.init)   return rs.init();
      if (rs?.refresh) return rs.refresh();
      if (attempts++ < 40) setTimeout(tryInit, 150); // wait up to 6s for loader
    };

    tryInit();
    return () => { cancelled = true; };
  }, [pathname]);

  return <div>{children}</div>;
}
```

---

## 6. Mount widgets on pages

### Results page — `src/app/properties/page.tsx`

```tsx
import { SmartPropertyWidget } from '@/components/SmartPropertyWidget';

export default function PropertiesPage() {
  return (
    <SmartPropertyWidget>
      {/* SPW markup — the loader scans for these data-* attributes */}
      <div data-rs-widget="search-form"></div>
      <div data-rs-widget="listing-results"></div>
    </SmartPropertyWidget>
  );
}
```

### Single-property page — `src/app/property/[slug]/page.tsx`

```tsx
import { SmartPropertyWidget } from '@/components/SmartPropertyWidget';

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <SmartPropertyWidget>
      <div data-rs-widget="property-detail" data-rs-slug={slug}></div>
    </SmartPropertyWidget>
  );
}
```

### Home carousel

```tsx
<SmartPropertyWidget>
  <div data-rs-widget="featured-carousel" data-rs-limit="6"></div>
</SmartPropertyWidget>
```

> **Exact `data-rs-*` attribute names come from SPW's admin snippet generator.**
> Use their embed-code tool to copy the correct markup for each widget type.

---

## 7. (Optional) style overrides — `src/styles/spw-overrides.css`

SPW ships default styles. Override in your own stylesheet, imported once in the layout:

```css
/* src/styles/spw-overrides.css */
.rs-property-card { border-radius: 12px; }
.rs-btn-primary   { background: var(--brand-primary); }
```

```tsx
// src/app/layout.tsx
import '@/styles/spw-overrides.css';
```

---

## 8. Verify the connection

1. `npm run dev`
2. Open `/properties` — network tab should show a request to `smartpropertywidget.com`
3. If empty → check `SPW_API_KEY` matches the one in SPW admin
4. Console error `RealtySoft is not defined` → loader was blocked (check ad-blocker / CF Rocket Loader / HTML minifier)

---

## Files touched — summary

| File | Role |
|---|---|
| `.env.local` | API key + owner email + listing types |
| `src/lib/spw-config.ts` | Builds `window.RealtySoftConfig` object |
| `src/app/layout.tsx` | Injects config + loads SPW script |
| `src/components/SmartPropertyWidget.tsx` | Re-inits SPW on soft nav |
| `src/app/properties/page.tsx` | Search + results mount |
| `src/app/property/[slug]/page.tsx` | Detail mount |
| `src/styles/spw-overrides.css` | Optional restyling |
