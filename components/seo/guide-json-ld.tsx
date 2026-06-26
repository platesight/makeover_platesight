import type { GuideEntry } from "@/lib/seo/guides";
import { DEFAULT_OG_IMAGE_URL, SITE_NAME, SITE_URL, toAbsoluteUrl } from "@/lib/seo/site";

interface GuideJsonLdProps {
    guide: GuideEntry;
    path: string;
    inLanguage: "en-IN";
}

export function GuideJsonLd({ guide, path, inLanguage }: GuideJsonLdProps) {
    const articleUrl = toAbsoluteUrl(path);

    const article = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.updatedAt,
        dateModified: guide.updatedAt,
        inLanguage,
        mainEntityOfPage: articleUrl,
        author: [
            {
                "@type": "Person",
                name: "Gandhaar Joshi",
                jobTitle: "Co-Founder & Technical Lead",
                worksFor: {
                    "@type": "Organization",
                    name: SITE_NAME,
                    url: SITE_URL,
                },
                sameAs: [
                    "https://www.linkedin.com/in/gandhaar-joshi",
                ],
            },
            {
                "@type": "Person",
                name: "Aditya Raj",
                jobTitle: "Co-Founder & Product Lead",
                worksFor: {
                    "@type": "Organization",
                    name: SITE_NAME,
                    url: SITE_URL,
                },
                sameAs: [
                    "https://www.linkedin.com/in/aditya-raj",
                ],
            },
        ],
        publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: {
                "@type": "ImageObject",
                url: toAbsoluteUrl("/favicon.ico"),
            },
        },
        image: [DEFAULT_OG_IMAGE_URL],
    };

    const faqPage = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage,
        mainEntity: guide.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
            />
        </>
    );
}
