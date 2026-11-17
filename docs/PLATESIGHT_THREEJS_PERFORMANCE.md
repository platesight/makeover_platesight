# PlateSight — Three.js & Low-End Mobile Performance Architecture

Runtime Stack: `three` `0.187.0`, `OrbitControls`, `DRACOLoader` (`/draco/`), `KTX2Loader` (Basis Universal), `USDZExporter`.

## 1. Metric 1:1 Scale Preservation vs Display Normalization
- `prepareDishGroups` (`components/3d/three-dish-stage.tsx`) centers `gltf.scene` on X/Z and grounds `minY = 0` at exact `1:1` meters (`metricRoot`), then wraps it in a separate `PlateSightDisplayRoot` scaled by `maxCircumradius / effectiveRadius` for uniform browser viewing.
- Native iOS AR export (`lib/ar-launch.ts`) passes `metricRoot` untouched to `USDZExporter`, preventing display-scale distortion on real restaurant tables, and wires `USDZExporter.setTextureUtils(WebGLTextureUtils)` so KTX2-compressed GLB models export textures reliably to Quick Look.

## 2. Sunlit Hospitality Grounding
- Removed the prior opaque slate `CylinderGeometry` coaster disk that obstructed the garden background.
- Replaced with a transparent radial contact shadow texture (`opacity: 0.56`, `depthWrite: false`) paired with a `THREE.ShadowMaterial` (`opacity: 0.28`) receiver plane under `THREE.PCFShadowMap` (eliminating `PCFSoftShadowMap` deprecation warnings).

## 3. Low-End Device Tiering & Power Hygiene (`lib/performance-tier.ts`)
- Initial device classification assigns `high`, `balanced`, or `low` tiers (splitting coarse-pointer phones/foldables cleanly out of desktop `high`).
- **`low` tier optimizations:** skips `PMREMGenerator` environment cubemap allocation (`pmrem: false`), disables real-time shadow maps (`shadows: false`), lowers max pixel ratio, and disables idle `autoRotate`.
- **Runtime FPS downgrade (`createFpsMonitor`):** steps down `high -> balanced -> low` dynamically if sustained frame drops occur.
- **Dirty-flag render loop:** skips unnecessary GPU renders when camera inertia settles, paused outside viewport (`IntersectionObserver`), or backgrounded tab (`visibilitychange`).
- **Singleton loaders & binary cache (`lib/three/stage-pool.ts`):** shares a single `DRACOLoader` + `KTX2Loader` instance across swaps and keeps a 2-entry LRU compressed `.glb` `ArrayBuffer` cache (`loadGlbCached`).
- **Touch scroll preservation:** sets `renderer.domElement.style.touchAction = "pan-y"` immediately after initializing `OrbitControls` so vertical page scrolling works smoothly over the canvas on phones.
