# PlateSight SEO & GEO/AEO Audit Report

## Critical Technical SEO Fixes Applied
1. **Removed Root Canonical Inheritance Bug (`app/layout.tsx`):** Removed `alternates: { canonical: SITE_URL }` from root layout so sub-routes no longer self-canonicalize to `/`. Added `buildPageMetadata()` (`lib/seo/site.ts`) enforcing per-route canonicals, `openGraph.images`, and `twitter` cards across every route.
2. **Removed Double `| PlateSight` Title Suffixes:** Set root `title.default` to `"PlateSight | 3D & AR Menus for Restaurants"`, used `title: { absolute: "PlateSight | 3D & AR Menus for Restaurants" }` on `app/page.tsx`, and removed redundant trailing `| PlateSight` strings on child routes.
3. **Fixed Duplicate `WebPageJsonLd` in Guides (`app/guides/layout.tsx`, `app/guides/page.tsx`):** Moved `<WebPageJsonLd path="/guides" />` out of `GuidesLayout` into `app/guides/page.tsx` so `/guides/[slug]` articles emit only their own `WebPage` + `Article` + `FAQPage` graph.
4. **Pricing Removal & Permanent Redirects (`next.config.mjs`):** Added HTTP `308` redirects for `/pricing`, `/pricing/:path*`, and `/guides/3d-food-model-pricing-india` -> `/contact`. Removed `/pricing` from `STATIC_ROUTES`, `sitemap.xml`, `llms.txt`, and `llms-full.txt`.
5. **Added `<h1>` on `/demo` (`components/sections/demo-models.tsx`) & Created `app/not-found.tsx`:** Fixed missing `<h1>` on `/demo` and added a branded 404 page.

## Connected Schema.org `@graph` (`components/seo/json-ld.tsx`, `webpage-json-ld.tsx`, `guide-json-ld.tsx`, `model-json-ld.tsx`)
- Replaced disconnected scripts and fake Wikidata placeholders with a connected `@graph`:
  - `Organization` (`/#organization`) with `logo` pointing to generated 512×512 `public/logo.png` (replaces `/favicon.ico`), linked `founder` references, and verified Pune address & contact details.
  - `WebSite` (`/#website`) linked to `/#organization`.
  - `Person` nodes (`/#aditya-raj`, `/#gandhaar-joshi`) with `Co-founder` jobTitle, `worksFor: /#organization`, and verified `sameAs` links (`adityaraj.platesight.in`, `gandhaar.platesight.in`, LinkedIn, GitHub, Instagram).
  - `SoftwareApplication` (`/#webar-platform`) and `Service` (`/#service`) without fabricated `Offer` / `priceRange` fields.
  - Page-scoped `3DModel` graph (`ModelJsonLd`) rendered on `/` and `/demo` matching visible `.glb` dishes.

## Crawlability & GEO/AEO Verification (`http://localhost:3031`)
- `/robots.txt` (`200 OK`): Allows `*`, `Googlebot`, `Bingbot`, `GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `Applebot`, `Applebot-Extended`, `cohere-ai`; disallows `/api/`.
- `/sitemap.xml` (`200 OK`): Lists all 13 active static routes + 4 cleaned guides; excludes `/pricing`.
- `/llms.txt` & `/llms-full.txt` (`200 OK`): Updated to reflect Next.js 16, React 18, verified founder bios/profiles, 3D/AR & AI kitchen waste-tracking scope, and zero fabricated metrics.
- Verified HTTP `308 -> /contact` for `/pricing`, `/pricing/starter`, and `/guides/3d-food-model-pricing-india`, and `200 OK` with unique `<title>`, `<link rel="canonical">`, `og:image`, and JSON-LD across all 14 tested routes.
