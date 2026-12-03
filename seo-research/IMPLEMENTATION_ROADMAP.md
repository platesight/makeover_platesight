# PlateSight SEO, AEO & GEO Implementation Roadmap

**Horizon:** Immediate Local Deployment (Phase A) + 30 / 60 / 90-Day Post-Launch Execution (Phases B–D)

---

## Phase A — Completed in Current Local Upgrade (Ready for User Review)
- Created `seo-research/` intelligence repository (`MASTER_STRATEGY.md`, `KEYWORD_MASTER_DATABASE.csv`, 9-sheet `KEYWORD_STRATEGY.xlsx`, local/national/international/competitor/technical/schema/conversion audits).
- Built reusable SSR-visible `FaqSection` (`components/seo/faq-accordion.tsx`) enforcing strict 1:1 visible-DOM <-> `FAQPage` JSON-LD parity across `/`, `/ai-waste-management`, `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/pune`, `/mumbai`, and `/tools/food-waste-calculator`.
- Upgraded `/ai-waste-management`, `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/`, `/pune`, and `/mumbai` with answer-first copy, comparison tables, cross-links, and 100% em-dash cleanup.
- Built interactive Food Waste & Cost Calculator (`/tools/food-waste-calculator`) with multi-currency (`INR ₹` / `USD $`) support and transparent formulas/assumptions.
- Tightened oversized guide SEO titles & meta descriptions, fixed `/about` duplicate brand title, corrected `/contact` heading hierarchy, updated `sitemap.xml`, `robots.txt` AI crawler rules, `llms.txt`, `llms-full.txt`, and `VideoJsonLd` coverage.

## Phase B — External Account Setup & Immediate Launch Verification (Days 1–14)
1. **Google Search Console & Bing Webmaster Tools Verification:** Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION` env variables in hosting before launch; submit `https://platesight.in/sitemap.xml`.
2. **IndexNow Ping:** Run `node scripts/indexnow-submit.mjs --all` immediately after production deploy to notify Bing / Copilot / AI-backed indexes of all updated canonical routes.
3. **Google Business Profile (Pune HQ):** Register & verify a single legitimate Pune headquarters service-area profile (`Software company`), listing Pune, Mumbai, and India service coverage with exact NAP consistency.
4. **Live Schema & Mobile CWV Inspection:** Run Google Rich Results Test and PageSpeed Insights on `/`, `/ar-menu-for-restaurants`, `/ai-waste-management`, and `/tools/food-waste-calculator` post-deploy.

## Phase C — Problem-Discovery Content & E-E-A-T Expansion (Days 15–60)
1. Publish next batch of verified deep-dive guides mapped in `CONTENT_CLUSTER_MAP.md` (`how-to-calculate-hotel-food-waste-cost-india`, `resort-and-destination-wedding-buffet-waste-india`, `it-park-corporate-buffet-and-mice-food-waste-india`, `interactive-menu-for-cafes-patisseries-and-bars-india`).
2. Add **approved, real deployment case studies** once clients grant permission (with verified metrics and named property permission only—never fabricated).
3. Add optional **AR Menu Readiness Checklist** interactive tool (`/tools/ar-menu-readiness`) for multi-branch restaurants evaluating selective vs. full menu digitization.

## Phase D — International & Multi-Currency Scaling (Days 60–90+, Prerequisite-Gated)
1. Confirm overseas onboarding workflows (remote 3D capture SOPs + shipping/commission/support SLA for kitchen pilots in UAE, Singapore, UK, US).
2. Implement Arabic + English bilingual/RTL readiness before targeting Saudi Arabia or Qatar commercial restaurant searches.
3. Launch localized currency/regulatory guides (`UAE ne'ma`, `Singapore NEA RSA`, `UK Simpler Recycling / GP%`, `California SB 1383`) with proper bidirectional `hreflang` annotations.
