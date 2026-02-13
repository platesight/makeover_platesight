import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://platesight.in";

    return [
        {
            url: baseUrl,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "weekly",
            priority: 1,
            images: [
                `${baseUrl}/og-image.png`,
            ],
        },
        {
            url: `${baseUrl}/services`,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "weekly",
            priority: 0.9,
            images: [
                `${baseUrl}/og-image.png`,
            ],
        },
        {
            url: `${baseUrl}/work`,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "monthly",
            priority: 0.8,
            images: [
                `${baseUrl}/og-image.png`,
            ],
        },
        {
            url: `${baseUrl}/demo`,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "monthly",
            priority: 0.8,
            images: [
                `${baseUrl}/og-image.png`,
            ],
        },
        {
            url: `${baseUrl}/pricing`,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date("2026-02-13"),
            changeFrequency: "yearly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/terms`,
            lastModified: new Date("2026-02-10"),
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/privacy`,
            lastModified: new Date("2026-02-10"),
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];
}
