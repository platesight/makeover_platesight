# PlateSight Technical SEO & Crawlability Audit

**Scope:** Local `makeover_platesight` (`app/`, `components/`, `lib/seo/`, `next.config.mjs`, `public/`)  
**Audit Date:** 2026-12-03

---

## 1. Indexability, Robots, Sitemap & Canonicals

| Area | Current Status | Findings & Actionable Fixes |
| :--- | :--- | :--- |
| **`app/robots.ts`** | Good foundation (`allow: "/"`, `disallow: "/api/"`, explicit AI & search bots, sitemap & host declared). | Expand `CRAWLER_USER_AGENTS` in `lib/seo/site.ts` with `Perplexity-User`, `Claude-Web`, `Claude-SearchBot`, `DuckAssistBot`, `Meta-ExternalAgent` for full AI search clarity. |
| **`app/sitemap.ts`** | Deduplicates routes cleanly, includes static routes + all 9 guide routes. | Register new `/tools/food-waste-calculator` route in `STATIC_ROUTES` (`priority: 0.85`). |
| **Canonical URLs** | `metadataBase` set to `https://platesight.in`; query parameters (`/product?dish=...&ar=1`) canonicalize cleanly to `/product`. | Clean. Preserve zero duplicate trailing-slash / parameter indexing issues. |
| **Meta Robots** | Root layout allows `index: true, follow: true` with `max-image-preview: large`, `max-video-preview: -1`, `max-snippet: -1`. | Clean across all indexable routes. |

---

## 2. Metadata & Heading Hierarchy Issues Detected

1. **Duplicate Brand Name on `/about`:** `title: "About PlateSight & Co-founders"` combined with `template: "%s | PlateSight"` yields `"About PlateSight & Co-founders | PlateSight"`. -> Change to `"About & Co-founders"`.
2. **Oversized Titles (>65 chars) on Guides:** All 5 AI waste guides in `lib/seo/guides.ts` exceed 90 chars with `| PlateSight` (e.g., 106 chars on `banquet-buffet-food-waste-reduction-india`), plus `/guides` (`66` chars) and `local-seo-for-restaurants-india` (`67` chars). -> Add optional concise `seoTitle?: string` / `metaDescription?: string` in `GuideEntry` (or tighten `generateMetadata` in `app/guides/[slug]/page.tsx`) so `<title>` stays crisp (`<= 60` chars) and `<meta name="description">` stays `<= 158` chars while visible `<h1>` stays rich!
3. **Default `ogImageAlt` Leak:** Pages inheriting `buildPageMetadata` without custom `ogImageAlt` (like `/pune`, `/mumbai`, `/contact`, `/about`, `/guides`) receive `"PlateSight — Interactive 3D & AR Menus for Restaurants"`, even when describing dual products or kitchen AI. -> Make default neutral (`"PlateSight Hospitality Technology: 3D & AR Menus and AI Food-Waste Analytics"`) and remove em-dashes.
4. **Article OG Dates:** `app/guides/[slug]/page.tsx` sets `type: "article"`, so emit `publishedTime`, `modifiedTime`, and `authors` on article metadata.
5. **Heading Hierarchy Skip on `/contact`:** Standalone `/contact` page jumps from `<h1>` inside `ContactForm` directly to Footer `<h3>` with zero `<h2>`. -> Add clean `<h2>` sub-sections in `ContactForm` (e.g., `Send an enquiry` / `Direct channels & office details`) or proper landmark hierarchy.

---

## 3. SSR Rendering, Image Optimization & Clean Copy

1. **Invisible FAQ Schema:** `/`, `/ai-waste-management`, `/ar-menu-for-restaurants`, and `/3d-restaurant-menu` emit `FaqJsonLd` without rendering visible Q&As in SSR HTML. -> Render visible `<details>` / `<summary>` `FaqSection` synced 1:1 with `FaqJsonLd`.
2. **`/product` Dish SSR Visibility:** Currently only `selectedDish` (`Penne Pomodoro`) details appear in initial HTML. -> Render a clean SSR Dish Index Summary / specification strip for all 5 catalog dishes so crawlers see every dish description, plating size, and AR/3D summary without executing JS.
3. **Customer-Facing Hardware Architecture Removal:** Clean internal hardware engineering descriptions (edge compute units, camera mounts, Draco/KTX2 internals, framework names) from `WasteManagementSection`, guides, `json-ld.tsx`, and `public/llms*.txt`, replacing them with verified business outcomes and operational capabilities.
4. **Em-Dashes (`—`) Cleanup:** Replace all em-dashes across customer-facing pages, titles, alt attributes, manifests, metadata, and `llms*.txt` with commas, colons, or periods.
5. **Factual Dish Dimension Sync:** Fix `"28x14 cm nigiri boat"` in `public/llms-full.txt` to match `lib/dishes.ts` (`46 x 16 cm` `Omakase Nigiri Boat`).
