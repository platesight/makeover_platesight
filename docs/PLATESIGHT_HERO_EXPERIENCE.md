# PlateSight 2.0 — Hero Experience & Console Architecture

Component: `components/sections/hero.tsx`
Entrance Overlay: `components/sections/intro-overlay.tsx`

## 1. First-Visit Brand Intro (`IntroOverlay`)
- **Purpose:** Creates a brief, deliberate arrival beat tying brand identity directly to real asset loading without delaying repeat navigation.
- **Asset & Session Gating:**
  - Checks `sessionStorage.getItem("platesight_intro_seen")` and `window.matchMedia("(prefers-reduced-motion: reduce)")` on mount. Returning visits and reduced-motion users skip immediately.
  - Displays the PlateSight emblem with a champagne specular sweep across the dark glass panel (`1.05s` GSAP timeline), monitoring both `heroBgReady` (`onLoad` on `hero-restaurant-garden.webp`) and Three.js `viewerStatus === "ready"`.
  - Enforces a strict `1500ms` maximum ceiling so slow connections never block page interaction, plus an accessible `Skip intro` button (`min-h-[44px]`) and `Escape` key handler.

## 2. Spatial Composition of the Hero Console
The Hero combines **Reference A** (background environment), **Reference B** (floating smoked-glass interface & carousel), and **Reference C** (sculpted dock bar, functional vertical icon rail, layered depth typography, and bottom-left summary card):

1. **Integrated Top Architectural Bar:**
   - Left: `PlateSight` brand logo (`<Logo href="/" />`).
   - Center: Recessed glass dock (`ps-glass-dock`) containing the 5 primary navigation links (`Product`, `How it works`, `For restaurants`, `About`, `Contact`).
   - Right: Champagne `Contact us` CTA pill (`/contact`) + mobile drawer toggle (`44×44px`).
2. **Left Functional Icon Rail (`hidden lg:flex`):**
   - 5 section jump buttons (`#showcase`, `#how-it-works`, `#integration`, `#waste-management`, `#contact`) driven by a live `IntersectionObserver` highlighting the visible section in warm champagne (`#E2C59B`).
3. **3-Zone Main Product Stage:**
   - **Left Editorial Zone (`lg:col-span-4`):**
     - `H1`: `See the dish before it arrives.`
     - Subtitle explaining interactive 3D inspection and mobile AR placement.
     - Actions: `Explore experience` (`#how-it-works`) and `Watch demo` (`#dining-experience`).
     - Sculpted summary card displaying the live dish index (`01 / 05`) and overlapping circular thumbnails for instant one-click switching across the 5 dishes.
   - **Center Three.js 3D Stage (`lg:col-span-5`):**
     - Low-opacity serif italic watermark (`selectedDish.shortName`) layered cleanly behind `<ThreeDishStage />` for Reference C spatial depth.
     - Real interactive Three.js dish model sitting over a soft contact shadow and champagne turntable ring, with `Drag to rotate 360°`, quality tier badge (`High 3D` / `Balanced 3D` / `Eco 3D`), and `Reset 3D view` button.
   - **Right Floating Dish Card & Primary Actions (`lg:col-span-3`):**
     - Frosted detail card (`aria-live="polite"`) displaying category, dish title, circular `↗` link to `/demo?dish=<slug>`, description, and portion metadata (`dimensionsCm`, browser AR note).
     - Prominent `View in 3D` (zoom/inspect toggle) and `View in AR` (`launchNativeAr` trigger) controls.
4. **Bottom Horizontal Dish Carousel (`role="region"`, `aria-roledescription="carousel"`):**
   - Full-width desktop distribution (`lg:flex-1`) and smooth snap scrolling on mobile/tablet across all 5 `DISH_CATALOG` signature dishes (`Penne Pomodoro`, `Omakase Nigiri Boat`, `Samosa & Kachori Platter`, `Chicken Raisukaree`, `Coolberg Peach Brew`), complete with `<` / `>` buttons and Left/Right/Home/End keyboard navigation.
