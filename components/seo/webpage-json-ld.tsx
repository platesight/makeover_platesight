import { SITE_NAME, SITE_URL, toAbsoluteUrl } from "@/lib/seo/site";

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

    const webPage = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name,
        description,
        url,
        inLanguage,
        isPartOf: {
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
        },
    };

    const breadcrumbList = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: toAbsoluteUrl(item.path),
        })),
    };

    return (
        <>
            <script
                id={`webpage-jsonld-${path.replace(/[^a-zA-Z0-9_-]/g, "-")}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
            />
            <script
                id={`breadcrumb-jsonld-${path.replace(/[^a-zA-Z0-9_-]/g, "-")}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
            />
        </>
    );
}

