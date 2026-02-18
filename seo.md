# SEO Change Log - Marathi Guide Removal

## What I changed (exactly)

### 1) Removed Marathi guide routes
- Deleted `app/mr/guides/page.tsx`
- Deleted `app/mr/guides/[slug]/page.tsx`

### 2) Removed Marathi guide data and helpers
- Updated `lib/seo/guides.ts`
  - `GuideLocale` is now only `"en"`
  - Removed `marathiIntro` from `GuideEntry`
  - Removed the `MR_GUIDES` dataset
  - `GUIDE_ENTRIES` now contains only English guides
  - Removed `getGuideAlternates()`
  - `getGuidePath()` now always returns `/guides/{slug}`

### 3) Removed Marathi references from page metadata and links
- Updated `app/guides/page.tsx`
  - Removed `mr-IN` alternate language mapping
- Updated `app/guides/[slug]/page.tsx`
  - Removed Marathi alternate metadata references
  - Kept only English alternate/canonical behavior
- Updated `components/layout/footer.tsx`
  - Removed link to `/mr/guides`

### 4) Updated crawl/indexing sources
- Updated `lib/seo/site.ts`
  - Removed static route entry for `/mr/guides`
- Updated `app/sitemap.ts`
  - Sitemap guide entries now publish only English guide URLs
- Updated `public/llms.txt`
  - Removed Marathi guide URL mention
- Updated `public/llms-full.txt`
  - Removed `/mr/guides` from route inventory
  - Removed Marathi guide inventory section

### 5) Updated structured data language signals
- Updated `components/seo/guide-json-ld.tsx`
  - Guide JSON-LD language type narrowed to `"en-IN"`
- Updated `components/seo/json-ld.tsx`
  - `availableLanguage` now excludes Marathi

### 6) Docs update
- Updated `README.md`
  - Removed `/mr/guides` from indexing examples and highlights

## SEO and website impact after push

### URL behavior
- These URLs will no longer exist and should return `404`:
  - `/mr/guides`
  - `/mr/guides/ar-menu-benefits-for-restaurants`
  - `/mr/guides/restaurant-website-seo-checklist-2026`
  - `/mr/guides/3d-food-model-pricing-india`
  - `/mr/guides/qr-menu-vs-ar-menu`
  - `/mr/guides/local-seo-for-restaurants-india`

### Search indexing impact
- `sitemap.xml` will stop advertising Marathi guide routes.
- Internal navigation no longer links to Marathi guide pages.
- `hreflang`/alternate language mappings for guide pages no longer point to Marathi URLs.
- Schema signals no longer indicate Marathi guide content/language for guide pages.

### What to expect in Google/Bing
- Removed Marathi URLs may remain indexed temporarily until crawlers recrawl and process the 404s.
- English guide URLs remain intact and continue to be indexed normally.

## Validation already done
- Ran production build successfully after changes:
  - `npm.cmd run build`
- Build output confirms only `/guides` and `/guides/[slug]` guide routes are generated.
