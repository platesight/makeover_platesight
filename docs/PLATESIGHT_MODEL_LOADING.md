# PlateSight Branded Model-Loading & Navigation Updates

## 1. Branded In-Viewer Loading Experience (`components/3d/three-dish-stage.tsx`)

Replaced the blank poster thumbnail / corner pill with a translucent Warm Mineral glass card inside the 3D viewer while keeping the selected restaurant tabletop photograph visible behind it:

- **Brand Identity:** Displays PlateSight's transparent spatial AR visor emblem (`<BrandMark tone="dark" />`), dish short name in Burnished Bronze (`#8A612B`), serif heading **`Preparing your dish...`**, and secondary copy **`Getting the 3D experience ready.`**.
- **Honest Progress Indicator (`lib/three/stage-pool.ts`, `app/globals.css`):**
  - When HTTP `Content-Length` is available during streaming fetch, `loadGlbCached` forwards real byte percentages (`0–95%`, `100%` on completion) to drive the deep forest `#1F3026` bar width.
  - When size metadata is unavailable or during local parse/decode, `onProgress(null)` activates the GPU-composited indeterminate bar sweep (`ps-indeterminate-bar` in `app/globals.css`, disabled under `prefers-reduced-motion: reduce`)—no invented progress percentages are displayed.
- **Paint-Before-Reveal:** Before switching state to `"ready"` and fading in the WebGL container (`opacity-100`), `ThreeDishStage` renders the initial settled WebGL frame synchronously (`renderer.render(sceneRef.current, camera)`).

## 2. Error Handling & Recovery

- If a GLB request aborts/fails or WebGL context fails (`status === "error" || !webglOk || contextLost`), any outgoing 3D mesh is cleared cleanly so stale geometry never lingers behind the alert.
- The restaurant tabletop background stays visible behind a legible glass error card (`bg-[#F6F2EB]/95`) featuring `<BrandMark tone="dark" />`, clear copy, and an interactive **`Retry 3D view`** button (`handleRetry`) while leaving `"View in AR"` accessible in the docked bar.

## 3. Main Navigation: Demo Website ↗ (`components/layout/header.tsx`)

Added an external **Demo Website** action button linking to **`https://demo.platesight.in/`** (`target="_blank" rel="noopener noreferrer"`, `aria-label="Demo Website (opens in a new tab)"`):

- **Desktop & Laptop (`lg+`):** `Logo | Product | How it works | For restaurants | Waste AI | About | Demo Website ↗ | Contact us ↗` with compact spacing (`px-2.5 xl:px-3.5`) so all items remain on a single row without squeezing or wrap.
- **Visual Distinction:** Styled as a bordered Warm Linen pill (`border-[#1C241E]/20 bg-[#F6F2EB]/80`) with bronze arrow, contrasting clearly against the solid Dark Forest `#1F3026` **Contact us** CTA pill.
- **Mobile & Tablet Drawer (`< lg`):** Included cleanly above **Contact us** inside the full-screen navigation drawer (`onClick={closeMobile}`).
