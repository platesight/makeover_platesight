# PlateSight Hero 3D Pasta & Table Composition

## Root-Cause Diagnosis

Inspection of the original bucket GLB (`pasta.glb`) and `public/models/pasta8k.glb` identified two baked geometry artifacts under the stoneware bowl:

1. **Baked Plinth Layer (`Layer A`)**: An untextured / `UV=[0, 0]` square slab beneath the base of the bowl.
2. **Tabletop Crop Skirt (`Layer B`)**: A textured flat square tabletop perimeter welded onto the lower foot of the stoneware bowl (`Y ≈ 0.00956 m` to `0.01067 m`), causing a floating tilted square board to appear beneath the dish when placed over the garden restaurant table photograph.

Because `https://bucket.demo.platesight.in/pasta.glb` is also referenced for native mobile AR handoff, the source bucket asset and `arModelUrl` were preserved untouched, while a dedicated hero-only GLB asset was built for the interactive web canvas.

## Clean Asset Pipeline (`scripts/build-pasta-hero.mjs`)

- **Output file**: `public/models/pasta-hero.glb` (`539.0 KB`)
- **Geometry metrics**: `55,258` welded vertices, `99,506` triangles, double-sided matte stoneware foot cap at the bottom rim
- **Textures & compression**: `1024×1024` mozjpeg JPEG (`Q85`) color texture with Draco `EDGEBREAKER` compression
- **Bounds & origin**: Flat bottom-center origin `(0, 0, 0)` measuring `0.1777 m × 0.0876 m × 0.1773 m`
- **2D Dish Thumbnail**: `public/images/dishes/pasta-pomodoro.webp` tightened onto the circular bowl so the square wood tile border does not appear in switcher thumbnails.

## Perspective, Lighting & Viewport Seating

Implemented in `components/3d/three-dish-stage.tsx`, `components/sections/hero.tsx`, and `lib/dishes.ts`:

- **Hero Calibration (`lib/dishes.ts`)**: `DISH_CATALOG[0]` (`pasta`) points `modelUrl` to `/models/pasta-hero.glb` with `dimensionsCm: [18, 9, 18]`, `portionNote: "18 × 18 cm stoneware bowl"`, `heroRadius: 0.136`, and `heroOrbit: "22deg 65deg 112%"`.
- **Table Horizon Alignment (`components/3d/three-dish-stage.tsx`)**:
  - Uses `fov = 40°` for the `hero` variant.
  - `applyResponsiveHeroViewOffset` calls `camera.setViewOffset(...)` to shift the camera frustum onto the sunlit foreground wooden table across viewports:
    - Desktop: `offsetX = -0.13 * w`, `offsetY = -0.255 * h`
    - Tablet: `offsetX = -0.06 * w`, `offsetY = -0.22 * h`
    - Mobile: `offsetX = -0.025 * w`, `offsetY = -0.21 * h`
- **Scene Lighting & Grounding (`components/3d/three-dish-stage.tsx`)**:
  - Left garden key light (`keyLight`) positioned at `(-1.35, 2.35, 1.05)` to match daylight entering from the left garden courtyard.
  - `HemisphereLight` includes a warm oak floor bounce (`0xc8a882`) echoed in the procedural environment scene.
  - Dual-zone warm-umber contact AO shadow plane (`rgba(28, 18, 9, 0.92)` core) anchors the bowl foot onto the wooden table.
- **Non-Overlapping Canvas & Controls (`components/sections/hero.tsx`)**:
  - Removed the artificial `bgParallaxRef` pointer shift so camera perspective stays locked to the tabletop.
  - Constrained the hero 3D canvas container to `bottom-[124px] sm:bottom-[86px]` above `.atelier-crystal-shelf` so frosted glass blur does not overlap live WebGL regions.
  - Moved the `Rotate 360°` pill and Reset control (`aria-label="Reset 3D dish angle"`) to `top-3.5 right-3.5` in hero mode.
  - Adjusted the mobile background wrapper (`h-[134%] -top-[24%] object-[62%_68%]`) so the wooden table stays cleanly visible above `.atelier-crystal-shelf` on portrait viewports.
