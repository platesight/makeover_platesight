# PlateSight 3D Product Showcase Architecture

## Real Verified Dish Catalog (`lib/dishes.ts`)
Every dish in the hero showcase and `/demo` maps to a real, inspected `.glb` file and a matching rendered thumbnail:

| Dish | Model Source | Size | Measured `minY` | Dimensions (W×H×D) | Thumbnail |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Penne Pomodoro** (Hero initial) | `https://bucket.demo.platesight.in/pasta.glb` (fallback `/models/pasta8k.glb`) | `0.96 MB` (`2.10 MB` fallback) | `+0.0023 m` (`0 m` fallback) | `22 × 10 × 22 cm` | `/images/dishes/pasta-pomodoro.webp` |
| **Omakase Nigiri Boat** | `/models/sushi_boat_nigiri.glb` | `0.80 MB` | `+0.0017 m` | `46 × 4 × 16 cm` | `/images/dishes/sushi_boat_nigiri.webp` |
| **Samosa & Kachori Platter** | `https://bucket.demo.platesight.in/samosa.glb` | `3.64 MB` | `+0.0012 m` | `17 × 10 × 17 cm` | `/images/dishes/samosa-platter.webp` |
| **Chicken Raisukaree** | `/models/wagamama_chicken_raisukaree_ar.glb` | `5.77 MB` | `0.0000 m` | `30 × 7 × 30 cm` | `/images/dishes/wagamama_chicken_raisukaree.webp` |
| **Coolberg Peach Brew** | `https://bucket.demo.platesight.in/Coolburgbeer.glb` | `1.81 MB` | `+0.0083 m` | `12 × 45 × 13 cm` | `/images/dishes/coolberg-brew.webp` |
| **Wild Berry Beverage Can** (`/demo`) | `/models/pinkmonstermodel_opt.glb` | `2.11 MB` | `+0.0043 m` | `13 × 15 × 13 cm` | `/images/dishes/pinkmonster.jpg` |

## Single-Viewer Switching & Resource Discipline (`components/3d/hero-model-viewer.tsx`)
- **Single Persistent `<model-viewer>` Instance:** Uses `@google/model-viewer` v4.3.1 loaded once via singleton `loadModelViewer()` (`lib/model-viewer-loader.ts`). Switching dishes in the carousel updates `src` on the existing element without unmounting or creating duplicate WebGL contexts.
- **Race-Safe Loading:** `requestTokenRef` discards stale `load` / `progress` / `error` callbacks during rapid dish switching.
- **Failure & Timeout Resilience:** Checks `isWebGLAvailable()`, listens for `error` and `webglcontextlost`, applies a 16-second load timeout, switches automatically to `fallbackModelUrl` where provided (`pasta8k.glb`), and surfaces a retry button over the static `.webp` poster if loading fails.
- **Interactive Controls:** Supports mouse/touch 360° drag (`touch-action="pan-y"`), explicit **View in 3D** zoom/inspect toggle (`disable-zoom` off when inspect mode is active), **Reset 3D view** (`jumpCameraToGoal()` + `resetTurntableRotation(0)`), and keyboard arrow navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) across the carousel.
- **On-Demand `/demo` Grid (`components/sections/demo-models.tsx`):** Enforces max 1 active `<model-viewer>` across all 6 cards; opening 3D on a new card reverts the previous card back to its lightweight `.webp` image.
