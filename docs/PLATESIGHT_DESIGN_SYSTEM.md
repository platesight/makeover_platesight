# PlateSight — Design System (`Warm Mineral Atelier`)

## Semantic Palette Tokens (`app/globals.css`)
- **Ground (`--bg-linen`):** `#F6F2EB` Warm Mineral Linen (primary page ground, `color-scheme: light`)
- **Surface (`--bg-travertine`):** `#ECE5D8` Soft Travertine Stone (cards, tasting ledger containers, alternating chapters)
- **Cinema Surface (`--bg-cinema`):** `#18201B` Deep Forest Cinema (reserved for embedded video sections & global footer)
- **Primary Ink (`--ink-dark`):** `#1C241E` Deep Botanical Ink (headings & primary copy)
- **Muted Ink (`--ink-dark-muted`):** `#4E564E` Olive Taupe (body paragraphs & metadata)
- **Light Accent (`--accent-brass-light`):** `#8A612B` Burnished Brass (eyebrows, numbers, focus ring `#8A612B`)
- **Primary CTA:** `#1F3026` Botanical Forest with `#F6F2EB` ink (`#DFC295` champagne icon highlight)

## Typography
- Display headings: `Cormorant Garamond` (`font-serif`), tight display tracking (`-0.025em`), balanced wrapping (`text-balance`).
- Body & controls: `Inter` (`font-sans`), tabular numerals (`tabular-nums`) for step counters, dish indices, and dimensions.

## Single-Layer Material Glass
Avoid nested blurs or dark charcoal panels. Glass treatments live in `app/globals.css`:
- `.atelier-glass-nav`: Top navigation bar pill (`rgba(246, 242, 235, 0.94)` on mobile, `rgba(246, 242, 235, 0.82)` + `backdrop-filter: blur(18px) saturate(135%)` on `>= 768px`).
- `.atelier-crystal-shelf`: Hero and stage bottom bar (`rgba(248, 245, 239, 0.92)` on mobile, `rgba(248, 245, 239, 0.78)` + `backdrop-filter: blur(20px) saturate(140%)` on `>= 768px`).
- `.atelier-portal-frame`: Outer architectural frame (`border: 1px solid rgba(28, 36, 30, 0.10)`, layered outer depth shadow + crisp inner top highlight).
- Full `@media (prefers-reduced-transparency: reduce)` and `@supports not (backdrop-filter: blur(1px))` fallbacks flatten cleanly to solid `#F6F2EB` / `rgba(246, 242, 235, 0.96)`.
