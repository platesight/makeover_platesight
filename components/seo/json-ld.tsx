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
        foundingDate: "2024",
        knowsAbout: [
            "Augmented Reality",
            "3D Web Development",
            "AR Menus",
            "Restaurant Website Development",
            "SEO for Restaurants",
            "Next.js Development",
        ],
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
        sameAs: ["https://www.instagram.com/platesight"],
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
        description:
            "PlateSight builds affordable AR menus, 3D product visualization, and SEO-optimized websites for restaurants, cafes, and local businesses in India.",
        inLanguage: "en-IN",
        publisher: {
            "@type": "Organization",
            name: "PlateSight",
            url: "https://platesight.in",
        },
    };

    const breadcrumbList = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://platesight.in",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Services",
                item: "https://platesight.in/services",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: "Portfolio",
                item: "https://platesight.in/work",
            },
            {
                "@type": "ListItem",
                position: 4,
                name: "Live Demo",
                item: "https://platesight.in/demo",
            },
            {
                "@type": "ListItem",
                position: 5,
                name: "Pricing",
                item: "https://platesight.in/pricing",
            },
            {
                "@type": "ListItem",
                position: 6,
                name: "About",
                item: "https://platesight.in/about",
            },
            {
                "@type": "ListItem",
                position: 7,
                name: "Contact",
                item: "https://platesight.in/contact",
            },
        ],
    };

    const faqPage = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
            {
                "@type": "Question",
                name: "What is an AR menu for restaurants?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "An AR (Augmented Reality) menu lets restaurant customers view realistic 3D models of dishes on their phone before ordering. PlateSight builds interactive AR menus that increase customer engagement and order values.",
                },
            },
            {
                "@type": "Question",
                name: "How much does a restaurant website cost with PlateSight?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "PlateSight offers monthly subscription plans starting at ₹999/month for a basic website, ₹1,999/month for the Growth plan with AR menus and 3D models, and ₹3,499/month for the Premium plan with full custom development.",
                },
            },
            {
                "@type": "Question",
                name: "Does PlateSight provide SEO optimization for restaurant websites?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Every PlateSight website comes with built-in SEO optimization including meta tags, structured data, fast loading speeds, and mobile-first design to help your restaurant rank higher on Google.",
                },
            },
            {
                "@type": "Question",
                name: "Can I see a live demo of AR menus before ordering?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Absolutely! Visit the Live Demo page on platesight.in to interact with 3D food models and experience our AR technology firsthand — no sign-up required.",
                },
            },
            {
                "@type": "Question",
                name: "Which cities does PlateSight serve?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "PlateSight is based in Pune, Maharashtra and serves restaurants and local businesses across India, including Sambhaji Nagar (Aurangabad), Mumbai, Bangalore, and all other cities.",
                },
            },
            {
                "@type": "Question",
                name: "What technology does PlateSight use to build websites?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "PlateSight builds websites using Next.js and React with server-side rendering for blazing-fast performance. AR experiences use WebXR and Three.js for seamless 3D visualization directly in the browser.",
                },
            },
        ],
    };

    const siteNavigation = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Site Navigation",
        itemListElement: [
            {
                "@type": "SiteNavigationElement",
                position: 1,
                name: "Home",
                url: "https://platesight.in",
            },
            {
                "@type": "SiteNavigationElement",
                position: 2,
                name: "Services",
                url: "https://platesight.in/services",
            },
            {
                "@type": "SiteNavigationElement",
                position: 3,
                name: "Portfolio",
                url: "https://platesight.in/work",
            },
            {
                "@type": "SiteNavigationElement",
                position: 4,
                name: "Live Demo",
                url: "https://platesight.in/demo",
            },
            {
                "@type": "SiteNavigationElement",
                position: 5,
                name: "Pricing",
                url: "https://platesight.in/pricing",
            },
            {
                "@type": "SiteNavigationElement",
                position: 6,
                name: "About",
                url: "https://platesight.in/about",
            },
            {
                "@type": "SiteNavigationElement",
                position: 7,
                name: "Contact",
                url: "https://platesight.in/contact",
            },
        ],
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
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigation) }}
            />
        </>
    );
}
