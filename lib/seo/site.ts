import type { Metadata, MetadataRoute } from "next";

const FALLBACK_SITE_URL = "https://www.platesight.in";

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

export const CONTACT_EMAIL = "platesight@gmail.com";
export const CONTACT_PHONE_E164 = "+91-8669483266";
export const CONTACT_WHATSAPP_NUMBER = "918669483266";
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}`;

export const FOUNDERS = [
    {
        id: "aditya-raj",
        name: "Aditya Raj",
        role: "Co-founder of PlateSight",
        profileUrl: "https://adityaraj.platesight.in/",
        profileLabel: "adityaraj.platesight.in",
        linkedin: "https://www.linkedin.com/in/aditya-rajjj/",
        instagram: "https://instagram.com/_a6r3_",
        portrait: "/images/founders/aditya-raj.webp",
        bio: "Aditya works on PlateSight's 3D web experiences and browser-based AR menus, alongside practical AI tools for kitchen operations. He enjoys turning technical ideas into things people can actually use.",
    },
    {
        id: "gandhaar-joshi",
        name: "Gandhaar Joshi",
        role: "Co-founder of PlateSight",
        profileUrl: "https://gandhaar.platesight.in/",
        profileLabel: "gandhaar.platesight.in",
        linkedin: "https://www.linkedin.com/in/gandhaar-joshi/",
        github: "https://github.com/gandhaarjoshi412",
        instagram: "https://www.instagram.com/gandhaar.j/",
        portrait: "/images/founders/gandhaar-joshi.webp",
        bio: "Gandhaar works across AR, 3D, AI and automation while studying computer science at MIT-WPU in Pune. At PlateSight, he contributes to the interactive food experiences and 3D model capture behind the product.",
    },
] as const;

export const SOCIAL_PROFILES = [
    "https://www.instagram.com/platesight_",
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
    "Perplexity-User",
    "ClaudeBot",
    "Claude-Web",
    "Claude-SearchBot",
    "anthropic-ai",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
    "DuckAssistBot",
    "Meta-ExternalAgent",
    "cohere-ai",
] as const;

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export interface StaticRouteEntry {
    path: string;
    lastModified: string;
    changeFrequency: ChangeFrequency;
    priority: number;
}

export const STATIC_ROUTES: StaticRouteEntry[] = [
    { path: "/", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 1.0 },
    { path: "/product", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
    { path: "/how-it-works", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.85 },
    { path: "/for-restaurants", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ai-waste-management", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
    { path: "/tools/food-waste-calculator", lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.85 },
    { path: "/3d-restaurant-menu", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ar-menu-for-restaurants", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
    { path: "/guides", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.85 },
    { path: "/pune", lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8 },
    { path: "/mumbai", lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", lastModified: "2026-12-03", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", lastModified: "2026-12-03", changeFrequency: "yearly", priority: 0.3 },
];

export function toAbsoluteUrl(path: string): string {
    if (!path) return SITE_URL;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const normalized = path.startsWith("/") ? path : `/${path}`;
    if (normalized === "/") return SITE_URL;
    const withoutTrailing = normalized.endsWith("/")
        ? normalized.slice(0, -1)
        : normalized;
    return `${SITE_URL}${withoutTrailing}`;
}

export function toAnchorBaseUrl(path: string): string {
    const url = toAbsoluteUrl(path);
    return url === SITE_URL ? `${SITE_URL}/` : url;
}

interface PageMetaOptions {
    title: string;
    absoluteTitle?: string;
    description: string;
    path: string;
    keywords?: string[];
    type?: "website" | "article";
    ogImageAlt?: string;
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string[];
}

export function buildPageMetadata({
    title,
    absoluteTitle,
    description,
    path,
    keywords,
    type = "website",
    ogImageAlt = `${SITE_NAME} Hospitality Technology: 3D and AR Menus and AI Food Waste Analytics`,
    publishedTime,
    modifiedTime,
    authors,
}: PageMetaOptions): Metadata {
    const ogTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
    const canonical = toAbsoluteUrl(path);
    return {
        title: absoluteTitle ? { absolute: absoluteTitle } : title,
        description,
        keywords,
        openGraph: {
            type,
            locale: "en_IN",
            url: canonical,
            siteName: SITE_NAME,
            title: ogTitle,
            description,
            ...(type === "article" && publishedTime ? { publishedTime } : {}),
            ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
            ...(type === "article" && authors?.length ? { authors } : {}),
            images: [
                {
                    url: DEFAULT_OG_IMAGE_PATH,
                    width: 1200,
                    height: 630,
                    alt: ogImageAlt,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: ogTitle,
            description,
            images: [DEFAULT_OG_IMAGE_PATH],
        },
        alternates: {
            canonical,
        },
    };
}
