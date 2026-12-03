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
    category?: "ai-waste-management" | "3d-ar-menus";
    seoTitle?: string;
    metaDescription?: string;
    title: string;
    description: string;
    updatedAt: string;
    keywords: string[];
    faq: GuideFaqItem[];
    bodySections: GuideBodySection[];
    relatedSlugs: string[];
}

const UPDATED_AT = "2026-12-03";

const EN_GUIDES: GuideEntry[] = [
    {
        slug: "ar-menu-benefits-for-restaurants",
        locale: "en",
        category: "3d-ar-menus",
        seoTitle: "AR Menu Benefits for Restaurants in India",
        title: "AR Menu Benefits for Restaurants in India",
        description:
            "How browser-based 3D and AR menus help guests understand plating, portions, and ingredients before ordering, without installing an app.",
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
                    "No. WebAR menus run directly in the mobile browser after scanning a QR code or tapping an NFC stand. Compatible iPhones open Apple AR Quick Look from Safari, and compatible Android devices use Google Scene Viewer or WebXR in Chrome.",
            },
            {
                question: "Why do restaurants add 3D previews to their menus?",
                answer:
                    "Seeing a dish from every angle helps guests judge portion size, plating style, and ingredients before ordering, reducing hesitation around unfamiliar or signature items.",
            },
            {
                question: "What phones support browser-based AR for restaurant menus?",
                answer:
                    "Modern iPhones running iOS Safari support Apple AR Quick Look, and Android phones with Google Play Services for AR support Google Scene Viewer or WebXR. Devices without AR placement still get the interactive 3D browser preview.",
            },
            {
                question: "Do you need to digitize every item on the menu at once?",
                answer:
                    "No. Most restaurants begin with signature dishes, sharing platters, or specialty desserts where visual presentation adds the clearest context.",
            },
        ],
        bodySections: [
            {
                heading: "Why visual menus reduce table hesitation",
                paragraphs: [
                    "Printed cards and PDF menus rely on short text descriptions or small flat photos. When a guest is unfamiliar with a regional dish or plating style, they often ask staff about portion size or stick to safer, familiar choices.",
                    "Browser-based 3D previews let diners rotate a dish 360 degrees directly on their phone and, on supported devices, place it at real table scale in augmented reality before placing an order.",
                ],
            },
            {
                heading: "How WebAR fits into normal dining-room service",
                paragraphs: [
                    "A table QR code or NFC stand points directly to the menu web page. There is no account signup or app store download slowing down the table.",
                    "Because each visitor's phone renders the 3D dish locally in the browser, static assets cached via CDN scale cleanly during busy dinner shifts.",
                ],
                bullets: [
                    "GLB models for browser 3D and Android Scene Viewer",
                    "Apple AR Quick Look compatibility for iOS Safari",
                    "HTTPS delivery and compressed mobile assets",
                    "QR handoff for desktop visitors browsing from home",
                ],
            },
        ],
        relatedSlugs: [
            "qr-menu-vs-ar-menu",
            "restaurant-website-seo-checklist-2026",
            "local-seo-for-restaurants-india",
        ],
    },
    {
        slug: "qr-menu-vs-ar-menu",
        locale: "en",
        category: "3d-ar-menus",
        seoTitle: "QR Menu vs. AR Menu: What Changes for Guests",
        title: "QR Menu vs. AR Menu: What Changes for Guests",
        description:
            "A clear comparison between static PDF QR menus, mobile web menus, and interactive 3D/AR menus for restaurants and cafes.",
        updatedAt: UPDATED_AT,
        keywords: [
            "qr menu vs ar menu",
            "digital menu comparison",
            "3d menu vs pdf menu",
            "restaurant digital menu",
        ],
        faq: [
            {
                question: "Is an AR menu replacing the QR code?",
                answer:
                    "No. QR codes and NFC stands are simply the entry point on the table. Instead of opening a static PDF file, the QR link opens an interactive web menu with 3D and AR dish previews.",
            },
            {
                question: "What happens if a guest's phone does not support AR?",
                answer:
                    "Every guest still gets the interactive 3D preview inside their browser where they can rotate and inspect the dish cleanly.",
            },
            {
                question: "Can we update dishes without reprinting table QR codes?",
                answer:
                    "Yes. Because the table QR points to your web menu URL, dish descriptions, seasonal highlights, and 3D models can be updated digitally without replacing printed cards.",
            },
        ],
        bodySections: [
            {
                heading: "Static PDF QR vs. interactive web menus",
                paragraphs: [
                    "Many restaurants adopted QR codes that open multi-page PDF files designed for print. On a phone screen, PDFs force constant pinching and zooming and give no sense of portion scale.",
                    "An interactive web menu uses responsive mobile typography paired with 3D food previews for signature items, keeping everyday browsing fast while giving featured dishes real visual depth.",
                ],
            },
            {
                heading: "Where to start",
                paragraphs: [
                    "Start with your signature plates, chef specials, or sharing platters rather than modeling every beverage and side item immediately. Pair table QR codes (or NFC stands where deployed) with clear labels so guests know they can view a dish in 3D or place it on the table.",
                ],
            },
        ],
        relatedSlugs: [
            "ar-menu-benefits-for-restaurants",
            "restaurant-website-seo-checklist-2026",
            "local-seo-for-restaurants-india",
        ],
    },
    {
        slug: "restaurant-website-seo-checklist-2026",
        locale: "en",
        category: "3d-ar-menus",
        seoTitle: "Restaurant Website SEO Checklist",
        title: "Restaurant Website SEO Checklist",
        description:
            "A practical technical and content checklist for restaurant websites covering crawlable menus, Core Web Vitals, structured data, and local discovery.",
        updatedAt: UPDATED_AT,
        keywords: [
            "restaurant website seo checklist",
            "seo for restaurants india",
            "local restaurant seo",
            "technical seo nextjs",
        ],
        faq: [
            {
                question: "What should a restaurant fix first on its website?",
                answer:
                    "Publish crawlable HTML menu pages instead of PDF-only menus, ensure mobile pages load smoothly without layout shifts, and keep accurate Restaurant / LocalBusiness schema and contact details aligned with your Google Business Profile.",
            },
            {
                question: "Do 3D models slow down SEO or mobile indexing?",
                answer:
                    "Only if heavy 3D files block initial rendering. Using static poster images for initial paint and loading 3D models on demand keeps Core Web Vitals healthy.",
            },
        ],
        bodySections: [
            {
                heading: "Make menus readable for people and search engines",
                paragraphs: [
                    "Search engines and AI answer engines struggle to parse text locked inside scanned menu images or heavy PDFs. Presenting dish names, categories, and clear descriptions in semantic HTML makes your menu discoverable for local dish queries.",
                ],
                bullets: [
                    "Unique title and meta description per page",
                    "Accurate canonical URLs and sitemap coverage",
                    "Descriptive image alt text and video captions",
                    "Responsive layouts without horizontal overflow",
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
        slug: "local-seo-for-restaurants-india",
        locale: "en",
        category: "3d-ar-menus",
        seoTitle: "Local SEO for Restaurants in India",
        title: "Local SEO for Restaurants in India: Practical Playbook",
        description:
            "How restaurants in cities like Pune and Mumbai can keep Google Business Profiles, citations, and neighborhood pages accurate and consistent.",
        updatedAt: UPDATED_AT,
        keywords: [
            "local seo for restaurants india",
            "restaurant local ranking",
            "google business profile restaurant",
            "restaurant schema india",
        ],
        faq: [
            {
                question: "What matters most for local restaurant visibility?",
                answer:
                    "A complete, up-to-date Google Business Profile with accurate opening hours, real food and dining-room photography, consistent Name/Address/Phone details across directories, and timely responses to guest reviews.",
            },
            {
                question: "Should restaurants create separate pages for every neighborhood?",
                answer:
                    "Only if you genuinely operate or serve distinct venues or offerings in those areas with unique, helpful details, avoiding thin duplicate pages.",
            },
        ],
        bodySections: [
            {
                heading: "Keep your business profile and website aligned",
                paragraphs: [
                    "Diners searching nearby look for hours, location, photos, and what dishes stand out. Keeping your website's address, phone number, and cuisine focus consistent with your Google Business Profile builds clear trust signals for search engines and guests alike.",
                ],
                bullets: [
                    "Maintain consistent Name, Address, and Phone details",
                    "Use genuine photography of your dining room and signature dishes",
                    "Link directly to an accessible mobile menu rather than a hard-to-read PDF",
                ],
            },
        ],
        relatedSlugs: [
            "restaurant-website-seo-checklist-2026",
            "ar-menu-benefits-for-restaurants",
            "qr-menu-vs-ar-menu",
        ],
    },
    {
        slug: "hotel-food-waste-management-india-guide",
        locale: "en",
        category: "ai-waste-management",
        seoTitle: "Hotel Food-Waste Management Playbook (India)",
        metaDescription:
            "Operational playbook for hotel GMs, F&B directors, and chefs to monitor buffet leftovers, compare meal periods, and connect waste to verified food costs.",
        title: "Hotel Food-Waste Management in India: Operational Playbook for GMs, F&B Directors & Chefs",
        description:
            "A practical India-focused guide to diagnosing buffet overproduction, closing the theoretical vs actual food-cost gap, and deploying structured food-waste analytics in commercial hotel kitchens.",
        updatedAt: UPDATED_AT,
        keywords: [
            "hotel food waste management India",
            "hotel food waste tracking software",
            "hospitality food cost analytics India",
            "reduce buffet food waste hotels",
        ],
        faq: [
            {
                question: "Why does food waste hit Indian hotel margins harder than in Western markets?",
                answer:
                    "In many Indian full-service 4-star and 5-star hotels, Food and Beverage accounts for a much higher share of total revenue, driven by multi-cuisine breakfast buffets, corporate lunches, and wedding banquets. Unmeasured overproduction directly erodes F&B operating margins.",
            },
            {
                question: "What are the three main streams of commercial hotel food waste?",
                answer:
                    "Storage spoilage (expiry and poor FIFO rotation), kitchen prep waste (over-peeling, trim, and yield loss), and service overproduction / plate waste (unconsumed buffet chafers and cleared guest plates).",
            },
            {
                question: "Does reducing buffet overproduction mean serving smaller or emptier counters?",
                answer:
                    "No. Effective waste analytics targets back-of-house over-batching and late-shift chafer replenishment rather than cutting guest-facing quality or presentation standards.",
            },
        ],
        bodySections: [
            {
                heading: "Why Indian hotel buffets create invisible food-cost leakage",
                paragraphs: [
                    "Full-service hotels across India balance two competing pressures: guests expect abundant multi-cuisine breakfast, lunch, and dinner spreads right up until closing time, while owners and finance controllers demand tight Food Cost Percentages.",
                    "Without dish-level waste records, unconsumed chafing pans and trimmings disappear into a generic monthly store variance. Chefs see a food-cost gap without knowing which exact meal window or dish drove the loss.",
                ],
            },
            {
                heading: "Separating preventable overproduction from unavoidable trim",
                paragraphs: [
                    "Not all kitchen waste is equal. Potato skins and bone trim are expected recipe yield losses, whereas 18 kg of untouched breakfast sambar or dinner gravy left in chafers is preventable overproduction with high INR ingredient cost.",
                ],
                bullets: [
                    "Measure waste separately by meal period: Breakfast, Lunch, Hi-Tea, Dinner, and Banquets",
                    "Track top staple commodities (rice, breads, batters) separately from high-cost gravies and proteins",
                    "Convert discarded kilograms into INR procurement value so finance and culinary teams share one language",
                    "Review multi-day and multi-week patterns rather than reacting to a single outlier shift",
                ],
            },
            {
                heading: "Moving from manual clipboards to structured kitchen analytics",
                paragraphs: [
                    "Paper waste logbooks frequently break down within weeks because kitchen and stewarding teams cannot pause during peak rush hours to weigh bins and write dish names.",
                    "AI-assisted food-waste monitoring records item and waste categories across shifts and meal periods, helping hospitality teams connect leftovers with verified food-cost data on operational dashboards.",
                ],
            },
        ],
        relatedSlugs: [
            "banquet-buffet-food-waste-reduction-india",
            "manual-waste-logs-vs-ai-food-waste-tracking",
            "hotel-food-cost-variance-and-waste-analytics",
            "running-a-30-day-hotel-kitchen-waste-pilot",
        ],
    },
    {
        slug: "banquet-buffet-food-waste-reduction-india",
        locale: "en",
        category: "ai-waste-management",
        seoTitle: "Banquet & Wedding Buffet Waste Control (India)",
        metaDescription:
            "How banquet venues and hotels reduce chafer overproduction across weddings and MICE events with event-wise waste analytics and batch replenishment.",
        title: "Banquet & Wedding Buffet Food-Waste Reduction in India: PAX Forecasting & Batch Replenishment",
        description:
            "How Indian banquet operators, wedding hotels, and MICE venues reduce chafer overproduction across large guest events using item-level waste logs and two-phase batch replenishment.",
        updatedAt: UPDATED_AT,
        keywords: [
            "banquet food waste management India",
            "wedding banquet food waste reduction",
            "buffet batch replenishment strategy",
            "MICE catering food waste analytics",
        ],
        faq: [
            {
                question: "How can banquet waste analytics help when every wedding menu changes?",
                answer:
                    "Even with custom wedding menus, the underlying production categories repeat across functions: rice and biryani, gravies and dals, sambar and curries, Indian breads, salads, and desserts. Tracking event-by-event waste alongside guest counts exposes recurring over-batching across categories.",
            },
            {
                question: "What is two-phase batch replenishment for Indian buffets and banquets?",
                answer:
                    "Kitchens stage a primary portion of prepared dishes on frontline chafers while keeping the remainder in controlled hot-holding reserve, replenishing dynamically based on live guest flow rather than exposing the full batch immediately.",
            },
        ],
        bodySections: [
            {
                heading: "The economics of Indian weddings and MICE banqueting",
                paragraphs: [
                    "Banquets are often the highest-volume revenue engine for Indian hotels and convention venues, and also a major source of volatile food waste. Host families and event planners expect abundant counters through the final hour, often prompting extra production above guaranteed guest counts.",
                ],
            },
            {
                heading: "Four operational levers that protect banquet margins",
                paragraphs: [
                    "Banquet teams that systematically log post-event waste against actual PAX consistently uncover repeatable patterns across lunch conferences versus evening wedding receptions.",
                ],
                bullets: [
                    "Log post-event leftover weight alongside event date, meal type, and actual PAX served",
                    "Adopt two-phase batch replenishment (frontline display + controlled hot-holding reserve)",
                    "Use smaller chafer inserts during the final 45 minutes of service so counters still look full with less food exposed",
                    "Lock final PAX attendance confirmations closer to the event with banquet sales teams using historical consumption per guest",
                ],
            },
        ],
        relatedSlugs: [
            "hotel-food-waste-management-india-guide",
            "hotel-food-cost-variance-and-waste-analytics",
            "running-a-30-day-hotel-kitchen-waste-pilot",
        ],
    },
    {
        slug: "manual-waste-logs-vs-ai-food-waste-tracking",
        locale: "en",
        category: "ai-waste-management",
        seoTitle: "Manual Kitchen Logs vs. AI Waste Tracking",
        metaDescription:
            "Compare manual paper clipboards against AI food-waste analytics for hotel kitchens, buffets, and commercial banquet operations.",
        title: "Manual Kitchen Waste Logbooks vs. Automated AI Food-Waste Tracking: An Honest Comparison",
        description:
            "When manual kitchen waste audits work, why paper clipboards break down in high-volume hotel kitchens, and what AI-assisted food-waste analytics changes.",
        updatedAt: UPDATED_AT,
        keywords: [
            "manual waste log vs AI food waste tracking",
            "automated kitchen waste monitoring",
            "food waste analytics hotels India",
            "AI food waste tracking",
        ],
        faq: [
            {
                question: "Should a small cafe or single-shift kitchen adopt automated AI waste tracking?",
                answer:
                    "Usually a small single-shift kitchen with low daily cover volume can review waste with simple manual checks. AI food-waste identification and multi-shift analytics provide the clearest operational value in high-volume hotel buffets, multi-outlet resorts, and large banquet operations.",
            },
            {
                question: "Why do manual waste sheets fail in 4-star and 5-star hotel kitchens?",
                answer:
                    "During peak breakfast clearing or busy banquet turnarounds, kitchen teams prioritize fast dish clearing. Paper entries get skipped, approximated, or abandoned within a few weeks.",
            },
        ],
        bodySections: [
            {
                heading: "Where manual logbooks break down during live hotel service",
                paragraphs: [
                    "Almost every hotel F&B team has tried clipboard waste sheets at some point. They work for a few days under close supervision, then deteriorate into rough estimates once weekend banquets hit.",
                    "Aggregate total bin weight tells an executive chef almost nothing actionable, because teams cannot refine prep sheets without knowing whether leftovers came from rice, gravies, salads, or bakery items.",
                ],
            },
            {
                heading: "What AI food-waste analytics changes",
                paragraphs: [
                    "Structuring waste monitoring around food items, waste categories, meal periods, and verified cost benchmarks makes tracking consistent across shifts and properties.",
                ],
                bullets: [
                    "Item-level and category-level identification instead of anonymous total bin weights",
                    "Consistent logging by meal period, service date, and event",
                    "Operational trend dashboards comparing outlets and properties over time",
                    "Estimated food-cost impact using verified property food-cost data alongside historical spreadsheets",
                ],
            },
        ],
        relatedSlugs: [
            "hotel-food-waste-management-india-guide",
            "running-a-30-day-hotel-kitchen-waste-pilot",
            "hotel-food-cost-variance-and-waste-analytics",
        ],
    },
    {
        slug: "hotel-food-cost-variance-and-waste-analytics",
        locale: "en",
        category: "ai-waste-management",
        seoTitle: "Hotel Food-Cost Variance & Waste Analytics",
        metaDescription:
            "How hotel finance teams, cost controllers, and F&B directors use dish-level waste data alongside verified cost records to investigate food-cost variance.",
        title: "Closing the Hotel Food-Cost Variance Gap: Connecting Kitchen Waste to Cost Analysis",
        description:
            "How hospitality finance teams, cost controllers, and F&B directors use item-wise food waste analytics alongside verified cost records to isolate avoidable food-cost leakage.",
        updatedAt: UPDATED_AT,
        keywords: [
            "hotel food cost variance India",
            "theoretical vs actual food cost hotels",
            "hotel food cost intelligence INR",
            "kitchen waste procurement loss",
        ],
        faq: [
            {
                question: "What causes the gap between theoretical and actual food cost in hotels?",
                answer:
                    "Four main factors drive theoretical-to-actual variance: unmeasured buffet and banquet overproduction, kitchen prep trim exceeding recipe yield assumptions, storage spoilage, and unrecorded portions or pilferage. Measuring actual clearing-line waste isolates the overproduction share objectively.",
            },
            {
                question: "Do we need live ERP integration to reconcile waste cost against store issues?",
                answer:
                    "No. Most hotel cost controllers start by exporting weekly CSV/PDF dish-level waste and INR summaries from a standalone waste platform and reviewing them directly beside monthly store issue and POS reports.",
            },
        ],
        bodySections: [
            {
                heading: "Why POS and inventory ERPs alone cannot pinpoint buffet waste",
                paragraphs: [
                    "Indian hotels already run POS and material-control systems to track purchases, store issues, and guest covers. Yet those systems only tell finance that actual food cost finished at 34.5% instead of a 29% theoretical target.",
                    "They cannot tell you whether the 5.5% gap came from breakfast buffet overproduction, Sunday brunch gravies, or a 900-PAX wedding banquet.",
                ],
            },
            {
                heading: "Turning kilograms into INR margin accountability",
                paragraphs: [
                    "When dish-level waste weights are paired with property ingredient cost benchmarks, culinary and finance teams finally share objective priorities.",
                ],
                bullets: [
                    "Rank high-waste dishes using verified property food-cost data, not just raw weight",
                    "Compare waste trends alongside available guest counts across meal periods and banquet functions",
                    "Incorporate compatible operational spreadsheets alongside consolidated waste dashboards",
                ],
            },
        ],
        relatedSlugs: [
            "hotel-food-waste-management-india-guide",
            "banquet-buffet-food-waste-reduction-india",
            "manual-waste-logs-vs-ai-food-waste-tracking",
        ],
    },
    {
        slug: "running-a-30-day-hotel-kitchen-waste-pilot",
        locale: "en",
        category: "ai-waste-management",
        seoTitle: "How to Run a 30-Day Hotel Waste Pilot",
        metaDescription:
            "Implementation checklist for hotel general managers, executive chefs, and finance controllers planning a focused 30-day kitchen food-waste pilot.",
        title: "How to Run a 30-Day AI Food-Waste Pilot in a Hotel or Banquet Kitchen",
        description:
            "A practical checklist for general managers, executive chefs, and cost controllers preparing a low-disruption hotel kitchen food-waste pilot.",
        updatedAt: UPDATED_AT,
        keywords: [
            "hotel food waste pilot checklist",
            "30 day kitchen waste audit hotel",
            "implement AI food waste tracking",
            "commercial kitchen waste pilot",
        ],
        faq: [
            {
                question: "Which kitchen station should a hotel pilot first?",
                answer:
                    "Start with the highest-volume service or buffet station, such as all-day dining breakfast and dinner buffets or the main banquet operation.",
            },
            {
                question: "How much staff alignment is needed before starting a pilot?",
                answer:
                    "Focus onboarding on straightforward sorting habits for separated food items and categories while keeping culinary, operations, and finance goals aligned.",
            },
        ],
        bodySections: [
            {
                heading: "Step 1: Pick one high-volume kitchen stream and align stakeholders",
                paragraphs: [
                    "Focused pilots avoid trying to overhaul every outlet on day one. Select your primary buffet or banquet stream and align general management, the executive chef, kitchen operations, and finance before starting.",
                ],
            },
            {
                heading: "Step 2: Establish an honest baseline before adjusting menus",
                paragraphs: [
                    "Spend the first two weeks observing normal service objectively. Frame the pilot around removing operational guesswork and supporting chefs, rather than policing staff.",
                ],
                bullets: [
                    "Organize food items and key waste categories cleanly with kitchen leads",
                    "Pair property food-cost data and available guest counts or historical spreadsheets",
                    "Review breakfast, lunch, dinner, and banquet trends consistently over consecutive weeks",
                    "Use dashboard findings with the executive chef to refine batch preparation calmly",
                ],
            },
        ],
        relatedSlugs: [
            "hotel-food-waste-management-india-guide",
            "manual-waste-logs-vs-ai-food-waste-tracking",
            "banquet-buffet-food-waste-reduction-india",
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
