# PlateSight — Multi-Page Information Architecture

## Primary Navigation Routes
The single floating header pill (`components/layout/header.tsx`) stays concise with 5 top-level destinations plus the primary contact CTA:
1. `/` (`app/page.tsx`): Interactive hero showcase + `HomeChapters` editorial bridge.
2. `/product` (`app/product/page.tsx`): Full 6-dish interactive Three.js tasting studio supporting `?dish=<slug>&ar=1`, keyboard navigation, `3D Zoom`, and `ArQrModal`.
3. `/how-it-works` (`app/how-it-works/page.tsx`): Guest mobile AR walkthrough, embedded table reel, 5-stage chef capture workflow, and direct QR dish preview cards.
4. `/for-restaurants` (`app/for-restaurants/page.tsx`): Hospitality venue formats, flexible QR/NFC deployment options, and Pune/Mumbai rollout links.
5. `/ai-waste-management` (`app/ai-waste-management/page.tsx`): Hotel kitchen clearing-line vision + weight tracking workflow and embedded video walkthrough.
6. `/about` (`app/about/page.tsx`): Company introduction and equal co-founder profiles (`Aditya Raj`, `Gandhaar Joshi`).
7. `/contact` (`app/contact/page.tsx`): Accessible inquiry composition form for WhatsApp and direct `mailto:` fallback.

## Supporting & Specialist Routes
- `/3d-restaurant-menu` (`app/3d-restaurant-menu/page.tsx`): Specialist 3D menu overview linking into `/product?dish=penne-pomodoro`.
- `/ar-menu-for-restaurants` (`app/ar-menu-for-restaurants/page.tsx`): Native iOS Quick Look / Android Scene Viewer explanation and embedded video.
- `/pune` (`app/pune/page.tsx`) & `/mumbai` (`app/mumbai/page.tsx`): Regional hospitality deployment pages linked from `/for-restaurants` and footer.
- `/guides` (`app/guides/page.tsx`) & `/guides/[slug]` (`app/guides/[slug]/page.tsx`): Static SSG hospitality & SEO guides (`generateStaticParams`).
- `/privacy`, `/terms`: Policy and jurisdiction routes.

## Legacy Permanent Redirects (`308` in `next.config.mjs`)
- `/demo` & `/demo/:path*` -> `/product`
- `/work` -> `/product`
- `/services` -> `/for-restaurants`
- `/pricing`, `/pricing/:path*`, `/guides/3d-food-model-pricing-india` -> `/contact`
