# PlateSight Topic Clusters & Content Architecture Map

**Objective:** Organize all 20 keyword clusters cleanly so every route serves a unique commercial, operational, local, or educational search intent with **zero keyword cannibalization**.

---

## 1. Site Architecture & Destination Mapping

| Route | Role & Search Intent | Mapped Clusters (Summary) | Links To / From |
| :--- | :--- | :--- | :--- |
| `/` | Brand Hub & Interactive Flagship Showcase | Hotel Technology, Interactive 3D & AR + Back-of-House Brand Overview | Links prominently to Product 1 (`/product`, `/ar-menu-for-restaurants`, `/3d-restaurant-menu`), Product 2 (`/ai-waste-management`, `/tools/food-waste-calculator`), Guides (`/guides`), `/pune`, `/mumbai` |
| `/ar-menu-for-restaurants` | Product 1 Primary Commercial Page (AR Dining) | Augmented Reality Restaurant Menus, QR/NFC AR Dining, Mobile Browser AR | Cross-links `/product`, `/3d-restaurant-menu`, `/how-it-works`, `/for-restaurants`, `/pune`, `/mumbai`, `/contact` |
| `/3d-restaurant-menu` | Product 1 Commercial Page (Browser 3D Visualization) | 3D Restaurant Menus, Restaurant Menu Visualisation | Cross-links `/product`, `/ar-menu-for-restaurants`, `/how-it-works`, `/for-restaurants`, `/guides/ar-menu-benefits-for-restaurants`, `/contact` |
| `/product` | Interactive 3D & AR Dish Catalog | Interactive Digital Menus, 3D Dish Previews | Linked from `/` and `/3d-restaurant-menu` / `/ar-menu-for-restaurants`; exposes all dish specs cleanly in SSR HTML |
| `/how-it-works` | Workflow & Integration Explanation | 3D Food Modelling, QR and NFC Restaurant Experiences | Cross-links `/for-restaurants`, `/product`, `/ar-menu-for-restaurants`, `/contact` |
| `/for-restaurants` | Multi-Venue Commercial Rollout | Restaurant Technology, Restaurant Profitability, QR & NFC Hardware Stands | Cross-links `/3d-restaurant-menu`, `/ar-menu-for-restaurants`, `/how-it-works`, `/pune`, `/mumbai`, `/guides` |
| `/ai-waste-management` | Product 2 Flagship Commercial & AEO Page | AI Food Waste Management, Hotel Food Waste, Commercial Kitchen Analytics, Multi-property Operations, Food Cost Control, Hospitality Sustainability | Cross-links `/tools/food-waste-calculator`, all 5 hotel waste guides, `/pune`, `/mumbai`, `/contact` |
| `/tools/food-waste-calculator` | Interactive Utility / Linkable SEO Asset | Food Waste Financial Analysis, Hospitality Data Analytics | Cross-links `/ai-waste-management`, `/guides/hotel-food-cost-variance-and-waste-analytics`, `/contact` |
| `/pune` | Headquarters Local Commercial Page | Pune 3D/AR Menus & Pune Hotel Waste Pilots across 9 corridors | Cross-links `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/ai-waste-management`, `/tools/food-waste-calculator`, `/mumbai`, `/contact` |
| `/mumbai` | Mumbai & MMR Local Commercial Page | Mumbai Fine Dining AR Menus & Mumbai Hotel/Banquet Waste across 9 hubs | Cross-links `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/ai-waste-management`, `/tools/food-waste-calculator`, `/pune`, `/contact` |
| `/guides` + `/guides/[slug]` | Editorial Authority & Problem Discovery Hub (9 Guides) | Buffet/Banquet Waste, Food Cost Variance, Pilot Checklist, 3D/AR Benefits, QR vs AR, Restaurant SEO & Local SEO | Contextual CTAs routed dynamically by guide category (`ai-waste-management` -> `/ai-waste-management` & `/tools/food-waste-calculator`; `3d-ar-menus` -> `/ar-menu-for-restaurants` & `/product`) |
| `/about` & `/contact` | E-E-A-T Entity Verification & Conversion Hub | Brand & Founders, Consultation / Pilot / Demo Requests | Verified founder profiles, structured contact info, interactive enquiry form |

---

## 2. All 20 Keyword Clusters & Cannibalization Prevention Rules

1. **3D Restaurant Menus** -> `/3d-restaurant-menu` (commercial) + `/product` (live showcase)
2. **Augmented Reality Restaurant Menus** -> `/ar-menu-for-restaurants` (commercial)
3. **Interactive Digital Menus** -> `/product` & `/for-restaurants`
4. **QR and NFC Restaurant Experiences** -> `/how-it-works` & `/guides/qr-menu-vs-ar-menu`
5. **Restaurant Menu Visualisation** -> `/3d-restaurant-menu` & `/guides/ar-menu-benefits-for-restaurants`
6. **3D Food Modelling** -> `/how-it-works`
7. **Restaurant Guest Experience** -> `/ar-menu-for-restaurants` & `/guides/ar-menu-benefits-for-restaurants`
8. **Restaurant Technology** -> `/for-restaurants` & `/guides/restaurant-website-seo-checklist-2026`
9. **Hotel Technology** -> `/` & `/ai-waste-management`
10. **AI Food Waste Management** -> `/ai-waste-management`
11. **Food Waste Tracking** -> `/ai-waste-management` & `/guides/manual-waste-logs-vs-ai-food-waste-tracking`
12. **Commercial Kitchen Analytics** -> `/ai-waste-management`
13. **Hotel Food Waste** -> `/guides/hotel-food-waste-management-india-guide` & `/ai-waste-management`
14. **Buffet and Banquet Waste** -> `/guides/banquet-buffet-food-waste-reduction-india`
15. **Food Cost Control** -> `/guides/hotel-food-cost-variance-and-waste-analytics`
16. **Restaurant Profitability** -> `/for-restaurants` & `/guides/hotel-food-waste-management-india-guide`
17. **Food Waste Financial Analysis** -> `/tools/food-waste-calculator` & `/guides/hotel-food-cost-variance-and-waste-analytics`
18. **Hospitality Sustainability** -> `/ai-waste-management`
19. **Hospitality Data Analytics** -> `/ai-waste-management`
20. **Multi-property Hotel Operations** -> `/ai-waste-management`

---

## 3. Recommended Phase 2 Content Additions (Backlog — Create Only With Deep Original Substance)

1. `how-to-calculate-hotel-food-waste-cost-india` (deep operational formula & spreadsheet transition guide linking to `/tools/food-waste-calculator`)
2. `resort-and-destination-wedding-buffet-waste-india` (seasonality & multi-event spreads for Goa, Jaipur, Kochi, Udaipur)
3. `it-park-corporate-buffet-and-mice-food-waste-india` (Bengaluru, Hyderabad, Kharadi/Hinjawadi, Gurugram corporate MICE kitchens)
4. `interactive-menu-for-cafes-patisseries-and-bars-india` (3D dessert, pastry, cocktail & platter presentation)
5. `multi-currency-hospitality-waste-benchmarking-guide` (AED/SAR/GBP/USD/SGD operational overview once international localization ships)
