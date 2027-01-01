import { SITE_URL, toAbsoluteUrl, toAnchorBaseUrl } from "@/lib/seo/site";

interface VideoJsonLdProps {
    path: string;
    name: string;
    description: string;
    contentPath: string;
    thumbnailPath: string;
    duration: string; // ISO 8601 duration, e.g. PT1M55S
    uploadDate: string;
    transcript?: string;
}

export function VideoJsonLd({
    path,
    name,
    description,
    contentPath,
    thumbnailPath,
    duration,
    uploadDate,
    transcript,
}: VideoJsonLdProps) {
    const pageUrl = toAbsoluteUrl(path);
    const anchorBase = toAnchorBaseUrl(path);

    const schema = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "@id": `${anchorBase}#video`,
        name,
        description,
        thumbnailUrl: [toAbsoluteUrl(thumbnailPath)],
        contentUrl: toAbsoluteUrl(contentPath),
        embedUrl: pageUrl,
        uploadDate,
        duration,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#organization` },
        ...(transcript ? { transcript } : {}),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
