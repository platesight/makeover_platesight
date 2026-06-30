# ✨ PlateSight: AR & 3D Web Experience Builder
**A Next.js / TypeScript platform for revolutionizing local restaurant websites with Augmented Reality and sophisticated SEO.**

PlateSight is a cutting-edge, app-free digital solution designed to help local businesses—particularly restaurants—increase online engagement, boost average order values (AOV), and maximize visibility in search engines across India. We build rich web experiences using Next.js, WebGL for 3D rendering, and optimized AR capabilities via modern browser APIs.

---

### 🚀 Core Features & Capabilities

**🎨 Augmented Reality (AR) Menus:**
*   Develop WebAR menus viewable directly on a mobile camera feed without requiring an app download.
*   Allows customers to project life-sized 3D models of dishes onto their physical tables for enhanced visualization.
*   *Impact:* Drives higher selection rates and increases confidence in ordering unfamiliar premium items.

**🌐 Interactive 3D Visualization:**
*   Create fully interactive 3D menu pages where users can rotate, zoom, and inspect photorealistic dish models.
*   The WebGL rendering is optimized for fast loading (< 4 MB) on mobile devices.

**🔎 Advanced Local SEO & Schema Markup:**
*   **Structured Data Mastery:** Implementation of complex JSON-LD schemas, including updating `Person` credentials for founders/leads to establish E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness).
*   **Site Verification:** Built-in support and integration points for Google Site Verification, Bing Webmaster Tools, and structured sitemapping (`sitemap.xml`, `robots.txt`).
*   **Indexing Management:** Supports advanced indexing tools like **IndexNow** for rapid content updates.

**💡 AI Search Optimization (GEO):**
*   We implement "Quick Answer" definition-leads—highly visible, concise blocks of text designed to capture and populate Google’s Featured Snippets and answers from generative AI search engines (e.g., Gemini, ChatGPT).
*   This component is strategically placed on critical pages (`/`, `/services`, etc.) for maximum impact.

**📚 Content Hub:**
*   Dedicated sections for educational resources:
    *   `/guides`: Comprehensive guides covering restaurant technology, SEO checklists, and industry best practices (e.g., `[slug]/page.tsx`).
    *   `/services`: Detailed breakdown of all available services and pricing models.

---

### ⚙️ Getting Started & Development

#### Prerequisites
*   Node.js (LTS version)
*   npm or yarn
*   Familiarity with Next.js App Router, TypeScript, and Tailwind CSS.

#### 1. Installation
```bash
# Clone the repository (if not already done)
git clone [repo-url]
cd makeover_platesight

# Install dependencies
npm install
```

#### 2. Running Locally
To start the development server:
```bash
npm run dev
# Access the project at http://localhost:3000
```

#### 3. Deployment & Environment Variables
Ensure your deployment environment variables are set for optimal indexing and SEO performance:

**Basic Variables:**
| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | The canonical URL of the site. | `https://platesight.in` |
| `GOOGLE_SITE_VERIFICATION` | Token required for Google Search Console verification. | `your_google_verification_token` |
| `BING_SITE_VERIFICATION` | Token required for Bing Webmaster Tools verification. | `your_bing_verification_token` |

**Advanced Indexing Variables (Optional):**
For immediate indexing of updated content:
```bash
NEXT_PUBLIC_INDEXNOW_KEY=your_indexnow_key
NEXT_PUBLIC_INDEXNOW_HOST=platesight.in
# ... and associated index now endpoints
```

#### 4. Key Development Commands
*   **Build Production Bundle:** `npm run build`
*   **Submit URLs to IndexNow (Example):**
    ```bash
    npm run indexnow -- https://platesight.in/guides
    ```

---

### 🛠️ Technical Deep Dive: SEO & Schema Implementation Notes

This section details the advanced techniques used for maximum search visibility.

#### A. JSON-LD Structured Data Updates (`components/seo/guide-json-ld.tsx`)
The author schema has been upgraded from a generic `Organization` to a structured array of typed `Person` credentials, enhancing E-E-A-T signals:

```json
"author": [
    {
        "@type": "Person",
        "name": "Gandhaar Joshi",
        "jobTitle": "Co-Founder & Technical Lead",
        // ... worksFor and sameAs links
    },
    {
        "@type": "Person",
        "name": "Aditya Raj",
        "jobTitle": "Co-Founder & Product Lead",
        // ... worksFor and sameAs links
    }
]
```

#### B. AI Visibility Optimization (QuickAnswer Component)
The reusable `<QuickAnswer />` component is critical for optimizing against generative AI search results. It provides a highly digestible, structured summary:
*   **Usage:** Integrated into `app/page.tsx`, `app/3d-restaurant-menu/page.tsx`, `app/ar-menu-for-restaurants/page.tsx`, and `app/services/page.tsx`.
*   **Goal:** To provide AI models with immediate, citable "Definition Leads" for core concepts (e.g., What is a 3D menu? How do AR menus benefit?).

#### C. Localization & Change Management (Example: Marathi Guides)
When localizing or decommissioning content (as seen in the removal of Marathi guides):
1.  **Code Update:** Remove all locale-specific routes and data sources (`lib/seo/guides.ts`).
2.  **Metadata Clean up:** Update `sitemap.ts` and components to only serve English (or target) language URLs.
3.  **Signal Removal:** Ensure JSON-LD schemas and internal links no longer point to the retired locales, minimizing crawl budget waste and potential 404/indexing confusion.

***(End of Documentation)***