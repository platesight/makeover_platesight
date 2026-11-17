# PlateSight 2.0 — Responsive Layout Strategy

Designed across mobile (`320px`–`430px`), tablet (`768px`–`1024px`), and desktop (`1280px`–`1920px+`) viewports with zero horizontal page overflow (`document.documentElement.scrollWidth === window.innerWidth` confirmed in Playwright at `320px`, `375px`, `1024px`, `1440px`, and `1920px`).

## Breakpoint Composition

### 1. Desktop (`lg:` `>= 1024px`, tuned cleanly at `1280px` & `1440px`)
- Full Hero Console fits comfortably within a single `1440×900` initial fold:
  - Integrated top architectural bar: `Logo` | `ps-glass-dock` 5-link center strip | `Contact us` pill.
  - Left `56px` vertical functional section rail (`Showcase`, `How it works`, `Integration`, `Kitchen AI`, `Contact`).
  - 12-column main grid:
    - `lg:col-span-4`: Eyebrow, H1 (`See the dish before it arrives.`), subtitle, primary buttons (`Explore experience`, `Watch demo`), and bottom-left sculpted summary card (`01 / 05` + overlapping circular dish switcher).
    - `lg:col-span-5`: `400px`-tall `ThreeDishStage` Three.js interactive canvas over Reference A garden backdrop + soft dish watermark behind geometry.
    - `lg:col-span-3`: Floating dish detail card + full-width `View in 3D` and `View in AR` grid.
  - Bottom horizontal carousel uses `lg:flex-1 lg:min-w-0` so all 5 dishes (`Penne Pomodoro`, `Omakase Nigiri Boat`, `Samosa & Kachori Platter`, `Chicken Raisukaree`, `Coolberg Peach Brew`) fill the console footer evenly between `<` and `>`.

### 2. Tablet (`md:` `768px`–`1023px`)
- Top bar simplifies cleanly to Brand Logo left + `Contact us` CTA + `44×44px` hamburger menu button right (`lg:hidden` collapsible grid menu inside the console).
- Vertical left rail hides cleanly below `lg` so content preserves full horizontal width.
- 3-zone grid stacks vertically (`Editorial + Summary Card -> Centered 340px ThreeDishStage -> Dish Detail Card + Dual Buttons`), keeping every card crisp with zero cramping.
- Carousel switches to horizontally scrollable `snap-x snap-mandatory` cards with `<` / `>` step controls.

### 3. Mobile (`320px`–`639px`)
- Outer glass console drops heavy full-panel `backdrop-filter` below `768px` (`rgba(14, 18, 15, 0.80)`) to avoid Android/iOS GPU composition contention alongside WebGL.
- Canvas height adjusts to `215px` (`sm:340px`) with `touch-action: pan-y` on the Three.js `<canvas>` so vertical finger scrolling never locks inside the 3D stage.
- Primary `View in 3D` and `View in AR` actions sit immediately beneath the dish detail card and carousel remains horizontal swipeable (`overscroll-x-contain`).
- Secondary sticky header (`components/layout/header.tsx`) stays hidden while the hero console navigation is visible at scroll `y = 0`, revealing a compact glass nav pill (`420px+` scroll) paired with a full-height accessible mobile drawer.
