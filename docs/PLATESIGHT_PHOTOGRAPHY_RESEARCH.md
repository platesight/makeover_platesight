# PlateSight 2.0 — Hospitality Photography Research

## Evaluation Method
Before locking the hero photographic environment for PlateSight 2.0, we inspected the user-supplied **Reference A** photograph (`public/images/hero-restaurant-garden.webp`) and researched complementary architectural dining spaces on Unsplash and hospitality collections against 5 criteria:
1. Natural depth and clear architectural sightlines behind a dark translucent UI console.
2. Warm timber and glass hospitality ambience matching PlateSight's olive-obsidian and warm champagne palette.
3. Uncluttered foreground center area so the floating smoked-glass console and 3D food model remain the focal point.
4. High resolution and clean natural photography (non-synthetic lighting).
5. Strong tonal separation around edges (`left garden pond`, `top timber soffit`, `right glass corridor`, `bottom dining table`).

## 10 Researched Photography Candidates & Selection Rationale

| # | Candidate Direction / Source | Visual Characteristics | Assessment Against PlateSight 2.0 Brief |
| :--- | :--- | :--- | :--- |
| **1 (Selected)** | **Supplied Reference A (`public/images/hero-restaurant-garden.webp`)** | Japanese-style garden dining pavilion with waterfall/rock pond, timber dining table, warm ceiling illumination, and sliding glass doors. | **Primary Choice.** Authentic architectural depth across all four quadrants keeps every corner of the floating console grounded in real dining ambience. |
| 2 | Kyoto Restaurant Interior with Hanging Lights (`unsplash.com/photos/a-restaurants-interior-with-hanging-lights-d8a92388412e` — Yanhao Fang) | Contemporary Japanese dining space featuring indoor foliage, timber surfaces, and warm pendant lamps. | Strong tonal harmony; kept as visual inspiration for indoor lighting temperature; narrower spatial framing than Reference A. |
| 3 | Minimalist Japanese Wooden Restaurant Design (`unsplash.com/photos/japanese-restaurant-interior-with-wooden-design` — KC Shum) | Clean cedar slat geometry and quiet table spacing in warm ambient light. | Clean minimal geometry; lacks the outdoor garden and water depth that frame the left edge of the console in Reference A. |
| 4 | Evening Lantern Japanese Dining Facade (`unsplash.com/photos/a-japanese-restaurant-building-with-wooden-walls-illuminated-by-rows-of-warm-yellow-lanterns-at-night-b06d2e49f522`) | Exterior timber wall illuminated by warm golden lanterns at dusk. | High contrast night mood, but exterior facade leaves less open interior depth for a tabletop product showcase. |
| 5 | Shinjuku Izakaya Warm Interior Entrance (`unsplash.com/photos/tokyo-evening-warm-lights-of-a-traditional-izakaya-inviting-ambiance-in-shinjuku-japan`) | Warm amber lighting and atmospheric hospitality doorway. | Strong hospitality warmth, but busy foreground signage competes with floating UI typography. |
| 6 | Architectural Dining Table Beside Window Greenery (`unsplash.com`, R. G search shortlist) | Minimal wooden table oriented toward tall daylight glazing and exterior foliage. | Close architectural parallel to Reference A; less layered foreground-to-background transition. |
| 7 | Lush Foliage Garden Terrace Dining (`unsplash.com`, Yiwen Zhao shortlist) | Outdoor dining table framed by green courtyard canopy in natural daylight. | High botanical vibrancy; overly bright canopy behind center viewport lowers smoked-glass legibility without heavy darkening. |
| 8 | Wooden Cafe Pavilion with Natural Foliage (`unsplash.com`, Nguyễn Hiệp shortlist) | Relaxed timber cafe seating surrounded by greenery. | Casual daytime atmosphere; slightly softer architectural contrast than a signature dinner service setting. |
| 9 | Hang-Plant & Timber Hospitality Room (`unsplash.com` botanical cafe shortlist) | Indoor hanging plants paired with raw oak dining tables. | Useful reference for greenery-plus-oak palettes; busy upper canopy clutters the top navigation zone. |
| 10 | Minimalist Fine Dining Glass Pavilion (`unsplash.com/s/photos/luxury-restaurant-interior`) | Floor-to-ceiling architectural glass overlooking nature. | Confirms Reference A's winning compositional formula: dark glass mullions on the right + foliage on the left + central dining axis. |

## Optimization & Delivery Notes
- `public/images/hero-restaurant-garden.webp` is delivered via Next.js `<Image priority sizes="100vw" />` for instant LCP and automatic AVIF/WebP negotiation.
- A calibrated dual-axis CSS gradient overlay preserves original garden colors while maintaining WCAG AA contrast across all overlay copy inside the glass console.
