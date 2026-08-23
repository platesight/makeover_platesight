import { NextRequest, NextResponse } from "next/server";
import { R2_BASE_URL } from "@/lib/models";

export const runtime = "nodejs";
// Cache the model for 24 hours on the CDN edge
export const revalidate = 86400;

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const file = searchParams.get("file") || "pasta.glb";
    const cleanFile = file.replace(/^\//, "");
    const modelSource = `${R2_BASE_URL}/${cleanFile}`;

    try {
        const upstream = await fetch(modelSource, { cache: "force-cache" });

        if (!upstream.ok) {
            return new NextResponse(`Model fetch failed for ${cleanFile}`, { status: 502 });
        }

        const buffer = await upstream.arrayBuffer();

        return new NextResponse(buffer, {
            status: 200,
            headers: {
                "Content-Type": "model/gltf-binary",
                "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
                "Access-Control-Allow-Origin": "*",
            },
        });
    } catch (err) {
        return new NextResponse("Failed to fetch 3D model from R2 bucket", { status: 500 });
    }
}
