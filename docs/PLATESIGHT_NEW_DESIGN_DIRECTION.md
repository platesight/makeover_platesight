# PlateSight 2.0 — Design Direction

## Visual Synthesis (References A, B, and C)
PlateSight 2.0 merges three direct visual inputs into an original hospitality-technology web identity centered around live interactive 3D food:

1. **Reference A — Natural Dining Atmosphere (`public/images/hero-restaurant-garden.webp`):**
   - Full-bleed photograph of the Japanese-style garden dining pavilion featuring warm recessed timber lighting, floor-to-ceiling glass architecture, stone pond landscaping, lush foliage, and a central timber dining table.
   - Treated with subtle desktop pointer parallax (`±14px` X, `±10px` Y via `gsap.quickTo`, disabled under `prefers-reduced-motion: reduce` and coarse touch pointers) and a calibrated directional botanical scrim (`linear-gradient`) that keeps the sunlit architecture visible without compromising foreground contrast.
2. **Reference B — Floating Smoked-Glass Product Console (`ps-glass-console`):**
   - A large rounded floating smoked-glass interface suspended over the dining environment (`rounded-[26px]` on mobile scaling to `rounded-[40px]` on desktop).
   - Specular top highlight rim (`inset 0 1px 0 rgba(244, 239, 230, 0.18)`), balanced desktop `backdrop-filter: blur(20px)`, integrated header bar, glowing golden pedestal turntable ring (`RingGeometry(0.22, 0.2235, 64)`), right dish info card, dual `View in 3D` / `View in AR` actions, and horizontal dish selector carousel.
3. **Reference C — Architectural Framing & Depth Composition:**
   - **Recessed Top Navigation Dock (`ps-glass-dock`):** Single cohesive dark pill dock housing top-level anchors inside the top console frame between the left `PlateSight` brand mark and right `Contact us` CTA.
   - **Functional Left Vertical Section Rail:** Persistent desktop quick-navigation rail (`3D & AR Showcase`, `How PlateSight works`, `Restaurant integration`, `Kitchen waste tracking`, `Contact PlateSight`) synced with live scroll position via `IntersectionObserver`.
   - **Layered Depth Typography:** Soft italic display title (`selectedDish.shortName`) layered cleanly behind the live Three.js dish geometry inside the center viewport to create depth without competing with editorial copy.
   - **Bottom-Left Sculpted Summary Card:** Live `01 / 05` tabular dish counter paired with overlapping circular dish avatars allowing one-click jumps between models.

## Alternating Full-Page Cadence (10 Sections)
Below the hero console, the page alternates cleanly between tactile light parchment/stone (`#F4EFE6` / `#EAE2D3`) and deep botanical olive/obsidian (`#1B241E` / `#121714`) sections:
1. Hero & Interactive 3D Console (`components/sections/hero.tsx`)
2. How PlateSight Works (`components/sections/how-it-works.tsx`)
3. AR Table Experience (`components/sections/dining-experience.tsx`)
4. Made for Restaurants (`components/sections/for-restaurants.tsx`)
5. 3D Dish Capture & Preparation (`components/sections/creation-process.tsx`)
6. Restaurant Integration & Table QR Preview (`components/sections/restaurant-integration.tsx`)
7. Kitchen Food-Waste Intelligence (`components/sections/waste-management.tsx`)
8. Founders (`components/sections/founders.tsx`)
9. Contact / Consultation (`components/sections/contact-form.tsx`)
10. Footer (`components/layout/footer.tsx`)

## Non-Negotiable Content & Authenticity Rules
- Zero invented client logos, conversion lift percentages (`+34%`, `4.2x`), latency guarantees (`< 0.18s`), polygon/texture claims (`14,200 tris`), or pricing/payment UI (`/pricing` permanently 308-redirects to `/contact`).
- Genuine visual proof throughout: real Three.js `.glb` models, real tabletop AR video (`platesight-ar-menu-reel.mp4`), real AI waste-management walkthrough video (`waste-management-walkthrough.mp4`), and real co-founder profiles (Aditya Raj and Gandhaar Joshi).
