import { SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo/site";

export function JsonLd() {
    const organization = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.ico`,
        description:
            "PlateSight is India's leading 3D and AR web development studio for restaurants. We build interactive AR menus and high-conversion websites that increase revenue through immersive food visualization.",
        sameAs: SOCIAL_PROFILES,
        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-8669483266",
            contactType: "sales",
            availableLanguage: ["English", "Hindi"],
            areaServed: ["IN"],
        },
        foundingDate: "2024",
        knowsAbout: [
            "Augmented Reality (AR)",
            "3D Web Development",
            "WebAR Menu Solutions",
            "Interactive 3D Dining",
            "Digital Food Visualization",
            "Augmented Reality Hospitality India",
            "Spatial Computing for Restaurants",
            "Restaurant Marketing Technology",
            "SEO for Local Businesses",
            "Next.js & React Development",
            "Photorealistic 3D Modeling",
            "3D Restaurant Menus",
            "AR Menus for Restaurants",
            "Interactive Restaurant Menus",
            "Petpooja POS 3D Integration",
            "Dotpe 3D Menu Integration",
            "Contactless QR Code Menus",
            "NFC Restaurant Menu Solutions",
            "Interactive Food Preview",
            "AI-Powered Menu Analytics",
            "Agentic AI Restaurant Ordering",
            "Multi-modal Restaurant Discovery",
            "Generative Engine Optimization",
            "Computer Vision Food Recognition"
        ],
    };

    const professionalService = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: SITE_NAME,
        url: SITE_URL,
        telephone: "+91-8669483266",
        email: "platesight@gmail.com",
        priceRange: "$$",
        description:
            "AR and 3D website development studio for restaurants, cafes, and local businesses in Pune, Sambhaji Nagar, and across India.",
        address: {
            "@type": "PostalAddress",
            "streetAddress": "Baner Road",
            "addressLocality": "Pune",
            "addressRegion": "Maharashtra",
            "postalCode": "411045",
            "addressCountry": "IN"
        },
        geo: {
            "@type": "GeoCoordinates",
            "latitude": 18.5590,
            "longitude": 73.7868
        },
        areaServed: [
            {
                "@type": "City",
                name: "Pune",
                sameAs: "https://www.wikidata.org/wiki/Q155711",
                containedInPlace: { "@type": "State", name: "Maharashtra", sameAs: "https://www.wikidata.org/wiki/Q1191" },
            },
            {
                "@type": "City",
                name: "Sambhaji Nagar",
                sameAs: "https://www.wikidata.org/wiki/Q982456",
                containedInPlace: { "@type": "State", name: "Maharashtra", sameAs: "https://www.wikidata.org/wiki/Q1191" },
            },
            { "@type": "Country", name: "India", sameAs: "https://www.wikidata.org/wiki/Q668" },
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
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Web Development Services",
            itemListElement: [
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "3D Restaurant Menu Development",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "AR Menu Solutions for Restaurants",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Restaurant Local SEO & Optimization",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Custom WebAR & 3D Interactive Design",
                    },
                },
            ],
        },
    };

    const webSite = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en-IN",
        description:
            "PlateSight builds affordable AR menus, 3D product visualization, and SEO-optimized websites for restaurants, cafes, and local businesses in India.",
        publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
        },
    };

    const founderAditya = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Aditya Raj",
        jobTitle: "Founder",
        worksFor: {
            "@type": "Organization",
            name: SITE_NAME,
        },
        sameAs: [
            "https://www.linkedin.com/in/aditya-raj",
        ]
    };

    const founderGandhaar = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Gandhaar Joshi",
        jobTitle: "Founder",
        worksFor: {
            "@type": "Organization",
            name: SITE_NAME,
        },
        sameAs: [
            "https://www.linkedin.com/in/gandhaar-joshi",
        ]
    };

    const model3D = {
        "@context": "https://schema.org",
        "@type": "3DModel",
        name: "Interactive 3D Dining AR Menu",
        description: "Interactive 3D digital food model of a pasta bowl for augmented reality menus.",
        encoding: [
            {
                "@type": "MediaObject",
                contentUrl: `${SITE_URL}/models/pasta8k.glb`,
                encodingFormat: "model/gltf-binary"
            }
        ]
    };

    const productOffer = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: "PlateSight AR Menu Platform",
        description:
            "Complete AR menu SaaS platform for restaurants. Includes 20 3D food models, custom restaurant website, NFC/QR setup, onboarding, hosting, and support.",
        brand: { "@type": "Brand", name: SITE_NAME },
        offers: {
            "@type": "Offer",
            price: "8000",
            priceCurrency: "INR",
            priceValidUntil: "2027-12-31",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/pricing`,
            description: "All-inclusive monthly plan for AR menu platform and hosting",
            areaServed: [
                { "@type": "City", name: "Pune", sameAs: "https://www.wikidata.org/wiki/Q155711" },
                { "@type": "City", name: "Mumbai", sameAs: "https://www.wikidata.org/wiki/Q987" },
                { "@type": "City", name: "Delhi", sameAs: "https://www.wikidata.org/wiki/Q1353" },
                { "@type": "City", name: "Bangalore", sameAs: "https://www.wikidata.org/wiki/Q1355" },
                { "@type": "Country", name: "India", sameAs: "https://www.wikidata.org/wiki/Q668" },
            ],
        },
        category: "Restaurant Technology Platform",
        applicationCategory: "FoodService, OrderManagement, AugmentedReality",
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalService) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webSite) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(founderAditya) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(founderGandhaar) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(model3D) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productOffer) }}
            />
        </>
    );
}
