# Answer Engine Optimization (AEO) & AI Search Strategy

**Target Engines:** Google AI Overviews, Google AI Mode, ChatGPT Search, Perplexity, Gemini, Microsoft Copilot (Bing-backed)  
**Primary Objective:** Make PlateSight unambiguously understood as a hospitality technology company with **two distinct products** (1. Interactive 3D & AR Menu, 2. AI Waste Management System), maximizing clean answer extraction and credible citations without deceptive tricks.

---

## 1. Entity Clarity & Anti-Confusion Principles

- **Consistent Brand Anchor (`Organization` ID: `https://platesight.in/#organization`):** Always state PlateSight's two distinct product lines together cleanly at the entity root, and separate them cleanly at the `SoftwareApplication` node level (`#webar-platform` vs. `#ai-food-waste-platform`) and across dedicated landing pages (`/ar-menu-for-restaurants` & `/3d-restaurant-menu` vs. `/ai-waste-management`).
- **Verifiable Trust Signals:** Reference verified co-founders (`Aditya Raj`, `Gandhaar Joshi`), Pune, Maharashtra headquarters, direct email (`platesight@gmail.com`), WhatsApp/phone (`+91-8669483266`), and open honest limitations (e.g., mixed plate identification limits, estimator assumptions).

---

## 2. Structural AEO Standards Applied Across PlateSight

| AEO Pattern | Implementation Rule | Where Applied |
| :--- | :--- | :--- |
| **Answer-First Opening Paragraphs** | Every primary page and section answers *"What is..."* or *"How does..."* in 40 to 60 direct, jargon-free words immediately under H1/H2. | `/`, `/ai-waste-management`, `/ar-menu-for-restaurants`, `/3d-restaurant-menu`, `/pune`, `/mumbai`, `/tools/food-waste-calculator` |
| **1:1 Visible Q&A + `FAQPage` JSON-LD** | Zero hidden schema! Every item in `<FaqJsonLd />` is rendered in semantic `<details>` / `<summary>` SSR HTML via `FaqSection`. | `/`, `/ai-waste-management` (13 questions), `/ar-menu-for-restaurants` (8 questions), `/3d-restaurant-menu`, `/pune`, `/mumbai`, `/tools/food-waste-calculator`, all `/guides/*` |
| **HTML Comparison Tables** | Machine-readable `<table>` comparisons (`Manual Kitchen Waste Logs vs. PlateSight AI Waste Analytics`, `Static PDF/QR Menu vs. PlateSight 3D & AR Menu`). | `/ai-waste-management`, `/ar-menu-for-restaurants` |
| **VideoObject + Transcript** | Video walkthroughs paired with `VideoJsonLd` schema and accessible `.vtt` / transcript metadata. | `/ai-waste-management`, `/ar-menu-for-restaurants`, `/` |
| **`llms.txt` & `llms-full.txt`** | Concise, non-hyped, factual documentation mirrors free of internal engineering specs and synchronized with canonical URLs and dish specs (correcting `46 × 16 cm` nigiri boat). | `/public/llms.txt`, `/public/llms-full.txt` |
| **AI & Search Crawler Policies** | Explicit allow rules in `/robots.txt` for `Googlebot`, `Bingbot`, `GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `Google-Extended`, `Applebot-Extended`, `cohere-ai`, plus IndexNow for rapid Bing/Copilot discovery. | `app/robots.ts`, `lib/seo/site.ts`, `scripts/indexnow-submit.mjs` |

---

## 3. Core AEO Question Sets Covered

### AI Waste Management (13 Direct Operational Questions on `/ai-waste-management`)
1. What is AI food waste management?
2. How does AI food waste tracking work in hotels?
3. What types of food waste can be monitored?
4. Can food waste be analysed item by item?
5. Can hotels compare food waste across different properties?
6. Can food waste be tracked during weddings and large events?
7. How can food waste analytics help executive chefs?
8. How can food waste analytics help finance teams?
9. How is the estimated cost of wasted food calculated?
10. Can guest counts be used in waste analysis?
11. Can historical spreadsheet data be analysed?
12. What are the limitations of identifying food waste on mixed plates?
13. How can food waste data improve kitchen planning?

### 3D & AR Menu (8 Direct Operational Questions across `/ar-menu-for-restaurants` & `/3d-restaurant-menu`)
1. What is an augmented reality restaurant menu?
2. How does a 3D restaurant menu work?
3. Can customers view dishes in real-world scale?
4. Do customers need to download an app?
5. How do QR codes and NFC work with AR menus?
6. Does the experience work on iPhones and Android phones?
7. How are restaurant dishes converted into 3D models?
8. Can a 3D menu integrate with an existing digital menu?
