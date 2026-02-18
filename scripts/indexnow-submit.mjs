#!/usr/bin/env node

const urls = process.argv.slice(2);
const host = process.env.INDEXNOW_HOST ?? "platesight.in";
const key = process.env.INDEXNOW_KEY;
const endpoint = process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";

if (!key) {
    console.error("Missing INDEXNOW_KEY environment variable.");
    process.exit(1);
}

if (urls.length === 0) {
    console.error("Provide at least one URL. Example:");
    console.error("npm run indexnow -- https://platesight.in/guides");
    process.exit(1);
}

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

    if (!response.ok) {
        const body = await response.text();
        console.error(`IndexNow request failed with ${response.status}: ${body}`);
        process.exit(1);
    }

    console.log(`Submitted ${urls.length} URL(s) to IndexNow endpoint: ${endpoint}`);
} catch (error) {
    console.error("Failed to submit IndexNow request.");
    console.error(error);
    process.exit(1);
}

