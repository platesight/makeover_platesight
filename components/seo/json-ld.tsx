import { SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo/site";

export function JsonLd() {
    const knowledgeGraph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: SITE_URL,
                logo: `${SITE_URL}/favicon.ico`,
                image: `${SITE_URL}/og-image.png`,
                description:
                    "PlateSight is India's premier 3D and Augmented Reality (AR) web development studio for luxury restaurants, offering WebAR menus, 3D food visualization, and high-conversion web development.",
                sameAs: SOCIAL_PROFILES,
                email: "platesight@gmail.com",
                telephone: "+91-8669483266",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Kothrud",
                    addressLocality: "Pune",
                    addressRegion: "Maharashtra",
                    postalCode: "411038",
                    addressCountry: "IN",
                },
                founders: [
                    { "@id": `${SITE_URL}/#aditya-raj` },
                    { "@id": `${SITE_URL}/#gandhaar-joshi` },
                ],
                contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+91-8669483266",
                    email: "platesight@gmail.com",
                    contactType: "sales",
                    availableLanguage: ["English", "Hindi", "Marathi"],
                    areaServed: "IN",
                },
                foundingDate: "2024",
                knowsAbout: [
                    "Augmented Reality (AR) Menus",
                    "3D Web Development",
                    "WebAR Hospitality Solutions",
                    "Photorealistic Food Visualization",
                    "Restaurant Marketing Technology",
                    "Spatial Computing for Restaurants",
                    "Laser-Engraved NFC Table Hardware",
                    "Local SEO for Restaurants India",
                ],
            },
            {
                "@type": "ProfessionalService",
                "@id": `${SITE_URL}/#service`,
                name: "PlateSight Web Studio",
                url: SITE_URL,
                telephone: "+91-8669483266",
                email: "platesight@gmail.com",
                priceRange: "₹3,500 - ₹5,000 / month",
                description:
                    "Luxury 3D and AR website engineering agency for high-end restaurants, cafes, and hospitality venues across India.",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Kothrud",
                    addressLocality: "Pune",
                    addressRegion: "Maharashtra",
                    postalCode: "411038",
                    addressCountry: "IN",
                },
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: 18.5074,
                    longitude: 73.8077,
                },
                areaServed: [
                    {
                        "@type": "City",
                        name: "Pune",
                        sameAs: "https://www.wikidata.org/wiki/Q1538",
                        containedInPlace: { "@type": "State", name: "Maharashtra" },
                    },
                    {
                        "@type": "City",
                        name: "Mumbai",
                        sameAs: "https://www.wikidata.org/wiki/Q1156",
                        containedInPlace: { "@type": "State", name: "Maharashtra" },
                    },
                    {
                        "@type": "City",
                        name: "Delhi",
                        sameAs: "https://www.wikidata.org/wiki/Q1353",
                        containedInPlace: { "@type": "State", name: "Delhi" },
                    },
                    {
                        "@type": "City",
                        name: "Bangalore",
                        sameAs: "https://www.wikidata.org/wiki/Q1355",
                        containedInPlace: { "@type": "State", name: "Karnataka" },
                    },
                    {
                        "@type": "Country",
                        name: "India",
                        sameAs: "https://www.wikidata.org/wiki/Q668",
                    },
                ],
                openingHoursSpecification: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                    ],
                    opens: "09:00",
                    closes: "21:00",
                },
                sameAs: SOCIAL_PROFILES,
            },
            {
                "@type": "Person",
                "@id": `${SITE_URL}/#aditya-raj`,
                name: "Aditya Raj",
                jobTitle: "Founder",
                worksFor: { "@id": `${SITE_URL}/#organization` },
                sameAs: ["https://www.linkedin.com/in/aditya-raj"],
            },
            {
                "@type": "Person",
                "@id": `${SITE_URL}/#gandhaar-joshi`,
                name: "Gandhaar Joshi",
                jobTitle: "Founder",
                worksFor: { "@id": `${SITE_URL}/#organization` },
                sameAs: ["https://www.linkedin.com/in/gandhaar-joshi"],
            },
            {
                "@type": "Product",
                "@id": `${SITE_URL}/#ar-platform`,
                name: "PlateSight AR Menu Platform",
                image: `${SITE_URL}/og-image.png`,
                description:
                    "Photorealistic 3D and Augmented Reality (AR) menu platform for luxury restaurants and hospitality venues.",
                brand: {
                    "@type": "Brand",
                    name: "PlateSight",
                },
                offers: {
                    "@type": "Offer",
                    url: `${SITE_URL}/pricing`,
                    priceCurrency: "INR",
                    price: "8000.00",
                    priceSpecification: {
                        "@type": "UnitPriceSpecification",
                        price: "8000.00",
                        priceCurrency: "INR",
                        unitCode: "MON",
                    },
                    availability: "https://schema.org/InStock",
                    seller: { "@id": `${SITE_URL}/#organization` },
                },
            },
            {
                "@type": "3DModel",
                "@id": `${SITE_URL}/#3d-food-model`,
                name: "Interactive 3D Dining GLB Food Model",
                description:
                    "Photorealistic 3D GLB food model engineered for WebAR instant table projection.",
                encoding: [
                    {
                        "@type": "MediaObject",
                        contentUrl: `${SITE_URL}/api/model`,
                        encodingFormat: "model/gltf-binary",
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": `${SITE_URL}/#home-faq`,
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Do restaurant guests need an app to view 3D food models?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "No, PlateSight WebAR runs directly inside standard mobile web browsers (Safari & Chrome) with 100% zero app downloads.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "How fast do 3D food models load on mobile connections?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Models are optimized to sub-1.5 MB and delivered via Indian edge CDN nodes in under 200ms.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Where does PlateSight provide on-site 3D food scanning services?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "PlateSight provides on-site 3D photogrammetry scanning and Web Studio services in Pune, Mumbai, Delhi, Bangalore, and major metropolitan dining hubs across India.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "What tabletop hardware does PlateSight provide?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "PlateSight provides custom laser-engraved acrylic and brushed brass table stands embedded with NTAG213 NFC microchips and QR codes.",
                        },
                    },
                ],
            },
        ],
    };

    return (
        <script
            id="global-knowledge-graph-jsonld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeGraph) }}
        />
    );
}
