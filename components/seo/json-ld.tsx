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
                    "AI-Assisted Kitchen Food Waste Tracking",
                ],
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: SITE_URL,
                inLanguage: "en-IN",
                description:
                    "Interactive 3D and AR menus for restaurants, cafes, and hospitality brands.",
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
                operatingSystem: "iOS, Android, Web Browser",
                url: `${SITE_URL}/ar-menu-for-restaurants`,
                provider: { "@id": `${SITE_URL}/#organization` },
                description:
                    "Browser-based 3D food preview and table-side AR menu platform supporting Apple Quick Look and Google Scene Viewer without an app download.",
            },
            {
                "@type": "Service",
                "@id": `${SITE_URL}/#service`,
                name: "PlateSight 3D & AR Menu Studio",
                url: `${SITE_URL}/for-restaurants`,
                provider: { "@id": `${SITE_URL}/#organization` },
                serviceType: [
                    "3D Food Model Capture and Delivery",
                    "Interactive 3D & AR Restaurant Menus",
                    "QR and NFC Table Hardware Integration",
                    "AI-Assisted Kitchen Food-Waste Tracking",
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
