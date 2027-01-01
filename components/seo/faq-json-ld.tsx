import { toAnchorBaseUrl } from "@/lib/seo/site";

export interface FaqEntry {
    question: string;
    answer: string;
}

interface FaqJsonLdProps {
    path: string;
    items: FaqEntry[];
    inLanguage?: string;
}

export function FaqJsonLd({ path, items, inLanguage = "en-IN" }: FaqJsonLdProps) {
    const anchorBase = toAnchorBaseUrl(path);

    const graph = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${anchorBase}#faq`,
        inLanguage,
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
    );
}
