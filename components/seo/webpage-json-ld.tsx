import { SITE_URL, toAbsoluteUrl, toAnchorBaseUrl } from "@/lib/seo/site";

export interface BreadcrumbItem {
    name: string;
    path: string;
}

interface WebPageJsonLdProps {
    name: string;
    description: string;
    path: string;
    breadcrumbs: BreadcrumbItem[];
    inLanguage?: string;
}

export function WebPageJsonLd({
    name,
    description,
    path,
    breadcrumbs,
    inLanguage = "en-IN",
}: WebPageJsonLdProps) {
    const url = toAbsoluteUrl(path);
    const anchorBase = toAnchorBaseUrl(path);

    const graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${anchorBase}#webpage`,
                name,
                description,
                url,
                inLanguage,
                isPartOf: { "@id": `${SITE_URL}/#website` },
                about: { "@id": `${SITE_URL}/#organization` },
                breadcrumb: { "@id": `${anchorBase}#breadcrumb` },
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${anchorBase}#breadcrumb`,
                itemListElement: breadcrumbs.map((item, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: item.name,
                    item: toAbsoluteUrl(item.path),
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
