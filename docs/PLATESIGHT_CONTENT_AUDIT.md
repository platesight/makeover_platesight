# PlateSight Content & Claim Audit

## Audit Scope
Audited both the local repository (`master` at `d1c312b`) and the diverged live production branch (`origin/master` at `f0a28ab`, `https://www.platesight.in/`), plus `public/llms.txt`, `public/llms-full.txt`, and `lib/seo/guides.ts`.

## Claims & Assets Removed or Rewritten
| Item Audited | Previous Location | Action Taken |
| :--- | :--- | :--- |
| `+34% Avg Signature Lift`, `+38% Add-On Rate`, `+28% Reorder Rate`, `4.2X ENGAGEMENT MULTIPLIER`, `+32.4% AOV`, `Proven 30% increase` | `origin/master` hero/flow/pricing; `HEAD` `before-after.tsx`, `product-showcase.tsx`, `llms.txt`, `guides.ts`, `app/3d-restaurant-menu/page.tsx` | **Removed completely.** Replaced with qualitative descriptions of visual portion clarity. |
| `< 0.18s` / `< 200ms` latency, `14,200 Tris`, `4K/8K PBR`, `Sub-1.5MB`, `45 min setup`, `95+ Lighthouse`, `10,000+ simultaneous sessions` | `origin/master` hero/how-it-works/services; `HEAD` `services.tsx`, `trust.tsx`, `portfolio.tsx` | **Removed.** Note: real GLB inspection proved sizes range from `0.80 MB` (`sushi_boat_nigiri.glb`) and `0.96 MB` (`pasta.glb`) to `5.77 MB` (`wagamama_chicken_raisukaree_ar.glb`), and tris range from `36,585` to `239,454`. |
| Fake `AURA \| RESTAURANT ANALYTICS` dashboard mockup | `public/images/dashboard-mockup.png`, `product-showcase.tsx` | **Deleted file & component.** Replaced with genuine PlateSight AI Waste Management video & screenshot (`waste-management-poster.webp` & `.mp4`). |
| Unverified client badges (`Terra`, `BrewBurg`, `Urban Bistro`, `Roots & Co.`, `The Daily Grind`, `Saffron`, `Olive & Fig`, `Coastal`) | `components/sections/portfolio.tsx`, `ar-showcase.tsx` | **Removed fabricated stats/clients.** `/work` now highlights verified live demos (`demo.platesight.in` & AI Waste Management walkthrough). |
| Public pricing tiers (`₹999`/`₹1,999`/`₹3,499`, `₹2,800`/`₹4,000`, `₹8,000/mo`, `₹169`/`₹250` per model) & Razorpay/SaaS checkout language | `components/sections/pricing.tsx`, `app/services/page.tsx`, `terms-content.tsx`, `lib/seo/guides.ts`, `json-ld.tsx` | **Deleted `pricing.tsx`**, removed `Starting at ₹999.` from `/services`, removed `3d-food-model-pricing-india` guide, added `308` redirects from `/pricing` -> `/contact`, rewrote `terms-content.tsx`. |
| Placeholders (`"3D Preview Area"`, `"[AR Visualization Demo]"`, `"Demos coming soon"`) | `app/3d-restaurant-menu/page.tsx`, `app/ar-menu-for-restaurants/page.tsx`, `demo-hero.tsx` | **Replaced** with real dish previews, walkthrough video, and links to `/demo` and `/#showcase`. |
| Ramoji Film City / Dolphin Group mentions | Explicit brief exclusion | **Verified zero occurrences** across source files, videos, `.vtt` captions, and `docs/`. |

## Homepage Copy Architecture (9 Sections)
1. **Hero (`components/sections/hero.tsx`):** `A menu worth exploring.` + concise 1-sentence pitch + live 3D dish & carousel.
2. **How it works (`components/sections/how-it-works.tsx`):** 3 clear steps (`Scan the menu`, `Explore the dish in 3D`, `Place it on the table with AR`) + demo links.
3. **The dining experience (`components/sections/dining-experience.tsx`):** Guest table journey + real 0:39 tabletop AR video (`platesight-ar-menu-reel.mp4`).
4. **Made for restaurants (`components/sections/for-restaurants.tsx`):** Honest operational benefits without conversion guarantees.
5. **How PlateSight creates 3D dishes (`components/sections/creation-process.tsx`):** Plain-English 5-stage workflow + sample dish links.
6. **AI Waste Management (`components/sections/waste-management.tsx`):** `Understand what gets left behind.` + computer vision & weight logging + real 1:55 walkthrough video.
7. **Founders (`components/sections/founders.tsx`):** Equal co-founder cards for Aditya Raj and Gandhaar Joshi.
8. **Contact (`components/sections/contact-form.tsx`):** `Let's talk about your menu.` + accessible inquiry form + WhatsApp/email links.
9. **Footer (`components/layout/footer.tsx`):** Minimal links, Pune location, legal pages, social links.
