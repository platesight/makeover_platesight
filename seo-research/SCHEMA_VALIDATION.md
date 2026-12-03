# PlateSight Structured Data & Schema.org Validation Report

**Audit Date:** 2026-12-03  
**Schema Components Inspected:** `components/seo/json-ld.tsx`, `webpage-json-ld.tsx`, `guide-json-ld.tsx`, `model-json-ld.tsx`, `faq-json-ld.tsx`, `video-json-ld.tsx`

---

## 1. Current Schema Inventory & Compliance Findings

| Schema Type | Current Location | Findings Before Fixes | Resolution Planned / Applied |
| :--- | :--- | :--- | :--- |
| **`Organization`, `WebSite`, `Person`** | Global (`app/layout.tsx` via `JsonLd`) | `WebSite.description` omitted AI Waste Management; `Organization` description included `"—"` and `#ai-food-waste-platform` listed `"on-site edge AI compute"`. Founders (`Aditya Raj`, `Gandhaar Joshi`) & Pune address accurate. | Keep global brand/person graph crisp, accurately reflect both products on `WebSite` & `Organization`, keep Pune `PostalAddress` & India `areaServed`. |
| **`SoftwareApplication` & `Service`** | Global (`json-ld.tsx`) | `#ai-food-waste-platform` referenced internal hardware architecture (`edge AI compute`), lacked visible alignment on `/ai-waste-management` for properties/events/cost estimation. Neither `SoftwareApplication` emitted fabricated reviews/ratings (good!). | Refine `#webar-platform` and `#ai-food-waste-platform` descriptions and `featureList` to match visible customer-facing outcomes (`food item-wise`, `event-wise`, `property comparison`, `cost impact estimation`, `guest-count indicators`). |
| **`FAQPage` (`FaqJsonLd`)** | `/`, `/ai-waste-management`, `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/guides/[slug]` | **Violated visible-content parity on 4 pages:** JSON-LD existed on `/`, `/ai-waste-management`, `/ar-menu-for-restaurants`, and `/3d-restaurant-menu` while zero Q&A items appeared in visible DOM! Also absent from `/pune`, `/mumbai`, `/tools/food-waste-calculator`. | Render semantic visible `FaqSection` (`<details>` / `<summary>` in SSR HTML) matching `FaqJsonLd` **1:1** on every page where `FaqJsonLd` is rendered (`/`, `/ai-waste-management`, `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/pune`, `/mumbai`, `/tools/food-waste-calculator`, and `/guides/[slug]`). |
| **`VideoObject` (`VideoJsonLd`)** | `/ai-waste-management` only | `platesight-ar-menu-reel.mp4` is visibly embedded on `/`, `/how-it-works`, and `/ar-menu-for-restaurants` without `VideoObject` schema. | Add `VideoJsonLd` (including valid `duration`, `thumbnailPath`, `contentPath`, and `transcript`) to `/`, `/how-it-works`, and `/ar-menu-for-restaurants`. Check actual MP4 durations before setting `duration`. |
| **`3DModel` (`ModelJsonLd`)** | `/`, `/product` | Contained em-dash (`${dish.name} — 3D Dish Preview`) and `/product` hid 4 of 5 dish descriptions behind client tabs. | Remove em-dash in `ModelJsonLd` name (`${dish.name}: 3D Dish Preview`) and render SSR dish spec summary on `/product`. |
| **`WebPage` & `BreadcrumbList`** | All pages (`WebPageJsonLd`) | Emits clean `@id`-linked `BreadcrumbList`, `WebPage` (`inLanguage: "en-IN"`). Guides omitted visible breadcrumb navigation in DOM. | Add clean visible breadcrumb trail on guide pages and `/tools/food-waste-calculator`, keeping URLs 100% canonical. |

---

## 2. Strictly Prohibited Schema Patterns Verified Absent

- Zero fabricated `AggregateRating`, `Review`, or star ratings.
- Zero invented `price`, `priceCurrency`, or SaaS subscription tiers not displayed on-site.
- Zero fake local office `LocalBusiness` nodes for unverified Mumbai/international street addresses.

## 3. Automated Build HTML Validation Plan

In Phase 4, run a script parsing every `<script type="application/ld+json">` tag inside `.next/server/app/**/*.html` to confirm:
1. 100% valid `JSON.parse()` across all static and dynamic pages.
2. Zero `AggregateRating`, zero `@type: "Review"`, zero `em-dash` characters inside schema text, and zero occurrences of `edge AI`.
3. Every question string inside every `FAQPage` JSON-LD block is literally present inside the visible HTML text outside `<script>` tags on that exact route!
