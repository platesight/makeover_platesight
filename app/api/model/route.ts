import { NextResponse } from "next/server";

const MODEL_SOURCE = "https://bucket.demo.platesight.in/pasta.glb";

export const runtime = "nodejs";
// Cache the model for 24 hours on the CDN edge
export const revalidate = 86400;

export async function GET() {
    const upstream = await fetch(MODEL_SOURCE, { cache: "force-cache" });

    if (!upstream.ok) {
        return new NextResponse("Model fetch failed", { status: 502 });
    }

    const buffer = await upstream.arrayBuffer();

    return new NextResponse(buffer, {
        status: 200,
        headers: {
            "Content-Type": "model/gltf-binary",
            "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
        },
    });
}
