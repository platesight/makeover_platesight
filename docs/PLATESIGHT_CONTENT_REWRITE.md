# PlateSight 2.0 — Content Rewrite & Structure Summary

## Content Philosophy
All copy follows one plain-spoken hospitality product voice: describe clearly how PlateSight works for dining rooms, guests, and kitchens without SaaS fluff, invented client logos, pricing tables, or unverified numeric promises.

## 10-Section Homepage Flow (`app/page.tsx`)

1. **Hero & Interactive 3D Console (`components/sections/hero.tsx`)**
   - Headline: `See the dish before it arrives.`
   - Subtitle: `Explore signature dishes in interactive 3D and place them at real scale on your dining table using mobile AR.`
   - Primary actions: `Explore experience`, `Watch demo`, `View in 3D`, `View in AR`, plus 5-dish interactive carousel.
2. **How It Works (`components/sections/how-it-works.tsx`)**
   - `Three steps from the table to the plate.` — `01 Scan the menu`, `02 Explore the dish in 3D`, `03 Place it on the table with AR`.
3. **The Dining Experience (`components/sections/dining-experience.tsx`)**
   - `Let the food speak before it leaves the kitchen.` — Four guest interaction moments beside the genuine `platesight-ar-menu-reel.mp4` tabletop video.
4. **Made for Restaurants (`components/sections/for-restaurants.tsx`)**
   - `Designed to fit how your dining room already runs.` — Practical benefits covering signature dish clarity, browser access, QR/NFC hardware options, and remote menu updates.
5. **3D Creation Process (`components/sections/creation-process.tsx`)**
   - `From your kitchen pass to the guest's phone in five stages.` — `01 Dish selection` through `05 Menu & table delivery`, linked to deep-link dish examples (`/?dish=<slug>#showcase`).
6. **Restaurant Integration (`components/sections/restaurant-integration.tsx` — New in 2.0)**
   - `Deployed at the table without disrupting service.` — Explains physical QR & NFC touchpoints, zero-app mobile launch, and remote dish updates, featuring an interactive scannable Table QR Preview for top menu items.
7. **Kitchen Operations & Waste Intelligence (`components/sections/waste-management.tsx`)**
   - `Understand what gets left behind.` — Computer-vision classification and tray weight logging across `01 Capture`, `02 Identify`, `03 Measure`, `04 Review`, paired with `waste-management-walkthrough.mp4`.
8. **Founders (`components/sections/founders.tsx`)**
   - `Co-founded by Aditya Raj and Gandhaar Joshi.` — Equal co-founder profiles with verified links (`adityaraj.platesight.in`, `gandhaar.platesight.in`, LinkedIn, GitHub).
9. **Contact (`components/sections/contact-form.tsx`)**
   - `Let's talk about your menu.` — Accessible inquiry form generating pre-filled WhatsApp / `mailto:` conversations (`+91 8669483266`, `platesight@gmail.com`).
10. **Footer (`components/layout/footer.tsx`)**
    - Pune identity, core product/company/legal links, social profiles, and founder attributions.
