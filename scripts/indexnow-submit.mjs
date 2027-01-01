#!/usr/bin/env node

const DEFAULT_INDEXNOW_KEY = "dc9230657a59367e12bc42b1038d2deb";

const ALL_CANONICAL_PATHS = [
    "/",
    "/product",
    "/how-it-works",
    "/for-restaurants",
    "/ai-waste-management",
    "/tools/food-waste-calculator",
    "/3d-restaurant-menu",
    "/ar-menu-for-restaurants",
    "/guides",
    "/guides/ar-menu-benefits-for-restaurants",
    "/guides/qr-menu-vs-ar-menu",
    "/guides/restaurant-website-seo-checklist-2026",
    "/guides/local-seo-for-restaurants-india",
    "/guides/hotel-food-waste-management-india-guide",
    "/guides/banquet-buffet-food-waste-reduction-india",
    "/guides/manual-waste-logs-vs-ai-food-waste-tracking",
    "/guides/hotel-food-cost-variance-and-waste-analytics",
    "/guides/running-a-30-day-hotel-kitchen-waste-pilot",
    "/pune",
    "/mumbai",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
];

const args = process.argv.slice(2);
const host = process.env.INDEXNOW_HOST ?? "www.platesight.in";
const key = process.env.INDEXNOW_KEY ?? DEFAULT_INDEXNOW_KEY;
const endpoint = process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";

const urls =
    args.includes("--all") || args.length === 0
        ? ALL_CANONICAL_PATHS.map((p) => `https://${host}${p === "/" ? "" : p}`)
        : args;

const keyLocation =
    process.env.INDEXNOW_KEY_LOCATION ?? `https://${host}/${key}.txt`;

const payload = {
    host,
    key,
    keyLocation,
    urlList: urls,
};

try {
    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
    });

    const bodyText = await response.text();
    if (!response.ok) {
        console.error(`IndexNow submission failed (${response.status}): ${bodyText}`);
        process.exit(1);
    }

    console.log(
        `Submitted ${urls.length} URL(s) to IndexNow (${endpoint}) using keyLocation ${keyLocation}`
    );
} catch (error) {
    console.error("Failed to submit IndexNow request.");
    console.error(error);
    process.exit(1);
}
