# PlateSight Table Scene Composition & Perspective Alignment

## 1. Two Empty-Table Photographs (`lib/table-scenes.ts`)

| Scene ID | Source | WebP Path & Size | Dimensions | Table Role & Placement |
| :--- | :--- | :--- | :--- | :--- |
| `walnut` | Supplied Image 1 (`media_1794946497190_855133cf.jpg`) | `public/images/env/table-primary-walnut.webp` (`122 KB`) | `1024 × 576` | Primary Hero (`/`) and default `/product` stage background; foreground dark walnut & marble table with centered round woven placemat |
| `garden` | Supplied Image 2 (`media_1794946621939_c016ca26.jpg`) | `public/images/env/table-editorial-garden.webp` (`110 KB`) | `1024 × 576` | Secondary `/product` alternative table setting (`Walnut Table` / `Garden Table` toggle); warm wood tabletop with bamboo mat & Japanese garden window |

Only one scene is active in a viewer at a time; neither image is rendered as standalone decorative clutter.

## 2. Deterministic Pixel-Locked Camera Offset (`ThreeDishStage`)

Instead of fixed CSS margins that drift when Next.js `<Image className="object-cover" />` crops `16:9` frames across mobile, tablet, and desktop aspect ratios:

- `computeTableAnchorPx(containerWidth, containerHeight, sceneSpec)` mirrors CSS `object-fit: cover` and `object-position` math identically across all container widths and heights:
  - `walnut` placemat spiral center: `(anchorU = 0.491, anchorV = 0.788)`, `objectPosition: (0.491, 0.72)`.
  - `garden` bamboo mat center: `(anchorU = 0.560, anchorV = 0.735)`, `objectPosition: (0.560, 0.70)`.
- `applyTableAnchorViewOffset(camera, width, height, sceneSpec)` projects world origin `(0, 0, 0)` (the exact bottom rim of the vessel and shadow receiver plane `y = 0`) through `camera` and sets `camera.setViewOffset(...)` so `(0, 0, 0)` lands directly on `(anchor.x, anchor.y)` regardless of dish height (`Coolberg` `45 cm` bottle vs `Omakase Nigiri Boat` `4 cm` platter) or viewport dimensions.

## 3. Perspective, Lighting & Grounding

- **Camera FOV & Elevation:** Fixed editorial `STAGE_FOV_DEG = 34°`; default orbit polar angle calibrated to `68°` (`walnut`) and `67°` (`garden`) so bowl/plate foreshortening aligns with the photographed woven charger and bamboo mat.
- **No Floating / No Sinking:** `prepareDishGroups` subtracts `rawBox.min.y` cleanly at `1:1` metric scale (`metricRoot` preserved untouched for AR USDZ/GLB handoff), and entrance animation rotates gently on Y without dipping `displayRoot.position.y` below `0`.
- **Lighting & Shadows:** Scene-synced `HemisphereLight`, directional key light (`#ffe5be` from upper-left matching chandelier/shoji warmth), soft tabletop lower bounce in `PMREMGenerator` environment lighting, soft umber contact AO radial texture (`rgba(16, 10, 4, 0.88)` inner core feathering smoothly to `0`), and `ShadowMaterial` cast plane.
- **Non-Overlapping UI Dock (`hero.tsx`, `product-showcase.tsx`):** The bottom tasting bar is docked beneath the `min-h-[295px] sm:min-h-[380px] lg:aspect-[16/10]` photo stage so buttons never occlude the dish foot, placemat, or silverware on any screen width.
