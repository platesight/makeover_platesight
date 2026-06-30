import type { MetadataRoute } from "next";

const FALLBACK_SITE_URL = "https://platesight.in";

function normalizeSiteUrl(rawUrl?: string): string {
    if (!rawUrl) return FALLBACK_SITE_URL;
    const trimmed = rawUrl.trim();
    if (!trimmed) return FALLBACK_SITE_URL;
    return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_NAME = "PlateSight";
export const DEFAULT_OG_IMAGE_PATH = "/og-image.png";
export const DEFAULT_OG_IMAGE_URL = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;

export const SOCIAL_PROFILES: string[] = [
    "https://www.instagram.com/platesight",
    "https://www.linkedin.com/company/platesight",
];

export const CRAWLER_USER_AGENTS = [
    "*",
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "ChatGPT-User",
    "OAI-SearchBot",
    "PerplexityBot",
    "ClaudeBot",
    "anthropic-ai",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
    "cohere-ai",
] as const;

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export interface StaticRouteEntry {
    path: string;
    lastModified: string;
    changeFrequency: ChangeFrequency;
    priority: number;
    includeOgImage?: boolean;
}

export const STATIC_ROUTES: StaticRouteEntry[] = [
    {
        path: "/",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 1,
        includeOgImage: true,
    },
    {
        path: "/services",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.9,
        includeOgImage: true,
    },
    {
        path: "/guides",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.85,
        includeOgImage: true,
    },
    {
        path: "/work",
        lastModified: "2026-06-30",
        changeFrequency: "monthly",
        priority: 0.8,
        includeOgImage: true,
    },
    {
        path: "/demo",
        lastModified: "2026-06-30",
        changeFrequency: "monthly",
        priority: 0.8,
        includeOgImage: true,
    },
    {
        path: "/3d-restaurant-menu",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.95,
        includeOgImage: true,
    },
    {
        path: "/ar-menu-for-restaurants",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.95,
        includeOgImage: true,
    },
    {
        path: "/pune",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.8,
        includeOgImage: true,
    },
    {
        path: "/mumbai",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.8,
        includeOgImage: true,
    },
    {
        path: "/delhi",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.8,
        includeOgImage: true,
    },
    {
        path: "/bangalore",
        lastModified: "2026-06-30",
        changeFrequency: "weekly",
        priority: 0.8,
        includeOgImage: true,
    },
    {
        path: "/about",
        lastModified: "2026-06-30",
        changeFrequency: "monthly",
        priority: 0.7,
    },
    {
        path: "/contact",
        lastModified: "2026-06-30",
        changeFrequency: "monthly",
        priority: 0.7,
    },
    {
        path: "/terms",
        lastModified: "2025-02-13",
        changeFrequency: "yearly",
        priority: 0.3,
    },
    {
        path: "/privacy",
        lastModified: "2025-02-13",
        changeFrequency: "yearly",
        priority: 0.3,
    },
    {
        path: "/pricing",
        lastModified: "2026-06-30",
        changeFrequency: "monthly",
        priority: 0.88,
        includeOgImage: true,
    },
];

export function toAbsoluteUrl(path: string): string {
    if (!path) return SITE_URL;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
