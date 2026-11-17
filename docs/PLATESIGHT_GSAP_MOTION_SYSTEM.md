# PlateSight 2.0 — GSAP Motion & Reduced-Motion Architecture

Motion Engine: `gsap@^3.15.1` (`ScrollTrigger`, `gsap.context()`, `gsap.matchMedia()`, `gsap.quickTo()`)
Replaced Legacy Library: Removed `framer-motion` (`npm uninstall framer-motion`) and `@google/model-viewer` auto-animations so **GSAP is the sole motion engine** across React UI, scroll choreography, and Three.js object/camera transitions.

## 1. Unified Registration & Section Reveal Wrapper (`lib/gsap-motion.tsx` & `components/ui/motion.tsx`)
- `ensureGsapRegistered()` registers `ScrollTrigger` once on the client.
- `<SectionMotion>` wraps every section below the hero (`HowItWorks`, `DiningExperience`, `ForRestaurants`, `CreationProcess`, `RestaurantIntegration`, `WasteManagement`, `Founders`, `ContactForm`).
- Inside `gsap.matchMedia()`:
  - **`(prefers-reduced-motion: no-preference)`:** Queries `[data-reveal]` children inside the section and runs per-element `gsap.from(el, { y: 18, opacity: 0, duration: 0.55, delay: Math.min(idx * 0.04, 0.2), ease: "power3.out", immediateRender: false, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 95%", once: true, fastScrollEnd: true } })`.
  - Setting `immediateRender: false` paired with `start: "top 95%"`, `fastScrollEnd: true`, and post-mount `ScrollTrigger.refresh()` ensures sections remain readable even on rapid anchor jumps or viewport resizes (verified in Playwright with `0` stuck invisible elements across the entire document).
  - **`(prefers-reduced-motion: reduce)`:** Skips motion tweens automatically so sections render immediately at final position.

## 2. Hero Entrance, Parallax & Stage Transitions
- **Brand Intro (`components/sections/intro-overlay.tsx`):** Uses `gsap.context()` for the glass card entrance (`y: 14 -> 0`, `scale: 0.98 -> 1`, `duration: 0.45`) and champagne sheen sweep (`xPercent: -110 -> 120`, `duration: 1.05`), plus fade-out exit (`0.42s`, `power2.out`) triggered when assets settle or at `1500ms` max deadline.
- **Desktop Background Parallax (`components/sections/hero.tsx`):** `gsap.quickTo(bgEl, "x" | "y", { duration: 0.9, ease: "power2.out" })` moves the `scale-[1.03]` Reference A background by at most `±14px` horizontal / `±10px` vertical ONLY on `(pointer: fine)` non-reduced-motion devices.
- **Console Stagger Settle:** Gentle stagger across `[data-hero-stagger]` slots (`y: 12 -> 0`, `opacity: 0.88 -> 1`, `0.5s`, `power3.out`) after intro dismissal so content is readable before motion completes.

## 3. Three.js 3D Object & Camera Choreography (`components/3d/three-dish-stage.tsx`)
- Incoming dish group settles with `scale: 0.86 -> 1`, `position.y: -0.02 -> 0`, and `rotation.y: -0.35 -> 0` (`power3.out`, `0.58s–0.7s`).
- Camera glides smoothly between dish orbits and on `Reset 3D view` using `gsap.to(camera.position, ...)` (`0.55s–0.65s`, `power2.out`) while updating `OrbitControls.target`. All running GSAP tweens on an outgoing mesh group are killed via `gsap.killTweensOf(...)` before disposal.
