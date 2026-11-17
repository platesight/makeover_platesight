# PlateSight — Animation System

## Unified GSAP + ScrollTrigger Motion (`lib/gsap-motion.tsx`)
All section entrances, optical aperture reveals, and desktop scroll parallax run through a single `SectionMotion` wrapper using `gsap` (`^3.15.1`) and `ScrollTrigger`:
- `[data-reveal]`: calm vertical settle (`y: 16 -> 0`, `opacity: 0 -> 1`, duration `0.55s`, `power3.out`, stagger capped at `0.16s`). Uses `immediateRender: false` and `clearProps: "transform,opacity"` so content is never trapped invisible above or below scroll triggers.
- `[data-reveal-media]`: optical photography aperture settle (`scale: 1.04 -> 1.0`, `opacity: 0 -> 1`, duration `0.72s`, `power2.out`).
- `[data-parallax-media]`: desktop-only scrubbed vertical drift inside fixed-ratio frames so photos never cause layout shift.

## Hero & Route Choreography
- First-visit warm linen intro overlay (`components/sections/intro-overlay.tsx`) hands off smoothly via `onComplete` into a subtle `scale: 1.015 -> 1` portal settle on desktop (`components/sections/hero.tsx`).
- Pointer parallax (`gsap.quickTo`) inside the hero garden portal tracks `(pointer: fine)` movement only (`-relX * 10`, `-relY * 8`) with `0.9s` `power2.out` smoothing.
- Multi-page transitions (`app/template.tsx`) provide subtle opacity transitions without delaying above-the-fold interaction.

## Reduced Motion & Accessibility Compliance
- `SectionMotion` uses `gsap.matchMedia()` gated strictly under `(prefers-reduced-motion: no-preference)`.
- `app/globals.css` enforces `scroll-behavior: auto` and `0.01ms` CSS animation/transition collapse under `@media (prefers-reduced-motion: reduce)`.
- `Hero` and `ProductShowcase` listen for `prefers-reduced-motion: reduce` changes and disable Three.js `autoRotate` and pointer parallax accordingly.
