import type { GuideEntry } from "@/lib/seo/guides";
import { DEFAULT_OG_IMAGE_URL, SITE_URL, toAbsoluteUrl } from "@/lib/seo/site";

interface GuideJsonLdProps {
    guide: GuideEntry;
    path: string;
    inLanguage: "en-IN";
}

export function GuideJsonLd({ guide, path, inLanguage }: GuideJsonLdProps) {
    const articleUrl = toAbsoluteUrl(path);

    const graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": `${articleUrl}#article`,
                headline: guide.title,
                description: guide.description,
                datePublished: guide.updatedAt,
                dateModified: guide.updatedAt,
                inLanguage,
                mainEntityOfPage: { "@id": `${articleUrl}#webpage` },
                isPartOf: { "@id": `${SITE_URL}/#website` },
                author: { "@id": `${SITE_URL}/#organization` },
                publisher: { "@id": `${SITE_URL}/#organization` },
                image: [DEFAULT_OG_IMAGE_URL],
            },
            {
                "@type": "FAQPage",
                "@id": `${articleUrl}#faq`,
                inLanguage,
                mainEntity: guide.faq.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
    );
}
