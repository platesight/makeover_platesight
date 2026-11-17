# PlateSight Official Favicon & Transparent Brand System

## Source Audit & Geometric Extraction

Replaced the temporary generic leaf emblem with vector geometry reconstructed directly from PlateSight's official favicon (`app/favicon.ico` `192×192` and the git-preserved `512×512` brand source `git_orig_logo.png`).

The official mark consists of three geometric primitives inside a transparent `viewBox="0 0 180 136"` coordinate space:

1. **Spatial AR Visor**: The upper curved horizontal bridge and eye cutouts representing table-side AR viewing.
2. **Left Folded Ribbon Leg**: Angled structural support leg beneath the left side of the visor.
3. **Right Faceted Diamond Anchor**: Two-tone / accent facet anchor on the lower right.

## Multi-Theme Component (`components/ui/logo.tsx`)

- **`BrandMark`**: Pure inline transparent `<svg viewBox="0 0 180 136">` with zero opaque rectangle fill.
- **`Logo`**: Renders `BrandMark` alongside optional serif/sans wordmark (`showWordmark?: boolean`) with three surface themes (`tone: "light" | "dark" | "photo"`):
  - `"light"`: Dark Slate `#1C241E` primary visor + Burnished Bronze `#8A612B` facet accent for daylight stone cards and navbar.
  - `"dark"`: Warm Linen `#F8F5EE` primary visor + Champagne `#DFC9AA` facet accent for the `#18201B` cinema footer.
  - `"photo"`: White `#FFFFFF` primary visor + Champagne `#DFC9AA` facet accent for dark photographic overlays.
- **`components/sections/intro-overlay.tsx`**: Updated intro brand mark sizing (`h-8 w-[42px]`) using the transparent `BrandMark`.

## Generated Brand & App Router Assets (`scripts/build-brand-assets.mjs`)

Running `node scripts/build-brand-assets.mjs` generates and verifies all bitmap and SVG brand assets:

| File | Format & Dimensions | Purpose & Theme Adaptation |
| :--- | :--- | :--- |
| `app/icon.svg` | Transparent SVG (`180×136`) | App Router adaptive SVG icon using `@media (prefers-color-scheme: dark)` |
| `app/favicon.ico` | 3-entry RGBA ICO (`16`, `32`, `48`) — `2,633 B` | Champagne spatial visor emblem on `#18201B` rounded squircle for browser tabs |
| `app/apple-icon.png` | PNG (`180×180`) | Apple touch icon for iOS home screen bookmarks |
| `public/icon-192.png` | PNG (`192×192`) | Web app manifest standard launcher icon |
| `public/icon-512.png` | PNG (`512×512`) | Web app manifest high-resolution splash/launcher icon |
| `public/logo.png` | Transparent PNG (`512×512`) | 100% transparent background (`CornerAlphas = 0,0,0,0`), `#1C241E` + `#8A612B` |
| `public/og-image.png` | PNG (`1200×630`) | Warm Mineral Atelier OpenGraph social card pairing spatial visor branding with dining pavilion photo |
| `app/manifest.ts` | Web App Manifest (`/manifest.webmanifest`) | Registers `icon-192.png` and `icon-512.png` with Warm Mineral background `#F7F4ED` |

Unnecessary duplicate `<link rel="icon">` metadata entries in `app/layout.tsx` were removed in favor of Next.js App Router file conventions (`app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`).
