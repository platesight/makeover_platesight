# PlateSight Codebase & Runtime Performance Optimization

## 1. WebGL & Three.js Rendering Pipeline

### True Demand-Driven Idle Rendering (`components/3d/three-dish-stage.tsx`)
- Replaced continuous 60 Hz `controls.autoRotate` idle looping with a demand-driven `scheduleRender()` scheduler. Once the entrance motion settles, `controls.autoRotate` stops (`false`) so idle GPU/CPU usage drops to `0%`.
- Disabled continuous shadow regeneration via `renderer.shadowMap.autoUpdate = false`, rendering the shadow map only when lighting/model state changes.
- Configured `touchAction` explicitly on the canvas stage (`"none"` during `inspectMode`, `"pan-y"` when scrolling normally) so vertical page scrolling on mobile is never trapped.
- Cleared network load error state cleanly on retry/recovery instead of leaving a stale error sentinel blocking fallback rendering.
- Killed active `camera.position` GSAP tweens on teardown and extended `disposeObject3D` to dispose all material texture maps (`map`, `normalMap`, `roughnessMap`, `metalnessMap`, `emissiveMap`, `aoMap`, etc.) in addition to geometries and materials.

### Shared Loader & Bounded GPU/Blob Caches
- **`lib/three/stage-pool.ts`**:
  - Introduced a singleton `sharedGltfLoader` configured with `setWorkerLimit(Math.min(2, hw))`.
  - Used a `WeakSet` for per-renderer `detectSupport` tracking to prevent redundant Draco/KTX2 capability probes.
  - Bounded decoded asset buffer caching to `MAX_BUFFER_CACHE = 4`.
- **`lib/ar-launch.ts`**:
  - Bounded `usdzUrlCache` to `MAX_USDZ_CACHE = 3`, revoking evicted `blob:` URLs via `URL.revokeObjectURL`.
  - Used a `1×1` transparent SVG `data:` URI inside `triggerQuickLookLink` with a `1000 ms` DOM anchor cleanup timer.
  - Added an `https://` protocol guard before invoking Android Scene Viewer (`!resolvedUrl.startsWith("https://")`).

### Hardware Tiering & Adaptive FPS Downgrade (`lib/performance-tier.ts`)
- Capped `high` tier `maxPixelRatio` at `1.5` (avoiding costly 2x–3x Retina fragment overdraw on desktop/laptop panels).
- Fixed `createFpsMonitor`:
  - Added `continuous` guard so idle/demand frames do not falsely count as frame drops.
  - Widened slow-frame `delta` acceptance ceiling to `<= 2000 ms` after a `1.5 s` warmup window so stalled GPUs are actually measured rather than ignored.
  - Added a fast-bail path (`6` consecutive slow frames or `< 18 FPS`) that drops directly to `"low"` alongside the standard `20`-frame evaluation.

## 2. React, Next.js & Asset Delivery Optimizations

- **Lazy Modal Chunking (`components/sections/hero.tsx`, `components/sections/product-showcase.tsx`)**: Loaded `ArQrModal` dynamically with `next/dynamic` (`qrModalMode !== null`), keeping QR generation JS out of initial hydration. Also ensured iOS USDZ warm timers clear on unmount.
- **Font Pruning (`app/layout.tsx`)**: Removed unused italic `Cormorant_Garamond` faces (`-38.4 KB` font preload) and unused `700` weight.
- **Unnecessary Providers & Components Removed**: Uninstalled `next-themes` (`ThemeProvider`), deleted unused `components/theme-provider.tsx` and unused `components/ui/{card,container,motion,section}.tsx`, and simplified `app/template.tsx` to `<div className="ps-page-enter">{children}</div>`.
- **Media & Video Loading**:
  - Updated `<video>` elements in `components/sections/home-chapters.tsx`, `components/sections/dining-experience.tsx`, `components/sections/waste-management.tsx`, and `app/ar-menu-for-restaurants/page.tsx` from `preload="metadata"` to `preload="none"`.
  - Converted `pinkmonster.jpg` (`233 KB`) to `public/images/dishes/pinkmonster.webp`, cropped `public/images/dishes/pasta-pomodoro.webp`, and removed unreferenced `public/images/dishes/pasta.webp` and `29.9 MB` `public/models/pinkmonstermodel.glb`.
  - Kept `40×40` dish switcher thumbnails crisp and static without optimizer transforms via `unoptimized`.
  - Removed global `<link rel="preconnect" href="https://bucket.demo.platesight.in">` from `app/layout.tsx` so non-3D routes do not open eager TLS sockets.

## 3. Fixed Overlay Bug Fix (`app/globals.css`, `components/3d/ar-qr-modal.tsx`)

- **Fixed-Position Trap Removed**: Removed `transform: translateY(...)` from `@keyframes ps-page-enter` in `app/globals.css` (using opacity-only fade). Previously, keeping a transform fill on `.ps-page-enter` created a transformed containing block that shifted `position: fixed` overlays (`ArQrModal`) upward when the user had scrolled down.
- **Short-Viewport Modal Safety**: Added `max-h-[92dvh] overflow-y-auto` on `dialogRef` in `components/3d/ar-qr-modal.tsx` so the modal remains scrollable and never clips on compact screens.
