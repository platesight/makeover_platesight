# PlateSight 2.0 — Engineering Performance Report

## 1. Runtime & Bundle Cleanup
- **Single 3D Runtime (`three`):** Removed external `<model-viewer>` CDN injection (`lib/model-viewer-loader.ts`), obsolete `ajax.googleapis.com` preconnect (`app/layout.tsx`), and `<model-viewer>` typings (`types/model-viewer.d.ts`).
- **Single Animation Runtime (`gsap`):** Removed `framer-motion` (`npm uninstall framer-motion`) and `MotionConfig` wrapper (`components/theme-provider.tsx`), consolidating all reveals and transitions onto `gsap` + `ScrollTrigger`.
- **Single WebGL Context Discipline:** Both `/` (`Hero`) and `/demo` (`DemoModels`) use `ThreeDishStage`. On `/demo`, toggling a dish card unmounts and disposes any previous WebGL canvas before mounting the next card so at most one Three.js renderer exists per page.

## 2. Static Build Verification (`next build` — Next.js 16.2.4 Turbopack)
- `npx.cmd next typegen`: passed (`✓ Types generated successfully`).
- `npm.cmd run build`: compiled cleanly in **5.8s**, TypeScript check completed cleanly in **7.1s**, and generated all **22/22 routes** statically (`/` through `/work`, including SSG guide slugs) in **928ms**.

## 3. Adaptive 3D Resource & Loop Safeguards (`lib/performance-tier.ts` & `components/3d/three-dish-stage.tsx`)
- **Initial Tier Selection:** Desktop displays start at `High 3D` (`min(dpr, 2)`, antialias on); coarse-pointer phones (`< 768px`) cap initially at `Balanced 3D` (`min(dpr, 1.5)`); low-core/memory devices (`<= 2`) or crash-recovered sessions start at `Eco 3D` (`dpr: 1`, `antialias: false`, `autoRotate: false`).
- **Crash Recovery Order Bug Caught & Fixed During QA:** Initially `mark3DInitStart()` ran before `detectInitialPerformanceTier()`, causing first-time desktop loads to read `"pending"` and drop prematurely to `Eco 3D`. Reordering tier detection before arming the sentinel resolved the defect cleanly (verified `High 3D` live at `1440×900` in Playwright).
- **Visibility & GPU Disposal:**
  - `IntersectionObserver` pauses `requestAnimationFrame` whenever the canvas leaves the viewport (`threshold: 0.05`).
  - `document.visibilitychange` pauses rendering when backgrounded.
  - `disposeObject3D()` traverses every child geometry, material, and 11 texture map slots on dish transitions and unmount.
- **Soft Shadow Optimization:** Procedural `256×256` radial gradient contact shadow plane + unlit champagne turntable ring replace real-time shadow-map passes, eliminating multi-pass scene traversals.

## 4. Browser Runtime Verification (`http://localhost:3030`)
- Verified `Penne Pomodoro` (`pasta.glb`), `Omakase Nigiri Boat` (`sushi_boat_nigiri.glb`), `Samosa & Kachori Platter` (`samosa.glb`), `Chicken Raisukaree` (`wagamama_chicken_raisukaree_ar.glb`), and `Coolberg Peach Brew` (`Coolburgbeer.glb`) load and decode with Draco (`/draco/`) and KTX2 (`/`) decoders to `opacity: 1` with **0 console errors** and **0 uncaught page exceptions**.
