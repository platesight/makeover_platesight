# PlateSight — Responsive & Accessibility QA

Verification Method: Playwright MCP headful Chromium checks on production `next start -p 3030` across `1440×900`, `768×1024`, `375×812`, and `320×568` viewports.

## Observed Viewport Results
- **`1440×900` (Desktop):** Single floating pill header (`PlateSight` + 5 route links + `Contact us`), asymmetric linen editorial column + un-dimmed garden 3D portal on `/`, clean two-column `/product` dish ledger & stage, `/about`, and `/contact`.
- **`768×1024` (Tablet):** Responsive stacked hero with compact mobile/tablet horizontal dish selector pills below the crystal viewport shelf, menu toggle button reachable (`>= 44px`).
- **`375×812` & `320×568` (Mobile):** Checked `scrollWidth - innerWidth === 0` (`width: 320, scrollWidth: 320, overflowX: 0`) with above-the-fold visibility for headline, CTA buttons, and live 3D dish portal.

## Accessibility & Focus Hygiene
- All interactive controls meet touch-target minimums (`min-h-[44px]` to `min-h-[48px]`).
- Global focus ring uses high-contrast burnished brass (`#8A612B` on light surfaces) switching to champagne (`#DFC295`) inside `.surface-cinema` dark bands.
- `ArQrModal` implements keyboard focus trapping (`Tab`), `Escape` dismissal, `copied` state reset on close, and selectable URL fallback input for in-app browsers.
- Contact form enforces inline `role="alert"` field validation focused automatically onto the first invalid field (`contact-name-error`, `contact-business-error`, `contact-email-error`).
