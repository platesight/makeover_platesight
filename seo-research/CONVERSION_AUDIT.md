# PlateSight Organic Conversion & Funnel Audit

**Goal:** Convert organic & AI-referral visitors into qualified hospitality demonstrations, menu sample discussions, and kitchen pilot enquiries with minimal friction.

---

## 1. Current Funnel Bottlenecks Identified

1. **Disjointed Product-to-Conversion Paths:**
   - Educational guides (`app/guides/[slug]/page.tsx`) sent *every* reader—including hotel GMs reading `banquet-buffet-food-waste-reduction-india`—to `/product` (`"Try the 3D menu studio"`), creating a jarring mismatch for AI Waste Management buyers.
   - `/ai-waste-management` lacked deep pre-enquiry evaluation steps (such as comparison tables, executive-chef vs. finance team Q&As, or a Food Waste Cost Estimator).
2. **City Page Single-Path CTAs (`/pune`, `/mumbai`):**
   - Both pages previously ended with only `"Explore the 3D menu studio"` and `"Book a Pune walkthrough"`, failing to offer direct Product 2 CTAs (`Discuss a hospitality pilot`, `Explore AI Waste Management`) to hotel/banquet searchers.
3. **Contact Page Heading & Context Framing (`/contact`):**
   - `ContactForm` currently serves both general restaurant menu inquiries and hotel waste pilots without explicit pre-selected role/product context from inbound product links or clean secondary heading structure.

---

## 2. Implemented & Prioritized Conversion Upgrades

| Funnel Entry | Buyer Segment | Optimized CTA Flow |
| :--- | :--- | :--- |
| **3D & AR Menu Pages** (`/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/for-restaurants`, `/product`) | Restaurant, Cafe, Patisserie & Hotel Dining Operators | 1. **Explore the interactive demo** (`/product`)<br>2. **Request a restaurant walkthrough** (`/contact?topic=3d-ar-menu`)<br>3. **Discuss a sample menu** (`/how-it-works` -> `/contact`) |
| **AI Waste Management Pages** (`/ai-waste-management`, `/tools/food-waste-calculator`, 5 Waste Guides) | Hotel GMs, Executive Chefs, F&B Directors, Cost Controllers, Banquet Managers | 1. **Estimate waste & cost impact** (`/tools/food-waste-calculator`)<br>2. **Request a product demonstration** (`/contact?topic=ai-waste`)<br>3. **Discuss a hospitality pilot** (direct WhatsApp / Contact CTA) |
| **Guide Detail Pages** (`/guides/[slug]`) | Problem-Aware Searchers (TOFU/MOFU) | Dynamic category routing: Waste guides CTA -> `/ai-waste-management` + `/tools/food-waste-calculator`; Menu guides CTA -> `/ar-menu-for-restaurants` + `/product` |
| **Local Pages** (`/pune`, `/mumbai`) | Regional Decision-Makers | Side-by-side dual-product CTAs for dining rooms (3D/AR) and hotel kitchens/banquets (AI Waste Management) |

---

## 3. Measurement & Conversion Tracking Checklist (No Secrets in Repo)

Track organic & AEO effectiveness using existing Google Analytics 4 / Search Console / server form logs once connected externally:
- Track destination click conversions on `mailto:platesight@gmail.com`, `https://wa.me/918669483266`, `/contact?topic=...` form submissions, `/product` AR/3D interaction triggers, and `/tools/food-waste-calculator` usage events (requiring consent-compliant GA4/GTM configuration outside source code).
- Segment organic landing pages into Product 1 vs. Product 2 cohorts inside Search Console & GA4 using URL paths (`/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/product` vs. `/ai-waste-management`, `/tools/food-waste-calculator`).
