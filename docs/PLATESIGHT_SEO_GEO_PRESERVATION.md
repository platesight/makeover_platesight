# PlateSight — SEO & GEO Preservation Audit

## Preserved & Updated Inventory (`lib/seo/site.ts`, `app/sitemap.ts`, `app/robots.ts`)
- `STATIC_ROUTES` in `lib/seo/site.ts` registers all 14 active indexable routes (`/`, `/product`, `/how-it-works`, `/for-restaurants`, `/ai-waste-management`, `/3d-restaurant-menu`, `/ar-menu-for-restaurants`, `/guides`, `/pune`, `/mumbai`, `/about`, `/contact`, `/privacy`, `/terms`), automatically feeding `app/sitemap.ts` alongside the 4 static SSG guide slugs in `lib/seo/guides.ts`.
- `app/robots.ts` explicitly allows Googlebot, Bingbot, and AI/search crawlers listed in `CRAWLER_USER_AGENTS`.

## Schema.org & LLM Machine Context
- Global `@graph` (`components/seo/json-ld.tsx`): `Organization`, `WebSite`, `Person` (`#aditya-raj`, `#gandhaar-joshi`), `SoftwareApplication` (`/ar-menu-for-restaurants`), and `Service` (`/for-restaurants`).
- Per-page structured data: `WebPageJsonLd` with `BreadcrumbList` across all pages, `ModelJsonLd` on `/` (5 `DISH_CATALOG` items) and `/product` (all 6 `EXTENDED_DEMO_DISHES`), and `GuideJsonLd` on guide articles.
- LLM context files (`public/llms.txt` & `public/llms-full.txt`): updated on `2026-11-17` to match the new multi-page routes (`/product`, `/how-it-works`, `/for-restaurants`, `/ai-waste-management`), Three.js `0.187.0` + `USDZExporter` runtime, and factual company details without fabricated metrics or client names.

## Verified Permanent Redirects (`next.config.mjs`)
- `/demo`, `/demo/:path*`, `/work` -> `/product` (`permanent: true`, HTTP `308`)
- `/services` -> `/for-restaurants` (`permanent: true`, HTTP `308`)
- `/pricing`, `/pricing/:path*`, `/guides/3d-food-model-pricing-india` -> `/contact` (`permanent: true`, HTTP `308`)
