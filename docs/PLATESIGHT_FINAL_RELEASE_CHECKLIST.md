# PlateSight Final Release Checklist

## Verification Status (Post-Final Edit)

- [x] **Clean Git Recovery Point**: Preserved non-destructive recovery branch `checkpoint/pre-hero-optimisation` (`9d108bdd4b8a7b84571d3cc81442bd11436833ed`) prior to asset cleanup; nothing pushed to remote.
- [x] **Hero 3D Pasta Geometry Fixed**: `scripts/build-pasta-hero.mjs` generated `public/models/pasta-hero.glb` (`539.0 KB`, `55,258` welded vertices, `99,506` tris) removing both baked square board/skirt layers while preserving original native AR models (`arModelUrl`).
- [x] **Hero Table Perspective & Lighting Aligned**: Updated `ThreeDishStage`, `hero.tsx`, and `DISH_CATALOG[0]` (`fov = 40°`, `applyResponsiveHeroViewOffset`, left-garden `keyLight`, warm oak floor bounce, non-overlapping canvas above `.atelier-crystal-shelf`).
- [x] **Official Transparent Favicon & Logo Deployed**: `components/ui/logo.tsx` (`BrandMark`, `Logo`), `app/icon.svg`, `app/favicon.ico` (`2,633 B`), `app/apple-icon.png`, `public/logo.png` (`512×512`, 100% transparent background), `public/icon-192.png`, `public/icon-512.png`, `public/og-image.png`, and `app/manifest.ts` generated and verified.
- [x] **WebGL Idle & Memory Optimizations Applied**: Demand-only rendering (`controls.autoRotate = false` after settle), `shadowMap.autoUpdate = false`, capped `high` DPR (`1.5`), bounded `MAX_BUFFER_CACHE = 4`, bounded `MAX_USDZ_CACHE = 3` with blob revocation, full texture disposal, and fast low-FPS fallback.
- [x] **Static & Edge Caching Configured**: `dynamicParams = false` on `app/guides/[slug]/page.tsx` (`functions: {}`), `minimumCacheTTL: 2678400`, explicit CDN `Cache-Control` headers in `next.config.mjs`, lazy `ArQrModal`, italic/700 font pruning, `<video preload="none">`, and `unoptimized` `40px` dish thumbnails.
- [x] **ESLint, TypeScript & Production Build Passing**: `npm run lint` -> `0` (`0` errors), `npx tsc --noEmit` -> `0`, `npm run build` -> `0` (`26/26` routes).
- [x] **Cross-Viewport Playwright Verification Passing**: Verified `0` console/page errors, `0` horizontal overflow at `1440×900`, `768×1024`, `375×812`, `320×568`, working dish switcher, fixed-position scrolled `ArQrModal`, HTTP `200` on active routes/assets, `404` on `/guides/non-existent-guide-slug`, and expected `Cache-Control` headers.
- [ ] **Post-Deploy Vercel Dashboard Check**: Confirm real-world edge cache hit rate, Function invocation count (`0`), and Image Optimization transformations in the Vercel project dashboard after deploying.

## Documentation Deliverables Created

- `docs/PLATESIGHT_HERO_TABLE_COMPOSITION.md`
- `docs/PLATESIGHT_LOGO_OPTIMISATION.md`
- `docs/PLATESIGHT_CODE_OPTIMISATION.md`
- `docs/PLATESIGHT_VERCEL_USAGE_AUDIT.md`
- `docs/PLATESIGHT_DEVICE_REGRESSION.md`
- `docs/PLATESIGHT_FINAL_RELEASE_CHECKLIST.md`
