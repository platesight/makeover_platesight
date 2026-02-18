import { MetadataRoute } from "next";
import { GUIDE_ENTRIES, getGuidePath } from "@/lib/seo/guides";
import {
    STATIC_ROUTES,
    toAbsoluteUrl,
} from "@/lib/seo/site";

function toValidDate(dateString: string): Date {
    const normalized = /^\d{4}-\d{2}-\d{2}$/.test(dateString)
        ? `${dateString}T00:00:00.000Z`
        : dateString;
    const parsed = new Date(normalized);
    if (Number.isNaN(parsed.getTime())) {
        return new Date();
    }
    return parsed;
}

function normalizePriority(priority: number): number {
    if (Number.isNaN(priority)) return 0.5;
    if (priority < 0) return 0;
    if (priority > 1) return 1;
    return Number(priority.toFixed(2));
}

export default function sitemap(): MetadataRoute.Sitemap {
    const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => {
        const url = toAbsoluteUrl(route.path);
        return {
            url,
            lastModified: toValidDate(route.lastModified),
            changeFrequency: route.changeFrequency,
            priority: normalizePriority(route.priority),
        };
    });

    const guideEntries: MetadataRoute.Sitemap = GUIDE_ENTRIES.map((guide) => {
        const url = toAbsoluteUrl(getGuidePath(guide.locale, guide.slug));
        return {
            url,
            lastModified: toValidDate(guide.updatedAt),
            changeFrequency: "monthly",
            priority: 0.72,
        };
    });

    const dedupedByUrl = new Map<string, MetadataRoute.Sitemap[number]>();
    const mergedEntries = [...staticEntries, ...guideEntries];

    for (const entry of mergedEntries) {
        const existing = dedupedByUrl.get(entry.url);
        if (!existing) {
            dedupedByUrl.set(entry.url, entry);
            continue;
        }

        const existingTime = existing.lastModified instanceof Date
            ? existing.lastModified.getTime()
            : new Date(existing.lastModified ?? "").getTime();
        const nextTime = entry.lastModified instanceof Date
            ? entry.lastModified.getTime()
            : new Date(entry.lastModified ?? "").getTime();

        dedupedByUrl.set(entry.url, nextTime > existingTime ? entry : existing);
    }

    return Array.from(dedupedByUrl.values()).sort((a, b) => {
        if (a.url === toAbsoluteUrl("/")) return -1;
        if (b.url === toAbsoluteUrl("/")) return 1;

        const aPriority = a.priority ?? 0;
        const bPriority = b.priority ?? 0;
        if (aPriority !== bPriority) return bPriority - aPriority;

        return a.url.localeCompare(b.url);
    });
}
