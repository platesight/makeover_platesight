# PlateSight 2.0 — Three.js 3D & WebAR Architecture

Following `.agents/skills/three-js` and `.agents/skills/3d-web-scene-performance`, PlateSight 2.0 renders interactive 3D dishes using a single persistent vanilla Three.js WebGL context shared logically across `/` and `/demo`.

## 1. Renderer & Scene Pipeline (`components/3d/three-dish-stage.tsx`)
- **Single Persistent Context:** Uses one `THREE.WebGLRenderer({ alpha: true, antialias, powerPreference: "high-performance" })` with `SRGBColorSpace` output and `ACESFilmicToneMapping`. On `/demo`, clicking a dish activates `ThreeDishStage` exclusively on that single card and unmounts/disposes any previously open card so the browser never juggles multiple simultaneous WebGL contexts.
- **Hospitality Studio Lighting Rig:**
  - `PMREMGenerator` + `RoomEnvironment` IBL (`roomEnv` and `pmrem` disposed immediately after texture generation).
  - Warm restaurant key directional light (`0xfff3dc`), cool botanical bounce fill (`0xdbe7dc`), warm champagne rim light (`0xd9a86c`), and soft hemisphere ambient fill (`0xf6efe4` / `0x1b241e`).
  - Procedural soft contact shadow `PlaneGeometry` + champagne pedestal ring (`RingGeometry`) — avoids multi-pass shadow-map overhead and prevents shadow-map resize stalls on low-tier devices.
- **Asset Loaders & Decoders:**
  - Matching Three.js r187 decoders served statically from `public/`:
    - `DRACOLoader` configured with `setDecoderPath("/draco/")` (`draco_decoder.js`, `draco_decoder.wasm`, `draco_wasm_wrapper.js`).
    - `KTX2Loader` configured with `setTranscoderPath("/")` (`basis_transcoder.js`, `basis_transcoder.wasm`) and `detectSupport(renderer)` for `KHR_texture_basisu` models (`pasta.glb`, `samosa.glb`, `Coolburgbeer.glb`).
  - Automatic CDN fallback (`dish.fallbackModelUrl` -> `/models/pasta8k.glb`) if primary storage stalls past 15s or errors.
- **Normalization & GPU Memory Hygiene:**
  - `normalizeDishGroup` centers loaded meshes horizontally around `x = 0, z = 0`, grounds `min.y = 0` onto the pedestal plane, and normalizes extent (`0.34m` in hero, `0.32m` on `/demo` cards) while parsing `dish.viewer.cameraOrbit` cleanly.
  - Every dish switch cancels stale load tokens, stops active GSAP tweens on the outgoing `Group`, removes the outgoing object, and traverses every child mesh/material/texture via `disposeObject3D()` before mounting the incoming model.
- **Loop Power & Visibility Discipline:**
  - `IntersectionObserver` pauses the `requestAnimationFrame` loop when scrolled out of view; `document.visibilitychange` pauses when tabs are backgrounded.
  - `touch-action: pan-y` on the `<canvas>` allows one-finger page scrolling on mobile without OrbitControls hijacking vertical scroll.
  - `webglcontextlost` / `webglcontextrestored` listeners fall back cleanly to the WebP dish photograph + retry control without throwing uncaught exceptions.

## 2. Adaptive Performance Tier Engine (`lib/performance-tier.ts`)
One centralized config table (`TIER_CONFIGS`) governs every device knob:

| Tier | Badge Label | Max Pixel Ratio | Antialias | EnvMap Intensity | Auto-Rotate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `high` | `High 3D` | `min(dpr, 2)` | `true` | `1.12` | `true` |
| `balanced` | `Balanced 3D` | `min(dpr, 1.5)` | `true` | `1.0` | `true` (unless reduced motion) |
| `low` | `Eco 3D` | `1` | `false` | `0.85` | `false` |

- Coarse-pointer phones (`< 768px`) default cleanly to `balanced` to protect battery and thermals.
- Crash recovery sentinel (`sessionStorage` key `platesight_3d_crash_sentinel`) detects initial tier *before* arming `"pending"`, dropping cleanly to `low` only if a prior session crashed mid-init.
- Rolling 60-frame FPS monitor (`createFpsMonitor`) activates after an `1800ms` warmup window and steps down DPR once if sustained frame rate falls below `40 fps`.

## 3. Native WebAR Handoff (`lib/ar-launch.ts`)
- **Android (`isAndroid()`):** Builds an HTTPS Scene Viewer intent URL (`intent://arvr.google.com/scene-viewer/1.0?...&mode=ar_only&resizable=false`) using the active loaded GLB URL with safe fallback URL back to `/?dish=<slug>#showcase`.
- **iOS / iPadOS (`isIOS()`):** Uses Three.js `USDZExporter` (`parseAsync` with horizontal table plane anchoring `planeAnchoring: { alignment: "horizontal" }` and `maxTextureSize: 1024`) to pre-export and cache a `blob:` `.usdz` URL when the dish finishes loading, so tapping `View in AR` synchronously activates `<a rel="ar"><img /></a>` Apple Quick Look inside the user gesture.
- **Desktop & In-App WebViews:** Opens `ArQrModal` (`components/3d/ar-qr-modal.tsx`) with an inline SVG QR code (`/?dish=<slug>&ar=1#showcase`) and copy-link action so guests can hand off smoothly to Safari or Chrome.
