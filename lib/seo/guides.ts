export type GuideLocale = "en";

export interface GuideFaqItem {
    question: string;
    answer: string;
}

export interface GuideBodySection {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
}

export interface GuideEntry {
    slug: string;
    locale: GuideLocale;
    title: string;
    description: string;
    updatedAt: string;
    keywords: string[];
    faq: GuideFaqItem[];
    bodySections: GuideBodySection[];
    relatedSlugs: string[];
}

const UPDATED_AT = "2026-02-18";

const EN_GUIDES: GuideEntry[] = [
    {
        slug: "ar-menu-benefits-for-restaurants",
        locale: "en",
        title: "AR Menu Benefits for Restaurants in India",
        description:
            "How AR menus measurably improve order confidence, reduce returns, and increase average ticket size — with real data and implementation details for Indian restaurants.",
        updatedAt: UPDATED_AT,
        keywords: [
            "ar menu benefits",
            "restaurant ar menu",
            "3d menu for restaurants",
            "interactive restaurant menu",
            "ar menu india",
        ],
        faq: [
            {
                question: "Do customers need to install an app to use an AR menu?",
                answer:
                    "No. WebAR runs directly in the mobile browser after a QR scan. Apple Safari supports AR Quick Look natively on iOS 12+, and Google Chrome supports WebXR and Scene Viewer on most Android devices running Android 8.0 or later. No app store visit is required — the entire experience loads in under 3 seconds on a 4G connection when assets are properly optimized.",
            },
            {
                question: "How much can AR menus increase average order value?",
                answer:
                    "Restaurants using visual menus with 3D dish previews typically report a 15–25% increase in average order value. The improvement comes from three factors: customers add premium items they would otherwise skip, they are more likely to order add-ons when they can see portion sizes, and order confidence reduces cancellations and substitutions by up to 30%.",
            },
            {
                question: "What phones support WebAR for restaurant menus?",
                answer:
                    "Any iPhone running iOS 12 or later (iPhone 6S and newer) supports AR Quick Look through Safari. On Android, devices with ARCore support — which includes most phones from Samsung, Xiaomi, OnePlus, Realme, and Oppo released after 2019 — work through Chrome's Scene Viewer. This covers over 85% of smartphones currently in use in India.",
            },
            {
                question: "How long does it take to set up an AR menu for a restaurant?",
                answer:
                    "A typical 20-dish AR menu takes 2–3 weeks from start to deployment. The process involves dish photography or reference collection (2–3 days), 3D modeling and texturing (7–10 days), optimization and QA testing across devices (3–4 days), and QR code integration with your website (1–2 days). Larger menus with 50+ items may take 4–6 weeks.",
            },
            {
                question: "Is AR menu technology reliable for high-traffic restaurants?",
                answer:
                    "Yes. WebAR assets are served through CDNs (Content Delivery Networks), so performance does not degrade with simultaneous users the way a local server would. Each customer's phone renders the 3D model independently. We have seen AR menus handle 500+ concurrent scans at restaurant chains without any performance issues.",
            },
        ],
        bodySections: [
            {
                heading: "Why AR menus are becoming a revenue tool, not a gimmick",
                paragraphs: [
                    "Static menus — whether printed or PDF — leave too much to imagination. A customer reading 'Paneer Tikka Masala with Saffron Cream' has no idea about the portion size, plating style, or visual appeal until the dish arrives. This uncertainty causes hesitation, order changes, and dissatisfaction when expectations don't match reality.",
                    "AR menus solve this by letting customers point their phone camera at a QR code and instantly see a photorealistic 3D model of the dish on their table. They can rotate it, zoom in on ingredients, and judge the portion before ordering. Industry data shows that visual ordering reduces return rates by 25–35% and increases first-visit order confidence significantly.",
                ],
            },
            {
                heading: "Measurable impact on restaurant revenue",
                paragraphs: [
                    "The revenue impact of AR menus goes beyond novelty. When guests can see what they are ordering, three things happen: they order higher-margin premium dishes more frequently, they add sides and beverages they would have skipped, and they rarely send dishes back.",
                    "For a restaurant doing ₹5 lakh in monthly revenue, even a 15% increase in average order value translates to ₹75,000 in additional monthly revenue — far exceeding the cost of AR menu implementation.",
                ],
                bullets: [
                    "15–25% higher average order value from visual confidence",
                    "25–35% reduction in order returns and complaints",
                    "40% faster menu decision time for first-time visitors",
                    "Higher social media sharing — AR experiences are inherently shareable",
                ],
            },
            {
                heading: "Operational benefits beyond the menu",
                paragraphs: [
                    "AR menus reduce the load on waitstaff by answering visual questions before they are asked. Guests no longer need to ask 'How big is the portion?' or 'What does it look like?' — they can see it themselves. This lets your team focus on hospitality rather than menu explanations.",
                    "For cloud kitchens and delivery-first restaurants, AR menus embedded on your website or ordering platform give customers the in-restaurant visual experience without a physical location, leveling the playing field against dine-in competitors.",
                ],
            },
            {
                heading: "Technical requirements and performance considerations",
                paragraphs: [
                    "A well-optimized 3D food model should be under 4 MB in GLB format for web delivery and under 10 MB in USDZ for iOS AR Quick Look. Models should use PBR (Physically Based Rendering) textures at 1024×1024 resolution for the best balance between visual quality and load speed.",
                    "Your website needs HTTPS (mandatory for AR features), and the hosting should support HTTP/2 for parallel asset loading. A CDN is strongly recommended — it reduces load times by 40–60% for users across India by serving assets from the nearest edge server.",
                ],
                bullets: [
                    "GLB format for Android (Chrome Scene Viewer), USDZ for iOS (AR Quick Look)",
                    "Target model size: under 4 MB for web, under 10 MB for native AR",
                    "HTTPS is mandatory — AR features will not work over HTTP",
                    "Use a CDN for asset delivery to ensure sub-3-second load times",
                ],
            },
            {
                heading: "How to start without a large upfront investment",
                paragraphs: [
                    "You do not need to digitize your entire menu on day one. Start with your 10–15 best-selling or highest-margin dishes. These are the items customers order most and where visual presentation makes the biggest impact on upselling.",
                    "Measure scan rates, time-on-model, and order conversion for the initial set. Most restaurants see enough ROI from the starter set to justify expanding to the full menu within 2–3 months.",
                ],
            },
        ],
        relatedSlugs: [
            "qr-menu-vs-ar-menu",
            "3d-food-model-pricing-india",
            "local-seo-for-restaurants-india",
        ],
    },
    {
        slug: "restaurant-website-seo-checklist-2026",
        locale: "en",
        title: "Restaurant Website SEO Checklist for 2026",
        description:
            "A complete technical and content SEO checklist for restaurant websites — covering Core Web Vitals thresholds, local search optimization, schema markup, and high-conversion page structure.",
        updatedAt: UPDATED_AT,
        keywords: [
            "restaurant website seo checklist",
            "seo for restaurants india",
            "local restaurant seo",
            "technical seo nextjs",
            "restaurant indexing checklist",
        ],
        faq: [
            {
                question: "What should a restaurant fix first for better Google rankings?",
                answer:
                    "Start with three things: (1) Make sure your site passes Core Web Vitals — LCP under 2.5 seconds, CLS under 0.1, and INP under 200ms. (2) Add LocalBusiness schema with your correct name, address, phone, hours, and cuisine type. (3) Create a dedicated page for your menu with clear headings and structured content instead of a PDF download. These three changes address the most common ranking blockers for restaurant sites.",
            },
            {
                question: "Do metadata tags alone improve search rankings?",
                answer:
                    "Metadata tags (title and description) do not directly impact rankings as a strong signal, but they significantly affect click-through rate (CTR) from search results. A compelling meta description can improve CTR by 20–30%, and higher CTR sends positive engagement signals to Google. Each page should have a unique title under 60 characters and a description under 155 characters that includes your city and cuisine type.",
            },
            {
                question: "How often should a restaurant update its website for SEO?",
                answer:
                    "Run a full technical audit quarterly — check for broken links, crawl errors in Google Search Console, and Core Web Vitals regressions. Update your menu page whenever dishes change. Refresh your Google Business Profile weekly with posts, photos, or updated hours. Freshness is a ranking signal, and Google rewards sites that show active maintenance.",
            },
            {
                question: "Should a restaurant website use a JavaScript framework like Next.js?",
                answer:
                    "Yes, frameworks like Next.js with Server-Side Rendering (SSR) or Static Site Generation (SSG) are excellent for restaurant websites. They deliver fast initial page loads (critical for Core Web Vitals), generate clean HTML that Google can easily crawl, and support automatic sitemap generation. The key is ensuring your pages are pre-rendered — avoid client-side-only rendering that forces Google to execute JavaScript to see your content.",
            },
            {
                question: "Is a blog necessary for restaurant SEO?",
                answer:
                    "A blog is helpful but not essential. Focus first on high-intent pages: your menu, contact/location page, about page, and service pages (catering, events, delivery). If you do blog, write about topics your customers actually search for — 'best restaurants for birthday party in [city]' or 'restaurants with outdoor seating in [area]' — rather than generic food articles.",
            },
        ],
        bodySections: [
            {
                heading: "Core Web Vitals: the ranking foundation",
                paragraphs: [
                    "Google uses Core Web Vitals as a direct ranking signal. For restaurant websites, the three metrics that matter most are: Largest Contentful Paint (LCP) — how fast your main content loads, which should be under 2.5 seconds; Cumulative Layout Shift (CLS) — how much the page layout shifts during loading, which should be under 0.1; and Interaction to Next Paint (INP) — how responsive the page is to user interaction, which should be under 200 milliseconds.",
                    "Common issues on restaurant sites include unoptimized hero images (causing slow LCP), web fonts loading without font-display: swap (causing CLS), and heavy third-party widgets like chat plugins and social embeds (causing poor INP). Fix these before worrying about content optimization.",
                ],
                bullets: [
                    "LCP target: under 2.5 seconds — compress images, use WebP/AVIF format, preload hero images",
                    "CLS target: under 0.1 — set explicit width/height on images and embeds, use font-display: swap",
                    "INP target: under 200ms — defer non-critical JavaScript, minimize third-party scripts",
                    "Test with PageSpeed Insights (lab data) and Chrome UX Report (real user data)",
                ],
            },
            {
                heading: "On-page SEO essentials for every restaurant page",
                paragraphs: [
                    "Every page on your restaurant website needs a unique title tag under 60 characters that includes your restaurant name and city. For example: 'The Spice Garden — Best Indian Restaurant in Koregaon Park, Pune'. The meta description should be 120–155 characters and include a call to action: 'Authentic North Indian cuisine with 50+ dishes. Dine-in, takeaway & delivery. Book a table today.'",
                    "Use a single H1 tag per page with your primary keyword. Structure the rest of the content with H2 and H3 tags in logical hierarchy. Include your address, phone number, and opening hours on every page (footer is fine) — this consistency helps Google confirm your business details across your site.",
                ],
                bullets: [
                    "Unique title tag per page: [Keyword] — [Restaurant Name] | [City]",
                    "Meta description with call-to-action and location, under 155 characters",
                    "One H1 per page, with keyword hierarchy in H2/H3 tags",
                    "NAP (Name, Address, Phone) consistent on every page",
                ],
            },
            {
                heading: "Structured data and schema markup",
                paragraphs: [
                    "Schema markup tells Google exactly what your business is and helps you appear in rich results — star ratings, hours, price range, and cuisine type shown directly in search results. The most important schema types for restaurants are: Restaurant (for your primary business listing), Menu (for your dish catalog), FAQPage (for common questions), and LocalBusiness (for map and local pack results).",
                    "Validate your schema using Google's Rich Results Test (search.google.com/test/rich-results) after every deployment. Common mistakes include mismatched addresses between schema and visible page content, missing required fields like 'servesCuisine' and 'priceRange', and using outdated schema versions.",
                ],
            },
            {
                heading: "Local search optimization",
                paragraphs: [
                    "For restaurants, over 70% of website traffic comes from local searches — 'restaurants near me', 'best biryani in Pune', or 'cafe with WiFi in Baner'. To capture this traffic, your website must align with your Google Business Profile. Ensure your business name, address, phone number, and hours are identical across your website, Google Business Profile, Zomato, Swiggy, and any directory listings.",
                    "Create city-specific landing pages if you serve multiple locations. A page titled 'Catering Services in Hinjewadi, Pune' with genuine local content will rank far better than a generic 'Catering Services' page that mentions multiple cities in passing.",
                ],
                bullets: [
                    "Claim and fully optimize your Google Business Profile with photos, menu, and posts",
                    "Ensure NAP consistency across website, GBP, Zomato, Swiggy, and Justdial",
                    "Create dedicated pages for each location or service area you cover",
                    "Respond to every Google review — response rate impacts local ranking",
                ],
            },
            {
                heading: "Monitoring and continuous improvement",
                paragraphs: [
                    "Connect Google Search Console and Google Analytics 4 to your restaurant website from day one. In Search Console, monitor the 'Performance' tab weekly — look at which queries drive impressions and clicks, identify pages with high impressions but low CTR (improve their meta descriptions), and check the 'Coverage' report for crawl errors.",
                    "Set up a quarterly review cycle: check your indexed page count, fix any new crawl errors, update stale content, and compare your Core Web Vitals scores against previous quarters. SEO is not a one-time setup — the restaurants that rank consistently are the ones that treat their website as a living asset.",
                ],
            },
        ],
        relatedSlugs: [
            "local-seo-for-restaurants-india",
            "ar-menu-benefits-for-restaurants",
            "qr-menu-vs-ar-menu",
        ],
    },
    {
        slug: "3d-food-model-pricing-india",
        locale: "en",
        title: "3D Food Model Pricing in India: What Affects Cost",
        description:
            "A transparent breakdown of 3D food model costs in India — covering per-model pricing, complexity tiers, optimization standards, file formats, and how to get the best value from your AR menu investment.",
        updatedAt: UPDATED_AT,
        keywords: [
            "3d food model pricing india",
            "ar model cost restaurant",
            "food 3d model optimization",
            "restaurant 3d menu pricing",
            "3d visualization cost",
        ],
        faq: [
            {
                question: "How much does a single 3D food model cost in India?",
                answer:
                    "Pricing typically ranges from ₹100 to ₹500 per model depending on dish complexity. A simple item like a cup of chai or a samosa falls in the ₹100–₹150 range. A standard main course dish like butter chicken with rice is usually ₹200–₹300. Complex multi-component dishes like a thali with 8–10 items, layered desserts, or dishes with translucent elements (soups, beverages with ice) can cost ₹350–₹500 per model.",
            },
            {
                question: "What file formats are 3D food models delivered in?",
                answer:
                    "Professional studios deliver models in GLB (GL Transmission Format Binary) for Android/web and USDZ (Universal Scene Description Zip) for iOS AR Quick Look. GLB files are typically 2–4 MB per model, while USDZ files run slightly larger at 3–8 MB. Some studios also provide the source FBX or OBJ files if you purchase a full-ownership package, but these are not used in production — only GLB and USDZ are web-ready.",
            },
            {
                question: "Is photorealism always necessary for AR food models?",
                answer:
                    "Not always. Photorealistic models with high-resolution PBR textures look best but cost more and load slower. For fast-casual restaurants or delivery-first brands, 'stylized realistic' models — which capture the shape, color, and key details without ultra-fine texturing — can look great at 60–70% of the cost and load 40% faster. The right choice depends on your brand positioning and target device performance.",
            },
            {
                question: "How long does it take to produce a batch of 3D food models?",
                answer:
                    "A batch of 20 models typically takes 2–3 weeks. The process includes reference photography (1–2 days), 3D sculpting and geometry (5–7 days), texturing and material setup (3–5 days), and optimization plus cross-device QA testing (2–3 days). Rush orders with a 7-day turnaround are possible at most studios for a 30–50% premium.",
            },
            {
                question: "Can I reuse the same 3D model on my website and in AR?",
                answer:
                    "Yes, but the model needs to be optimized differently for each context. A website 3D viewer can handle models up to 8–10 MB with higher polygon counts (50K–100K triangles). AR delivery on mobile browsers works best with models under 4 MB and under 30K triangles. Professional studios produce one high-detail master model and then generate optimized variants for web, AR, and thumbnail rendering.",
            },
        ],
        bodySections: [
            {
                heading: "What determines 3D food model pricing",
                paragraphs: [
                    "The biggest cost driver is dish complexity — not artistic preference. A single-component dish like a dosa or a slice of cake requires straightforward geometry and texturing. A biryani with visible rice grains, meat pieces, garnish, and a side raita requires multiple sub-models, layered textures, and careful material setup for each component.",
                    "The second major factor is optimization effort. A model that looks great in a 3D editor but crashes a mid-range Android phone is useless for AR menus. Professional studios spend 20–30% of total production time on optimization — reducing polygon counts, compressing textures, and testing across at least 5 device tiers from budget to flagship phones.",
                ],
                bullets: [
                    "Simple dishes (single component, flat texture): ₹100–₹150 per model",
                    "Standard dishes (2–3 components, detailed texture): ₹200–₹300 per model",
                    "Complex dishes (multi-layer, transparency, garnish): ₹350–₹500 per model",
                    "Optimization and QA adds 20–30% to base modeling cost",
                ],
            },
            {
                heading: "Texture quality and its impact on both cost and performance",
                paragraphs: [
                    "Textures are the single biggest factor in both visual quality and file size. A 3D food model uses multiple texture maps: a base color (diffuse) map for the dish appearance, a normal map for surface detail like rice grains or bread crust, a roughness map for distinguishing shiny sauce from matte naan, and occasionally an emissive map for items like glowing hot plates.",
                    "Each texture map is typically 1024×1024 pixels for mobile-optimized models and 2048×2048 for high-end web viewers. Doubling texture resolution quadruples file size — so a model with 2K textures across 4 maps can easily reach 12–15 MB, far too heavy for mobile AR. The sweet spot for Indian restaurant AR menus is 1K textures with selective 2K for hero detail areas.",
                ],
            },
            {
                heading: "Bulk pricing and package economics",
                paragraphs: [
                    "Most studios offer tiered pricing for bulk orders. A single model might cost ₹300, but a batch of 20 models from the same studio typically drops to ₹180–₹220 per model — a 25–40% discount. This is because setup costs (reference photography equipment, lighting calibration, project management) are amortized across the batch.",
                    "For restaurants starting their AR menu journey, the most cost-effective approach is to order a 'starter set' of 15–20 models covering your best-selling dishes, measure customer engagement, and then expand with additional batches of 10–15 models based on demand data.",
                ],
                bullets: [
                    "1–5 models: full per-model pricing applies",
                    "10–20 models: typically 25–30% volume discount",
                    "30–50 models: 35–40% discount, dedicated artist assignment",
                    "50+ models (full menu): custom pricing, usually ₹120–₹180 per model",
                ],
            },
            {
                heading: "Hidden costs to watch for",
                paragraphs: [
                    "Some studios quote low per-model prices but charge separately for critical deliverables: optimization for mobile AR (₹50–₹100 extra per model), USDZ conversion for iOS (₹30–₹50 per model), revision rounds beyond one (₹80–₹150 per revision), and hosting/CDN setup.",
                    "Before signing a contract, confirm that the quoted price includes: both GLB and USDZ formats, at least 2 revision rounds, mobile optimization and cross-device testing, and a perpetual usage license. If any of these are listed as add-ons, factor them into your true per-model cost.",
                ],
            },
            {
                heading: "Choosing between quality tiers",
                paragraphs: [
                    "If you are a premium fine-dining restaurant, invest in photorealistic models with 2K textures and detailed material setup. Your customers expect visual excellence, and the AR menu becomes a brand extension. Budget ₹350–₹500 per model.",
                    "For casual dining, cafes, and QSRs (Quick Service Restaurants), 'production realistic' models at 1K textures provide excellent visual quality at a much better price point. Budget ₹150–₹250 per model. The key is consistency — 20 well-made models at the same quality level look far better than 5 photorealistic models mixed with 15 average ones.",
                ],
            },
        ],
        relatedSlugs: [
            "ar-menu-benefits-for-restaurants",
            "qr-menu-vs-ar-menu",
            "restaurant-website-seo-checklist-2026",
        ],
    },
    {
        slug: "qr-menu-vs-ar-menu",
        locale: "en",
        title: "QR Menu vs AR Menu: Which Is Better for Restaurants?",
        description:
            "A practical comparison of QR code menus and AR menus for restaurants — covering cost, setup time, customer experience, conversion impact, and the best strategy for different restaurant types.",
        updatedAt: UPDATED_AT,
        keywords: [
            "qr menu vs ar menu",
            "digital menu comparison",
            "restaurant menu technology",
            "contactless menu options",
            "ar menu conversion",
        ],
        faq: [
            {
                question: "Is an AR menu a replacement for a QR menu?",
                answer:
                    "No — they work best together. A QR code is the access mechanism (how customers reach your menu), while AR is an experience layer (how they interact with specific dishes). The best setup uses a QR scan to open your digital menu, with AR 3D previews available on select dishes. Think of QR as the front door and AR as the showroom inside.",
            },
            {
                question: "How much does a QR menu cost compared to an AR menu?",
                answer:
                    "A basic QR menu that links to a static web page or PDF costs virtually nothing — you just need a QR code generator and a hosted page. A proper digital menu platform with ordering integration costs ₹500–₹2,000/month. An AR menu adds the cost of 3D model creation (₹100–₹500 per dish) plus a hosting and rendering platform (₹999–₹3,499/month with PlateSight). The AR investment typically pays for itself within 2–3 months through higher average order values.",
            },
            {
                question: "Which option is faster to launch?",
                answer:
                    "A QR menu can be live within 1–2 days if you use a simple menu page. A full-featured digital menu with categories, images, and ordering takes 1–2 weeks. An AR menu takes 3–4 weeks for the initial 15–20 dish set because of the 3D modeling production pipeline. However, once your models are ready, adding them to your website is a same-day process.",
            },
            {
                question: "Do QR menus still make sense in 2026?",
                answer:
                    "Absolutely. QR menus are the baseline expectation for modern restaurants. Post-2020, customers expect to scan a code and see a menu on their phone. The question is not QR or no QR — it is how good the experience is after the scan. A QR code that opens a blurry PDF is a missed opportunity. A QR code that opens a fast, beautiful digital menu with optional 3D previews is a competitive advantage.",
            },
            {
                question: "Can both QR and AR work on the same website?",
                answer:
                    "Yes, and this is the recommended approach. Your QR code points to your digital menu page. The menu page shows dish names, descriptions, prices, and high-quality photos. On select dishes, a 'View in 3D' button loads the AR model. This progressive enhancement means every customer gets a great menu experience, and those on supported devices get the premium AR layer on top.",
            },
        ],
        bodySections: [
            {
                heading: "What QR menus do well",
                paragraphs: [
                    "QR menus solved the hygiene and convenience problem that accelerated during 2020–2021. Customers scan a code, see the menu on their phone, and order without touching a shared physical menu. For restaurants, the benefits were immediate: reduced printing costs, easy real-time menu updates, and a digital touchpoint with every customer.",
                    "A well-built QR menu also collects data. You can track which dishes customers view most, how long they spend on the menu, and what percentage proceed to order. This data is invisible with printed menus and invaluable for pricing and menu engineering decisions.",
                ],
                bullets: [
                    "Zero app downloads — works through any phone camera",
                    "Instant menu updates — change prices or items in real time",
                    "Costs almost nothing to deploy — just a QR code and a web page",
                    "Data collection on menu browsing behavior",
                ],
            },
            {
                heading: "Where QR menus fall short",
                paragraphs: [
                    "The fundamental limitation of a QR menu is that it is still a flat, 2D experience. Customers see text descriptions and possibly small photographs. They cannot gauge portion size, see plating details, or visualize how a dish looks on their table. This gap between description and reality is where order hesitation, wrong expectations, and dissatisfaction originate.",
                    "Many QR menus also suffer from poor execution: slow loading, unresponsive design on older phones, tiny text, and broken links. A bad QR menu is worse than a well-designed printed menu. If you are going digital, the experience must be genuinely better than paper.",
                ],
            },
            {
                heading: "Where AR menus outperform",
                paragraphs: [
                    "AR menus bridge the gap between menu browsing and dish reality. When a customer seeing 'Grilled Chicken Sizzler — ₹450' can tap 'View in 3D' and see a photorealistic, life-sized sizzler on their table, the decision process changes fundamentally. They stop wondering if it is worth ₹450 and start imagining eating it.",
                    "This visual confidence is especially powerful for premium and unfamiliar dishes — exactly the items that drive higher ticket sizes. Restaurants report that AR-enabled dishes see 20–35% higher selection rates compared to text-and-photo menu items. The effect is strongest for first-time visitors who have no prior reference.",
                ],
                bullets: [
                    "Life-sized 3D previews on the customer's actual table",
                    "20–35% higher selection rate for AR-enabled dishes",
                    "Strongest impact on premium and unfamiliar menu items",
                    "Creates shareable moments — customers photograph and share AR experiences",
                ],
            },
            {
                heading: "Cost and timeline comparison",
                paragraphs: [
                    "A complete comparison should account for both setup and ongoing costs. A QR menu with a basic web page costs ₹0–₹500 to set up and ₹0–₹500/month for hosting. A professional digital menu platform costs ₹5,000–₹15,000 for setup and ₹500–₹2,000/month. An AR menu adds ₹15,000–₹50,000 for initial 3D model production (depending on dish count and complexity) and ₹999–₹3,499/month for the platform.",
                    "The ROI calculation is straightforward: if your restaurant does ₹3 lakh in monthly orders and AR menus increase average order value by even 10%, that is ₹30,000/month in additional revenue — more than covering the platform cost from month one.",
                ],
            },
            {
                heading: "The recommended approach: start with QR, layer in AR",
                paragraphs: [
                    "The best strategy for most restaurants is a phased rollout. Phase 1 (Week 1–2): Launch a high-quality digital menu accessible via QR code with professional food photography, clear categories, and a mobile-first responsive design. Phase 2 (Week 3–5): Add AR 3D previews for your 10–15 best-selling or highest-margin dishes. Phase 3 (Month 2–3): Measure performance data (scan rates, 3D view rates, order conversion) and expand AR coverage to additional dishes based on data.",
                    "This approach minimizes upfront investment, gives you measurable data at each stage, and ensures you are investing in AR models for the dishes that actually drive revenue.",
                ],
            },
        ],
        relatedSlugs: [
            "ar-menu-benefits-for-restaurants",
            "3d-food-model-pricing-india",
            "local-seo-for-restaurants-india",
        ],
    },
    {
        slug: "local-seo-for-restaurants-india",
        locale: "en",
        title: "Local SEO for Restaurants in India: Practical Playbook",
        description:
            "A step-by-step local SEO playbook for Indian restaurants — covering Google Business Profile optimization, citation building, review management, city-intent pages, and measuring local search performance.",
        updatedAt: UPDATED_AT,
        keywords: [
            "local seo for restaurants india",
            "restaurant local ranking",
            "google business profile restaurant",
            "restaurant schema india",
            "near me restaurant seo",
        ],
        faq: [
            {
                question: "What is the single fastest way to improve a restaurant's local Google ranking?",
                answer:
                    "Fully optimize your Google Business Profile (GBP). This means: add 20+ high-quality photos (interior, exterior, food, team), fill in every attribute (cuisine type, dining options, accessibility, payment methods), post weekly updates (new dishes, events, offers), respond to every review within 24 hours, and ensure your hours are always current. A fully optimized GBP with active engagement outranks partially filled profiles in the local 3-pack over 80% of the time.",
            },
            {
                question: "How do I rank for 'restaurants near me' searches?",
                answer:
                    "Google determines 'near me' results based on three factors: relevance (does your profile match the search?), distance (how close are you to the searcher?), and prominence (how well-known and trusted is your business online?). You cannot control distance, but you can maximize relevance by using specific cuisine and service keywords in your GBP description and website, and prominence by accumulating genuine reviews, maintaining consistent citations across directories, and keeping your website technically healthy.",
            },
            {
                question: "Do Zomato and Swiggy listings affect my Google SEO?",
                answer:
                    "Indirectly, yes. Zomato and Swiggy pages often rank on page 1 for restaurant-related searches, which means they can both compete with and complement your own website. Having consistent NAP (Name, Address, Phone) information across your website, GBP, Zomato, Swiggy, Justdial, and other directories strengthens your citation profile, which Google uses as a trust signal for local rankings. Inconsistent information (different phone numbers or address formats) weakens trust.",
            },
            {
                question: "How many Google reviews does a restaurant need to rank well locally?",
                answer:
                    "There is no minimum number, but data shows that restaurants with 50+ reviews and a 4.0+ average rating significantly outperform those with fewer reviews in local search results. More important than total count is review velocity — restaurants that receive 5–10 new reviews per month signal active business to Google. Encourage reviews by training staff to ask happy customers, adding a QR code to your bill that links directly to your Google review page, and responding to every review (positive and negative) professionally.",
            },
            {
                question: "Should a restaurant invest in Google Ads alongside SEO?",
                answer:
                    "For new restaurants or those in highly competitive areas, Google Ads (specifically Local Service Ads and Search Ads targeting 'restaurant + city' keywords) can provide immediate visibility while your organic SEO builds over 3–6 months. Budget ₹5,000–₹15,000/month for local restaurant ads. However, do not rely on ads alone — organic rankings provide sustainable, free traffic that compounds over time. The best strategy is ads for short-term visibility and SEO for long-term growth.",
            },
        ],
        bodySections: [
            {
                heading: "Why local SEO matters more than general SEO for restaurants",
                paragraphs: [
                    "Restaurants are inherently local businesses. Over 75% of restaurant website traffic comes from search queries with local intent — 'best biryani in Koregaon Park', 'cafe near me with WiFi', or 'restaurant for birthday party in Pune'. General SEO tactics like targeting broad keywords ('best Indian food' or 'top restaurants') are virtually impossible to rank for and attract the wrong audience.",
                    "Local SEO focuses on capturing customers who are ready to dine — they are searching with purchase intent and geographic intent simultaneously. A restaurant that ranks #1 for 'best North Indian restaurant in Hinjewadi' will get more actual customers than one ranking #10 for 'best North Indian restaurant in India'.",
                ],
            },
            {
                heading: "Google Business Profile: your most valuable local asset",
                paragraphs: [
                    "Your Google Business Profile is not just a directory listing — it is your most visible digital storefront. When someone searches for restaurants in your area, the GBP local 3-pack (the three businesses shown in the map box) appears above all organic results. Getting into this 3-pack should be your top local SEO priority.",
                    "Optimization checklist: Use your exact legal business name (do not stuff keywords). Select the most specific primary category ('North Indian Restaurant' is better than 'Restaurant'). Add all relevant secondary categories ('Takeaway Restaurant', 'Catering Service'). Write a 750-character description using natural language that includes your cuisine, location, specialties, and unique selling points.",
                ],
                bullets: [
                    "Add 20+ photos: storefront, interior (at least 5), food (at least 10), team (2–3)",
                    "Complete every attribute: dine-in, takeaway, delivery, outdoor seating, WiFi, parking",
                    "Post weekly: new dishes, seasonal offers, events, behind-the-scenes content",
                    "Respond to 100% of reviews within 24–48 hours",
                    "Keep hours updated — especially for holidays and special occasions",
                ],
            },
            {
                heading: "Building consistent citations across the Indian web",
                paragraphs: [
                    "Citations are mentions of your restaurant's name, address, and phone number (NAP) on other websites. Google uses citation consistency as a trust signal — if your address is listed differently on your website, GBP, Zomato, Swiggy, Justdial, and MagicPin, Google loses confidence in your location data and may rank you lower.",
                    "Create a single document with your exact NAP format and use it everywhere. For example: 'The Spice Garden, Shop 14, Phoenix Market City, Viman Nagar, Pune 411014. Phone: +91 20 1234 5678.' Every listing should use this exact format — the same abbreviations, the same pin code format, the same phone number format.",
                ],
                bullets: [
                    "Priority citations: Google Business Profile, Zomato, Swiggy, Justdial, TripAdvisor",
                    "Secondary citations: MagicPin, EazyDiner, Dineout, Yelp India, Facebook Page",
                    "Ensure 100% NAP consistency — same name, address format, and phone number everywhere",
                    "Audit citations quarterly and correct any outdated or inconsistent listings",
                ],
            },
            {
                heading: "Creating city-intent pages that rank",
                paragraphs: [
                    "If your restaurant serves customers from specific neighborhoods or cities, create dedicated landing pages for each. A page titled 'Catering Services in Baner, Pune' with genuine content about your catering capabilities, delivery radius, pricing for that area, and customer testimonials from Baner will rank far better than a generic 'Catering Services' page.",
                    "Each city-intent page should include: a locally relevant H1 heading, 300–500 words of unique content specific to that area, your address and distance from the area, relevant local landmarks, and a clear call-to-action. Do not create thin doorway pages — Google penalizes pages that are identical except for the city name.",
                ],
            },
            {
                heading: "Measuring local SEO performance",
                paragraphs: [
                    "Track three key metrics monthly: (1) Google Business Profile Insights — views, searches, direction requests, phone calls, and website clicks. These show how your GBP listing is performing. (2) Google Search Console — impressions and clicks for local queries (filter by queries containing your city name). (3) Rank tracking — use a free tool like Google Search to manually check your position for 10–15 target local queries weekly.",
                    "Set realistic timelines: local SEO improvements typically take 4–8 weeks to show measurable results. GBP optimization shows results fastest (2–4 weeks), followed by citation building (4–6 weeks), and content/page additions (6–12 weeks). Be patient and consistent — local SEO compounds over time and provides sustainable, free traffic that paid ads cannot match.",
                ],
            },
        ],
        relatedSlugs: [
            "restaurant-website-seo-checklist-2026",
            "ar-menu-benefits-for-restaurants",
            "qr-menu-vs-ar-menu",
        ],
    },
];

export const GUIDE_ENTRIES: GuideEntry[] = [...EN_GUIDES];

export function getGuidePath(_locale: GuideLocale, slug: string): string {
    return `/guides/${slug}`;
}

export function getGuidesByLocale(locale: GuideLocale): GuideEntry[] {
    return GUIDE_ENTRIES.filter((entry) => entry.locale === locale);
}

export function getGuide(locale: GuideLocale, slug: string): GuideEntry | null {
    return GUIDE_ENTRIES.find((entry) => entry.locale === locale && entry.slug === slug) ?? null;
}

export function getRelatedGuides(locale: GuideLocale, relatedSlugs: string[]): GuideEntry[] {
    const guideMap = new Map(getGuidesByLocale(locale).map((entry) => [entry.slug, entry]));
    return relatedSlugs
        .map((slug) => guideMap.get(slug))
        .filter((entry): entry is GuideEntry => Boolean(entry));
}
