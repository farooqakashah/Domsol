# Domsol Clone — Next.js + Smart Property Widget

Recreates `properties-fuengirola.es` on Next.js 14 (App Router), TypeScript, Tailwind, and
Smart Property Widget (SPW) v3.9.0 for all property search/detail/wishlist functionality.

Built per the agreed direction: **no CRM/data-feed services beyond SPW itself**, static content
hardcoded but behind a swappable content-provider interface, placeholder contact-form backend,
Next.js metadata/JSON-LD used everywhere it's actually possible to server-render.

## Setup

```bash
npm install
npm run dev
```

No environment variables are required to run the shell. SPW itself needs to be configured in
the client's real SPW account (filter IDs, property data) — see "What I could not configure"
below.

## Architecture decisions (Phase 3)

**Why App Router + this folder layout.** `src/app/[locale]/...` gives every custom page a
locale segment for free, matches the live site's `/en/...` URL pattern, and keeps SPW's pages
(`/properties`, `/property/[slug]`, `/wishlist`) as ordinary routes alongside custom ones —
no special-casing needed at the routing layer.

**Why SPW is wrapped in Client Components (`components/widget/*`).** SPW is a `<script>` that
scans the DOM for `rs_`/`rs-` classes and injects markup itself; React must render an empty,
stable container and then never touch its children again. Every `Spw*` component does exactly
that — renders a `<div>` with the right class/data attributes and gets out of the way. This is
the load-bearing decision in the whole codebase: get it wrong and React's reconciliation will
fight the widget for control of the DOM.

**Why `lib/spw/config.ts` is the single source for `RealtySoftConfig`.** SPW reads
`window.RealtySoftConfig` once per page load, and every page needs the *same* config (owner
email, branding, locked filters) with only `language` varying by locale. Centralizing it means
one place to edit when the client's real values (owner inbox, brand color, filter IDs) are
ready.

**Why `lib/content/*` exists at all instead of just importing constants directly.** You asked
for CMS-agnostic and easy to extend. Every page imports `content` (an interface), never the
hardcoded arrays directly. Swapping to a real CMS later is a one-file change
(`lib/content/index.ts`) — no page or component needs to be touched.

**Why property pages don't fetch data server-side.** There is no documented SPW data feed (see
`01-analysis-phase1-2.md`, open question #5, and the decision to proceed without one). This is
the one place SEO is structurally limited: property titles/prices/descriptions only exist in
the DOM after SPW's client script runs. `generateMetadata` on the detail page is a deliberately
honest, generic fallback rather than fabricated data — see the comment in
`app/[locale]/property/[slug]/page.tsx`.

## What's implemented

- Full page set: Home, Properties, Property Detail, Wishlist, Guide, Blog index + article,
  About, Contact, Privacy — all wired into the shared Navbar/Footer/SPW-loader layout.
- All SPW integration points from the docs that this site uses: search templates, listing
  grid/carousel, pagination/sort/count/filters, detail block (gallery, specs, agent, inquiry
  form, mortgage calculator, related properties), wishlist, price-stat placeholders.
- Real copy pulled from the live site for Home/About/Contact/FAQ/testimonials/team bios.
- React Hook Form + Zod enquiry form, posting to a placeholder `/api/enquiry` route.
- `sitemap.ts` / `robots.ts`, per-page `metadata`, and JSON-LD for Organization, FAQ, Article,
  Breadcrumb.
- Locale scaffolding for `en`/`es`/`pl` (routes + SPW language mapping); only English copy is
  filled in — see TODOs below.

## What I could not configure (needs the client's real SPW account)

- **Location / property-type / feature IDs** for any locked or pre-filled filter — SPW's
  "Filter IDs Reference" tool is account-specific. Search/grid components currently run
  unfiltered (open, changeable) rather than guessing IDs.
- **Real inquiry-recipient email**, brand primary color, and logo path in
  `lib/spw/config.ts` — currently placeholders marked `TODO`.
- **Pixel-exact SPW visual output** (which of the 6 search templates / 13 card templates /
  6 carousel templates the client's account actually renders) — I've picked reasonable
  defaults (search template 1 on Home, 2 on Properties; carousel template 4) but this needs a
  visual pass against the live, JS-rendered site to confirm.

## What's stubbed / needs a real decision before launch

- `/api/enquiry/route.ts` — logs to console instead of sending email. Needs a transactional
  email provider (Resend/SendGrid/Postmark) and real spam protection beyond the honeypot field.
- `lib/content/local-provider.ts` — hardcoded arrays. Swap for a real CMS query when one is
  chosen; the `ContentProvider` interface is already the seam for this.
- Blog article `body` fields are placeholder text — real article copy wasn't part of the
  fetched pages.
- Spanish/Polish copy — only English strings exist; either add per-locale content files or
  wire in next-intl/similar once translations are available.
- Team member photos (`/team/*.jpg`), logo, and `team.jpg` reference real filenames from the
  live site but the actual image files aren't bundled here — add real assets to `public/`.

## Not yet built (flag before next milestone)

- Visual/pixel-matching pass (Phase 6) — current styling is a faithful structural + tonal
  match (dark navy/clay/gold palette from the live theme-color and photography) but hasn't
  been checked side-by-side against rendered screenshots of the live site section-by-section.
- Automated tests, CI, and a real `npm install`/`next build` verification — this environment
  has no network access, so dependencies were never installed and the build has not been
  compiled. Please run `npm install && npm run build` locally as the first verification step.
