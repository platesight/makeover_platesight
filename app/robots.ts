import { MetadataRoute } from "next";
import { CRAWLER_USER_AGENTS, SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: CRAWLER_USER_AGENTS.map((userAgent) => ({
            userAgent,
            allow: "/",
            disallow: "/api/",
        })),
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: new URL(SITE_URL).host,
    };
}
