# PlateSight Master SEO, AEO & GEO Strategy

**Date:** 2026-12-03  
**Source of Truth:** Local `makeover_platesight` (`platesight.in`)  
**Headquarters:** Pune, Maharashtra, India  
**On-site Capture & Deployment Markets:** Pune and Mumbai (India-wide pilot & remote software support; international expansion gated by localization and partner readiness)

---

## 1. Strategic Foundation: Two Distinct Products, One Brand

PlateSight serves hospitality operators through **two clearly separated products** unified under one trusted Pune-based hospitality technology company co-founded by Aditya Raj and Gandhaar Joshi:

| Product Line | Core Purpose | Primary Buyers | Canonical Destination Pages |
| :--- | :--- | :--- | :--- |
| **Product 1: Interactive 3D & AR Menu** | Guest-facing 360-degree browser 3D dish previews and app-free tabletop augmented reality via QR codes and NFC stands. | Restaurant owners, cafe and patisserie founders, fine dining groups, luxury hotels, resort F&B managers. | `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/product`, `/how-it-works`, `/for-restaurants` |
| **Product 2: AI Waste Management System** | Back-of-house AI-assisted food-waste identification, recording, and operational analytics across dishes, events, hotels, meal periods, and verified food-cost data (including guest counts and historical spreadsheets where available). | Hotel GMs, F&B directors, executive chefs, kitchen operations managers, banquet managers, finance/cost controllers, sustainability teams. | `/ai-waste-management`, `/tools/food-waste-calculator`, 5 hotel waste guides |

**Rule Against Entity Confusion:**  
Homepage messaging (`/`), Schema.org `@graph` (`#webar-platform` vs. `#ai-food-waste-platform`), navigation landmarks, `llms.txt`, and `llms-full.txt` explicitly distinguish guest dining visualization (Product 1) from operational food-waste analytics (Product 2) without sacrificing unified brand trust.

---

## 2. Organic Search, AEO & GEO Architecture

### Traditional Search (Google & Bing)
- Eliminate keyword cannibalization by assigning **one distinct search intent per route** (see `KEYWORD_STRATEGY.xlsx`, sheet `Keyword-to-Page Mapping`).
- Target commercial bottom-of-funnel keywords directly on product pages, comparison queries on focused guide pages (`qr-menu-vs-ar-menu`, `manual-waste-logs-vs-ai-food-waste-tracking`), and city-level commercial intent on `/pune` and `/mumbai`.
- Avoid thin doorway pages for neighborhoods (Koregaon Park, Bandra, BKC, etc. belong inside deep `/pune` and `/mumbai` guides/sections, not dozens of duplicated URLs).

### Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)
1. **Answer-First Content Structure:** Every core section opens with a self-contained 40 to 60 word definition before supporting explanation so Google AI Overviews, ChatGPT Search, Perplexity, Gemini, and Microsoft Copilot can extract unambiguous statements.
2. **Double-Anchored Q&A & Schema Parity:** All `FAQPage` JSON-LD items appear 1:1 in crawlable SSR HTML (`<details>` / `<summary>` blocks via `FaqSection`) so users and answer engines read identical verified claims.
3. **Structured HTML Comparison Tables:** Dedicated `<table>` matrices comparing Manual Kitchen Waste Logs vs. PlateSight AI Waste Analytics and Static PDF/QR Menus vs. Interactive 3D & AR Menus.
4. **Honest E-E-A-T & Operational Boundaries:** Customer-facing copy omits internal hardware architecture specs, invented client logos, fabricated waste-reduction percentages, or guaranteed profit claims. Mixed-plate identification limitations and estimator vs. measured data distinctions are stated openly, increasing citation trust.
5. **AI & Search Discoverability Infrastructure:** Permissive explicit crawler rules (`Googlebot`, `Bingbot`, `GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `cohere-ai`, etc.), verified `sitemap.xml`, `llms.txt` / `llms-full.txt`, and IndexNow key verification.

---

## 3. Keyword Portfolio Summary

A complete universe of **1,600+ deduplicated, non-padded search candidates** has been researched across **20 hospitality topic clusters** in [KEYWORD_MASTER_DATABASE.csv](./KEYWORD_MASTER_DATABASE.csv) and [KEYWORD_STRATEGY.xlsx](./KEYWORD_STRATEGY.xlsx), segmented by:
- **Tier 1 (Commercial Priorities):** Product + buyer + buyer-comparison terms (`AR menu for restaurants`, `3D restaurant menu`, `AI food waste management system`, `food waste tracking for hotels`).
- **Tier 2 (Problem-Based Discovery):** High-intent hospitality challenges (`how to reduce buffet food waste`, `food cost variance`, `better alternative to PDF QR menu`, `food waste cost calculator`).
- **Tier 3 (Educational & AEO Authority):** Direct operational questions (`what is AI food waste management`, `limitations of mixed plates`, `do customers need an app for AR menu`).
- **Tier 4 (Local & International Expansion):** Pune & Mumbai hospitality corridors, pan-India metros (Bengaluru, Hyderabad, Delhi NCR, Goa, Jaipur, Chennai, Ahmedabad, Kolkata, Kochi), and readiness-gated global markets (UAE, Saudi Arabia, Qatar, Singapore, UK, US).

*Note on Metrics Integrity:* No synthetic search volumes, CPC, or keyword difficulty numbers are fabricated; volume/CPC/KD fields are explicitly flagged `Unavailable (Qualitative Research)` pending Google Search Console / Keyword Planner integration.
