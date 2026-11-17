# PlateSight Vercel Usage, Function Invocation & CDN Audit

> **Measurement Note:** Live Vercel account dashboard billing/usage telemetry is external to this workspace and cannot be read directly. All findings below reflect verified repository configuration, build output (`next build`), and HTTP header inspection against the production server (`next start`).

## 1. Serverless Function Eliminations (`0` Dynamic App Functions)

- **`app/guides/[slug]/page.tsx`**: Added `export const dynamicParams = false;` so unrecognised slugs under `/guides/*` resolve as static `404` edge responses rather than invoking an SSR/ISR serverless function on unknown crawler paths.
- **Verified Build Manifest (`next build`)**:
  - `26 / 26` App Router routes compile purely as static (`○` Static) or prerendered (`●` SSG) assets (`/`, `/product`, `/how-it-works`, `/for-restaurants`, `/about`, `/contact`, `/3d-restaurant-menu`, `/ar-menu-for-restaurants`, `/ai-waste-management`, `/mumbai`, `/pune`, `/guides`, 4 SSG `/guides/[slug]` pages, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.svg`, `/apple-icon.png`).
  - `functions-config-manifest.json` records `functions: {}` (`0` Vercel Functions required to serve the site).
  - Live HTTP verification confirmed `/guides/non-existent-guide-slug` returns HTTP `404` without invoking SSR rendering.

## 2. Image Optimization Quota Controls (`next.config.mjs`, `components/`)

- **Configured `images` in `next.config.mjs`**:
  - `minimumCacheTTL: 2678400` (31 days, extending default cache lifetime on Vercel Image Optimization).
  - Restricted responsive breakpoints to `deviceSizes: [640, 750, 828, 1080, 1200, 1600]` and `imageSizes: [64, 128, 256, 384]`.
- **Bypassed Unnecessary Optimizer Transforms**:
  - Marked `40×40` dish switcher thumbnail images (`public/images/dishes/*.webp`) as `unoptimized` in `components/sections/hero.tsx` and `components/sections/product-showcase.tsx` so tiny pre-compressed WebP thumbnails are served directly from CDN without consuming Vercel Image Optimization transformations.

## 3. Edge CDN Cache Headers (`next.config.mjs`)

Added explicit `Cache-Control` rules in `next.config.mjs` and verified active HTTP response headers on `http://localhost:3030`:

| Asset Pattern | Verified `Cache-Control` Header | Observed Status / Content-Type |
| :--- | :--- | :--- |
| `/models/pasta-hero.glb` (and `/draco/:path*`, `/basis_transcoder.*`) | `public, max-age=31536000, immutable` | `200`, `model/gltf-binary` |
| `/draco/draco_decoder.wasm` | `public, max-age=31536000, immutable` | `200`, `application/wasm` |
| `/logo.png` | `public, max-age=604800, stale-while-revalidate=2592000` | `200`, `image/png` |
| `/og-image.png` | `public, max-age=604800, stale-while-revalidate=2592000` | `200`, `image/png` |
| `/images/hero-restaurant-garden.webp` (and `/images/*`, `/videos/*`, `/icon-*.png`) | `public, max-age=604800, stale-while-revalidate=2592000` | `200`, `image/webp` |

## 4. Payload & Origin Transfer Reductions

- Removed `29.9 MB` unreferenced `public/models/pinkmonstermodel.glb` and duplicate unused `public/images/dishes/pasta.webp`.
- Replaced heavyweight bucket pasta hero download with `539.0 KB` `public/models/pasta-hero.glb`.
- Converted `<video>` tags across `home-chapters.tsx`, `dining-experience.tsx`, `waste-management.tsx`, and `ar-menu-for-restaurants/page.tsx` to `preload="none"` so non-visible video streams do not prefetch range bytes during initial page load.
- Pruned italic `Cormorant_Garamond` (`-38.4 KB` font preload), removed unused `700` weight, removed `next-themes`, and removed global `preconnect` to `bucket.demo.platesight.in`.
