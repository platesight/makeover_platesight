export function JsonLd() {
    const organization = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "PlateSight",
        url: "https://platesight.in",
        logo: "https://platesight.in/favicon.ico",
        description:
            "Affordable AR, 3D and SEO-powered websites for restaurants and local businesses. Immersive, fast, and conversion-focused.",
        sameAs: ["https://www.instagram.com/platesight"],
        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-8669483266",
            contactType: "sales",
            availableLanguage: ["English", "Hindi"],
            areaServed: ["IN"],
        },
    };

    const localBusiness = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "PlateSight",
        url: "https://platesight.in",
        telephone: "+91-8669483266",
        email: "platesight@gmail.com",
        priceRange: "₹999 - ₹3499",
        description:
            "AR & 3D website development studio for restaurants, cafes, and local businesses in Pune, Sambhaji Nagar, and across India.",
        areaServed: [
            {
                "@type": "City",
                name: "Pune",
                containedInPlace: { "@type": "State", name: "Maharashtra" },
            },
            {
                "@type": "City",
                name: "Sambhaji Nagar",
                containedInPlace: { "@type": "State", name: "Maharashtra" },
            },
            { "@type": "Country", name: "India" },
        ],
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Web Development Services",
            itemListElement: [
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "AR Website Development",
                        description:
                            "Interactive Augmented Reality integration for restaurant menus and product visualization.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "3D Website Experiences",
                        description:
                            "3D models and immersive visuals for branding and product showcase.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "SEO Optimization",
                        description:
                            "Search engine ranking strategies for local and global reach.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Custom Web Development",
                        description:
                            "Next.js and React based fast-loading responsive websites.",
                    },
                },
            ],
        },
    };

    const webSite = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "PlateSight",
        url: "https://platesight.in",
        potentialAction: {
            "@type": "SearchAction",
            target: "https://platesight.in/?q={search_term_string}",
            "query-input": "required name=search_term_string",
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webSite) }}
            />
        </>
    );
}
