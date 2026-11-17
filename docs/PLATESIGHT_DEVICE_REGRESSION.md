# PlateSight Multi-Viewport & Functional Regression Report

Verified against the final production build (`npm run build` -> `next start -p 3030`) using Chromium Playwright across Desktop, Tablet, and Mobile viewports.

## 1. Viewport Layout & Horizontal Overflow Matrix

| Viewport | Route | `scrollWidth` vs `clientWidth` (`overflowX`) | Visual & Seating Verification |
| :--- | :--- | :--- | :--- |
| Desktop (`1440×900`) | `/` | `0` (`scrollWidth === clientWidth`) | `Penne Pomodoro` (`pasta-hero.glb`) sits naturally on wooden garden table with zero board artifact; `.atelier-crystal-shelf` sits cleanly below canvas |
| Tablet (`768×1024`) | `/` | `0` | Hero text and dining portal stack without clipping; table perspective offset seats pasta cleanly above shelf |
| Mobile (`375×812`) | `/` | `0` (`375 === 375`) | Mobile portrait crop lifts oak table above shelf; spatial AR visor logo and toggle fit comfortably |
| Small Phone (`320×568`) | `/` | `0` (`320 === 320`) | Zero horizontal scroll or layout overflow |
| Desktop (`1440×900`) | `/product` | `0` | H1 (`"Rotate every plated dish. Place it on the table."`) and showcase render cleanly |

## 2. Interactive & Modal Regression Checks

- **Dish Switcher Radiogroup (`/`)**: Switching `Penne Pomodoro` -> `Omakase Nigiri Boat` -> `Penne Pomodoro` via `[role="radiogroup"]` (`Tasting table preview`) updated `.atelier-crystal-shelf` state accurately on both transitions (`dish2HasNigiri: true`, `dish1HasPenne: true`).
- **Scrolled Fixed-Position Overlay (`ArQrModal`)**: After scrolling down `300 px` on `/` and opening `"View in AR"`:
  - `Place Penne Pomodoro in AR` dialog stayed pinned to viewport coordinates (`top: 174.25 px`, `bottom: 725.75 px` within `900 px` height), confirming `.ps-page-enter` opacity-only animation does not break `position: fixed`.
  - `"Copy mobile AR link"` button remained completely inside viewport (`top: 646.75 px`, `bottom: 692.75 px`, `46 px` height).
  - Close button (`button[aria-label="Close AR phone handoff dialog"]`) dismissed the modal cleanly.
- **Contact Form (`/contact`)**: Verified form markup (`hasForm: true`), `requiredCount: 3`, and `checkValidity() === false` before required fields are populated.

## 3. Route Availability & Console Cleanliness

- **Active Routes Returning HTTP `200`**: `/`, `/product`, `/how-it-works`, `/for-restaurants`, `/about`, `/contact`, `/3d-restaurant-menu`, `/ar-menu-for-restaurants`, `/ai-waste-management`, `/mumbai`, `/pune`, `/guides`, `/guides/ar-menu-benefits-for-restaurants`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.svg`, `/apple-icon.png`.
- **Unknown Guide Slug Fallback**: `/guides/non-existent-guide-slug` returned HTTP `404` (`dynamicParams = false`).
- **Browser Errors During Playwright Suite**: `consoleErrors: []` (`0`), `pageErrors: []` (`0`).

## 4. Build & Lint Notes

- `npm run lint` (`eslint .` using ESLint 9 flat config `eslint.config.mjs`) completed with exit code `0` (`0` errors, `2` warnings).
- `npx tsc --noEmit` completed with exit code `0`.
- `npm run build` (`next build` on Next.js 16.2.4 Turbopack) completed with exit code `0` (`26/26` static/SSG routes).
