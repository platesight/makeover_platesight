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

const UPDATED_AT = "2026-11-17";

const EN_GUIDES: GuideEntry[] = [
    {
        slug: "ar-menu-benefits-for-restaurants",
        locale: "en",
        title: "AR Menu Benefits for Restaurants in India",
        description:
            "How browser-based 3D and AR menus help guests understand plating, portions, and ingredients before ordering—without installing an app.",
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
                    "Seeing a dish from every angle helps guests judge portion size, plating style, and ingredients before ordering—reducing hesitation around unfamiliar or signature items.",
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
                    "An interactive web menu uses responsive mobile typography paired with 3D food previews for signature items—keeping everyday browsing fast while giving featured dishes real visual depth.",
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
                    "Only if you genuinely operate or serve distinct venues or offerings in those areas with unique, helpful details—avoid thin duplicate pages.",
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
