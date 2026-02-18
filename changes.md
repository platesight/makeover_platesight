# Changes Log (Non-Marathi SEO Pass)

## Scope
- Source code and project documentation changes from this SEO pass are included.
- Manual workspace documentation (`seo.md`) is acknowledged as context.
- Excluded from this log:
  - `.next/**` build/cache artifacts
  - temporary build churn
  - locale-specific route/content work outside this scope

## What Was Implemented

### 1. Core SEO config and constants (`lib/seo/site.ts`)
- Added site URL normalization using `NEXT_PUBLIC_SITE_URL` with fallback handling.
- Added shared SEO constants:
  - `SITE_URL`
  - `SITE_NAME`
  - `DEFAULT_OG_IMAGE_PATH`
  - `DEFAULT_OG_IMAGE_URL`
  - `SOCIAL_PROFILES`
- Added centralized crawler allowlist: `CRAWLER_USER_AGENTS`.
- Added static sitemap metadata source: `STATIC_ROUTES`.
- Added URL helper: `toAbsoluteUrl(path)`.

### 2. Guide content model and English guide dataset (`lib/seo/guides.ts`)
- Added guide typing contracts:
  - `GuideEntry`
  - `GuideFaqItem`
  - `GuideBodySection`
  - `GuideLocale`
- Added 5 English guide records with:
  - metadata
  - FAQ
  - body sections
  - related links
- Added guide helpers:
  - `getGuidePath()`
  - `getGuidesByLocale()`
  - `getGuide()`
  - `getRelatedGuides()`
- Current model shape is English-only (`GuideLocale = "en"`).

### 3. Root metadata and verification wiring (`app/layout.tsx`)
- Migrated shared site constants import to `lib/seo/site.ts`.
- Added env-based search verification:
  - `GOOGLE_SITE_VERIFICATION`
  - `BING_SITE_VERIFICATION`
- Updated OG/Twitter image reference to use shared OG constant.
- Added `id="main-content"` to `<main>`.
- Kept global JSON-LD include and primary metadata structure intact.

### 4. Robots policy (`app/robots.ts`)
- Replaced manually enumerated rules with centralized `CRAWLER_USER_AGENTS`.
- Preserved full-crawl allow rule.
- Kept sitemap pointer and `host` output.

### 5. Sitemap generation (`app/sitemap.ts`)
- Refactored sitemap assembly to:
  - generate static entries from `STATIC_ROUTES`
  - generate guide entries from `GUIDE_ENTRIES`
- Uses shared URL builder (`toAbsoluteUrl`) and per-entry `lastModified`.
- Maintains route-type priorities and frequencies defined in data sources.

### 6. Structured data split/refactor
- Updated `components/seo/json-ld.tsx`:
  - now contains only global structured data:
    - `Organization`
    - `ProfessionalService`
    - `WebSite`
- Added new reusable schema components:
  - `components/seo/webpage-json-ld.tsx` (`WebPage` + `BreadcrumbList`)
  - `components/seo/guide-json-ld.tsx` (`Article` + `FAQPage`)

### 7. Page-level schema injection
- Added `WebPageJsonLd` to public routes:
  - `app/page.tsx`
  - `app/about/page.tsx`
  - `app/services/page.tsx`
  - `app/work/page.tsx`
  - `app/pricing/page.tsx`
  - `app/contact/page.tsx`
  - `app/demo/page.tsx`
  - `app/privacy/page.tsx`
  - `app/terms/page.tsx`
- Each page now emits route-scoped page and breadcrumb JSON-LD.

### 8. English guide routes
- Added `app/guides/page.tsx`:
  - guide hub page
  - route metadata
  - indexable guide listing + internal CTA
- Added `app/guides/[slug]/page.tsx`:
  - `generateStaticParams`
  - dynamic per-guide metadata
  - FAQ and related guide rendering
  - contact/pricing CTA
  - guide-level schema (`GuideJsonLd`)

### 9. Footer discovery updates (`components/layout/footer.tsx`)
- Added a `Resources` footer group.
- Added guide discovery link to `/guides`.

### 10. LLM-readable docs and OG asset
- Rewrote `public/llms.txt` into concise machine-readable summary.
- Added `public/llms-full.txt` with extended machine-readable inventory and entities.
- Added `public/og-image.png` and aligned metadata references to a real asset.

### 11. Deployment/indexing tooling and docs
- Updated `package.json`:
  - added `indexnow` script.
- Added `scripts/indexnow-submit.mjs`:
  - supports IndexNow URL submission with env-configured host/key/endpoint.
- Rewrote `README.md`:
  - SEO env vars
  - IndexNow usage
  - post-deploy indexing workflow

### 12. Misc technical/UX cleanup
- Updated `next.config.mjs`:
  - removed broad image `remotePatterns` wildcard configuration.
- Updated `components/sections/portfolio.tsx`:
  - switched internal pricing navigation to `Link`
  - cleaned display copy formatting.
- Updated `next-env.d.ts`:
  - route types import path now points to `./.next/types/routes.d.ts`.

## New Files Added
- `app/guides/page.tsx`
- `app/guides/[slug]/page.tsx`
- `components/seo/webpage-json-ld.tsx`
- `components/seo/guide-json-ld.tsx`
- `lib/seo/site.ts`
- `lib/seo/guides.ts`
- `public/llms-full.txt`
- `public/og-image.png`
- `scripts/indexnow-submit.mjs`

## Files Updated
- `README.md`
- `app/about/page.tsx`
- `app/contact/page.tsx`
- `app/demo/page.tsx`
- `app/layout.tsx`
- `app/page.tsx`
- `app/pricing/page.tsx`
- `app/privacy/page.tsx`
- `app/robots.ts`
- `app/services/page.tsx`
- `app/sitemap.ts`
- `app/terms/page.tsx`
- `app/work/page.tsx`
- `components/layout/footer.tsx`
- `components/sections/portfolio.tsx`
- `components/seo/json-ld.tsx`
- `next-env.d.ts`
- `next.config.mjs`
- `package.json`
- `public/llms.txt`

## Public APIs / Interfaces / Types
- Environment variables:
  - `NEXT_PUBLIC_SITE_URL`
  - `GOOGLE_SITE_VERIFICATION`
  - `BING_SITE_VERIFICATION`
- Guide model contracts:
  - `GuideEntry`
  - `GuideFaqItem`
  - `GuideBodySection`
  - `GuideLocale`
- Shared SEO helper contracts:
  - `toAbsoluteUrl()`
  - `STATIC_ROUTES`
  - `CRAWLER_USER_AGENTS`
- IndexNow script interface:
  - `npm run indexnow -- <url1> <url2> ...`

## Validation Performed
- Production build passed:
  - `npm run build`
- Static generation includes guide hub and guide detail routes.
- Sitemap generation is data-driven via shared route/guide sources.

## Notes
- `next-env.d.ts` is tooling-generated and changed to match current Next route type output.
- `seo.md` is present as a manual workspace document and is referenced for context only.

