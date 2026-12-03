import {
    CONTACT_EMAIL,
    CONTACT_PHONE_E164,
    FOUNDERS,
    SITE_NAME,
    SITE_URL,
    SOCIAL_PROFILES,
} from "@/lib/seo/site";

export function JsonLd() {
    const [aditya, gandhaar] = FOUNDERS;

    const knowledgeGraph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: SITE_URL,
                logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/logo.png`,
                    width: 512,
                    height: 512,
                },
                image: `${SITE_URL}/og-image.png`,
                description:
                    "PlateSight builds interactive 3D food previews, browser-based AR menus, and AI-assisted kitchen food-waste tracking for restaurants, cafes, and hotels.",
                sameAs: SOCIAL_PROFILES,
                email: CONTACT_EMAIL,
                telephone: CONTACT_PHONE_E164,
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Pune",
                    addressRegion: "Maharashtra",
                    addressCountry: "IN",
                },
                areaServed: {
                    "@type": "Country",
                    name: "India",
                },
                founder: [
                    { "@id": `${SITE_URL}/#aditya-raj` },
                    { "@id": `${SITE_URL}/#gandhaar-joshi` },
                ],
                contactPoint: {
                    "@type": "ContactPoint",
                    telephone: CONTACT_PHONE_E164,
                    email: CONTACT_EMAIL,
                    contactType: "sales",
                    availableLanguage: ["English", "Hindi"],
                    areaServed: "IN",
                },
                knowsAbout: [
                    "3D Restaurant Menus",
                    "WebAR Menus for Restaurants",
                    "Interactive 3D Food Previews",
                    "3D Food Model Capture",
                    "AI Food Waste Management Software",
                    "Hotel Food Waste Tracking",
                    "Commercial Kitchen Food Waste Analytics",
                    "Event-Wise and Property-Wise Waste Comparison",
                    "Food Waste Cost Estimation",
                ],
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: SITE_URL,
                inLanguage: "en-IN",
                description:
                    "Interactive 3D and AR restaurant menus alongside AI food-waste monitoring and analytics for hotels and commercial kitchens.",
                publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
                "@type": "Person",
                "@id": `${SITE_URL}/#aditya-raj`,
                name: aditya.name,
                jobTitle: "Co-founder",
                url: aditya.profileUrl,
                image: `${SITE_URL}${aditya.portrait}`,
                worksFor: { "@id": `${SITE_URL}/#organization` },
                sameAs: [aditya.profileUrl, aditya.linkedin, aditya.instagram],
            },
            {
                "@type": "Person",
                "@id": `${SITE_URL}/#gandhaar-joshi`,
                name: gandhaar.name,
                jobTitle: "Co-founder",
                url: gandhaar.profileUrl,
                image: `${SITE_URL}${gandhaar.portrait}`,
                worksFor: { "@id": `${SITE_URL}/#organization` },
                sameAs: [
                    gandhaar.profileUrl,
                    gandhaar.linkedin,
                    gandhaar.github,
                    gandhaar.instagram,
                ],
            },
            {
                "@type": "SoftwareApplication",
                "@id": `${SITE_URL}/#webar-platform`,
                name: "PlateSight WebAR Menu Platform",
                applicationCategory: "BusinessApplication",
                applicationSubCategory: "Interactive 3D & AR Restaurant Menu Software",
                operatingSystem: "iOS, Android, Web Browser",
                url: `${SITE_URL}/ar-menu-for-restaurants`,
                provider: { "@id": `${SITE_URL}/#organization` },
                description:
                    "Browser-based 3D food preview and table-side AR menu platform supporting Apple Quick Look and Google Scene Viewer without an app download.",
                featureList: [
                    "360-degree interactive browser 3D food models",
                    "Apple AR Quick Look (.usdz) and Google Scene Viewer / WebXR (.glb) table-side AR",
                    "QR code and NFC table-card launch with zero app download",
                    "Calibrated dish dimensions and responsive desktop/mobile framing",
                ],
            },
            {
                "@type": "SoftwareApplication",
                "@id": `${SITE_URL}/#ai-food-waste-platform`,
                name: "PlateSight AI Food Waste Management and Analytics",
                applicationCategory: "BusinessApplication",
                applicationSubCategory: "Hospitality Food Waste Management Software",
                operatingSystem: "Web Dashboard",
                url: `${SITE_URL}/ai-waste-management`,
                provider: { "@id": `${SITE_URL}/#organization` },
                description:
                    "AI-assisted food-waste monitoring and operational analytics platform for hotels, restaurants, and commercial kitchens to identify wasted items, compare events and properties, track meal-period trends, and estimate associated food costs using verified cost data.",
                featureList: [
                    "Food item and waste category identification across service operations",
                    "Item-wise, meal-period, and event-wise food waste analytics",
                    "Multi-property hotel comparison and consolidated operational dashboards",
                    "Financial waste-cost estimation using verified food-cost data",
                    "Guest-count and compatible historical spreadsheet analysis",
                ],
            },
            {
                "@type": "Service",
                "@id": `${SITE_URL}/#service`,
                name: "PlateSight 3D Menu Studio and Hospitality Solutions",
                url: `${SITE_URL}/for-restaurants`,
                provider: { "@id": `${SITE_URL}/#organization` },
                serviceType: [
                    "3D Food Model Capture and Menu Delivery",
                    "Interactive 3D and AR Restaurant Menus",
                    "QR and NFC Table Experience Setup",
                    "AI-Assisted Kitchen Food Waste Monitoring and Analytics",
                ],
                areaServed: [
                    { "@type": "City", name: "Pune" },
                    { "@type": "City", name: "Mumbai" },
                    { "@type": "Country", name: "India" },
                ],
            },
        ],
    };

    return (
        <script
            id="platesight-knowledge-graph"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeGraph) }}
        />
    );
}
