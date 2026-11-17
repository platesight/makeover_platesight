# PlateSight AR Regression Tests & Verification

## Native AR Architecture Preserved & Hardened
- **Runtime:** `@google/model-viewer` v4.3.1 (`ar`, `ar-modes="webxr scene-viewer quick-look"`, `ar-scale="fixed"`, `ar-placement="floor"`, `ar-usdz-max-texture-size="1024"`).
- **Direct Tap Invocation:** On supported mobile browsers (`mobile && canActivateAR`), clicking **View in AR** calls `mv.activateAR()` synchronously inside the `onClick` handler (zero intermediate modal, zero `await` before calling) to preserve transient iOS Quick Look user activation.
- **Permissions Policy Fix (`next.config.mjs`):** Updated `Permissions-Policy` from `camera=()` to `camera=(self), microphone=(), geolocation=(), xr-spatial-tracking=(self)` so WebXR `immersive-ar` sessions are permitted.
- **Tabletop Contact & Scale:** Verified `minY` grounding across all 6 `.glb` models (`0.0000 m` to `0.0083 m`) via `@gltf-transform/functions` (`getBounds`), paired with `ar-scale="fixed"` and `ar-placement="floor"`.
- **In-App WebView Guard (`lib/device.ts`):** `isInAppBrowser()` detects Instagram, Facebook, WhatsApp, Line, LinkedIn, and Snapchat WebViews and opens a clear prompt instructing the user to open the deep link in Safari or Chrome.
- **Desktop QR-to-Phone Handoff (`components/3d/ar-qr-modal.tsx`, `components/3d/qr-code-svg.tsx`):** Generates a local inline SVG QR code (via `qrcode`) encoding `/?dish=<slug>&ar=1#showcase`. When scanned on a phone, `Hero` selects that exact dish and displays a 1-tap placement bar once loaded.

## Verification Results
| Check | Method | Result |
| :--- | :--- | :--- |
| Initial Hero GLB (`pasta.glb`) loads & becomes visible | Playwright `browser_evaluate` on `http://localhost:3031` | **Pass** (`loaded: true`, `modelIsVisible: true`, `srcProp: https://bucket.demo.platesight.in/pasta.glb`) |
| Carousel dish switching updates GLB, card copy, and AR target | Clicked `Omakase Nigiri Boat` in Playwright | **Pass** (`srcProp` switched to `/models/sushi_boat_nigiri.glb`, `loaded: true`, `dishCardHeading: "Omakase Nigiri Boat"`) |
| Desktop `View in AR` opens dish-specific QR handoff | Clicked `View in AR` in Playwright + screenshot `ar-modal-1440.png` | **Pass** (`[role="dialog"]` rendered local SVG QR for `Omakase Nigiri Boat`) |
| `/demo` single-viewer activation (`View in 3D`) | Navigated to `/demo`, clicked `View in 3D` + screenshot `demo-1440.png` | **Pass** (Penne Pomodoro rendered interactive 3D; remaining cards stayed on `.webp`) |
| Real iOS Quick Look / Android Scene Viewer hardware launch | Requires physical iPhone/Android hardware | **Remaining limitation:** Verified at code/API/Playwright DOM level locally; physical device AR camera test pending live HTTPS deployment. |
| Baked static `.usdz` files on R2 | `HEAD` check against `bucket.demo.platesight.in/*.usdz` | **Remaining limitation:** R2 returns 404 for `.usdz`; iOS relies on `model-viewer` v4.3.1 `USDZExporter` with `ar-usdz-max-texture-size="1024"`. |
