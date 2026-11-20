import type { Group, Texture, WebGLRenderer } from "three";
import type { DishSpec } from "@/lib/dishes";
import {
    isAndroid,
    isIOS,
    isIOSSafari,
    isIOSNonSafariBrowser,
    isInAppBrowser,
} from "@/lib/device";

export type ArLaunchMode =
    | "desktop-qr"
    | "in-app-browser"
    | "ios-safari-handoff"
    | "ios-ar-ready"
    | "mobile-unavailable";

export interface ArModalRequest {
    mode: ArLaunchMode;
    usdzUrl?: string;
}

const MAX_USDZ_CACHE = 3;
const usdzUrlCache = new Map<string, string>();
const usdzInflight = new Map<string, Promise<string | null>>();

function storeUsdzUrl(dishId: string, blobUrl: string): void {
    const existing = usdzUrlCache.get(dishId);
    if (existing && existing !== blobUrl && existing.startsWith("blob:")) {
        URL.revokeObjectURL(existing);
    }
    usdzUrlCache.delete(dishId);

    while (usdzUrlCache.size >= MAX_USDZ_CACHE) {
        const oldestKey = usdzUrlCache.keys().next().value;
        if (!oldestKey) break;
        const oldestUrl = usdzUrlCache.get(oldestKey);
        if (oldestUrl && oldestUrl.startsWith("blob:")) {
            URL.revokeObjectURL(oldestUrl);
        }
        usdzUrlCache.delete(oldestKey);
    }
    usdzUrlCache.set(dishId, blobUrl);
}

export function getCachedUsdzUrl(dishId: string): string | null {
    return usdzUrlCache.get(dishId) ?? null;
}

/**
 * Generates and caches a 1:1 metric USDZ Blob URL from the unscaled `metricSceneGroup`
 * reusing a single temporary WebGLRenderer for texture decompression to avoid context exhaustion on iOS.
 */
export async function prepareUsdzForDish(
    dish: DishSpec,
    metricSceneGroup?: Group | null
): Promise<string | null> {
    if (typeof window === "undefined") return null;

    if (dish.usdzUrl) {
        return dish.usdzUrl;
    }

    const existing = usdzUrlCache.get(dish.id);
    if (existing) {
        return existing;
    }

    const pending = usdzInflight.get(dish.id);
    if (pending) {
        return pending;
    }

    if (!metricSceneGroup) {
        return null;
    }

    const job = (async () => {
        let offscreenRenderer: WebGLRenderer | null = null;
        try {
            const [{ WebGLRenderer }, { USDZExporter }, WebGLTextureUtils] =
                await Promise.all([
                    import("three"),
                    import("three/examples/jsm/exporters/USDZExporter.js"),
                    import("three/examples/jsm/utils/WebGLTextureUtils.js"),
                ]);

            const exporter = new USDZExporter();
            exporter.setTextureUtils({
                decompress: (texture: Texture, maxTextureSize?: number) => {
                    if (!offscreenRenderer) {
                        offscreenRenderer = new WebGLRenderer({
                            antialias: false,
                            alpha: true,
                        });
                    }
                    return WebGLTextureUtils.decompress(
                        texture,
                        maxTextureSize ?? 1024,
                        offscreenRenderer
                    );
                },
            });

            metricSceneGroup.updateMatrixWorld(true);
            const arraybuffer = await exporter.parseAsync(metricSceneGroup);
            const blob = new Blob([arraybuffer], {
                type: "model/vnd.usdz+zip",
            });
            const blobUrl = URL.createObjectURL(blob);
            storeUsdzUrl(dish.id, blobUrl);
            return blobUrl;
        } catch {
            return null;
        } finally {
            const cleanupRenderer = offscreenRenderer as WebGLRenderer | null;
            if (cleanupRenderer) {
                cleanupRenderer.forceContextLoss();
                cleanupRenderer.dispose();
                offscreenRenderer = null;
            }
            usdzInflight.delete(dish.id);
        }
    })();

    usdzInflight.set(dish.id, job);
    return job;
}

export function triggerQuickLookLink(usdzHref: string): void {
    const quickLookHref = usdzHref.includes("#")
        ? usdzHref
        : `${usdzHref}#allowsContentScaling=0`;

    const anchor = document.createElement("a");
    anchor.setAttribute("rel", "ar");
    anchor.setAttribute("href", quickLookHref);
    anchor.setAttribute("download", "platesight-dish.usdz");

    const img = document.createElement("img");
    img.setAttribute(
        "src",
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E"
    );
    img.setAttribute("alt", "");
    img.style.width = "1px";
    img.style.height = "1px";
    img.style.position = "fixed";
    img.style.opacity = "0";
    img.style.pointerEvents = "none";

    anchor.appendChild(img);
    document.body.appendChild(anchor);
    anchor.click();

    window.setTimeout(() => {
        anchor.remove();
    }, 1000);
}

export interface LaunchArParams {
    dish: DishSpec;
    activeModelUrl?: string;
    metricSceneGroup?: Group | null;
    targetPath?: string;
    onOpenModal: (req: ArModalRequest) => void;
}

export async function launchNativeAr({
    dish,
    activeModelUrl,
    metricSceneGroup,
    targetPath = "/product",
    onOpenModal,
}: LaunchArParams): Promise<"scene-viewer" | "quick-look" | "modal"> {
    if (typeof window === "undefined") {
        onOpenModal({ mode: "desktop-qr" });
        return "modal";
    }

    if (isInAppBrowser()) {
        onOpenModal({ mode: "in-app-browser" });
        return "modal";
    }

    if (isIOSNonSafariBrowser()) {
        if (dish.usdzUrl) {
            triggerQuickLookLink(dish.usdzUrl);
            return "quick-look";
        }
        onOpenModal({ mode: "ios-safari-handoff" });
        return "modal";
    }

    if (isIOSSafari() || isIOS()) {
        const cached = dish.usdzUrl || usdzUrlCache.get(dish.id);
        if (cached) {
            triggerQuickLookLink(cached);
            return "quick-look";
        }

        if (metricSceneGroup) {
            const generated = await prepareUsdzForDish(dish, metricSceneGroup);
            if (generated) {
                triggerQuickLookLink(generated);
                onOpenModal({ mode: "ios-ar-ready", usdzUrl: generated });
                return "quick-look";
            }
        }

        onOpenModal({ mode: "mobile-unavailable" });
        return "modal";
    }

    if (isAndroid()) {
        const resolvedUrl = new URL(
            dish.arModelUrl || activeModelUrl || dish.modelUrl,
            window.location.origin
        ).toString();

        if (!resolvedUrl.startsWith("https://")) {
            onOpenModal({ mode: "mobile-unavailable" });
            return "modal";
        }

        const fallbackUrl = new URL(
            `${targetPath}?dish=${encodeURIComponent(dish.slug)}&ar_fallback=1`,
            window.location.origin
        ).toString();

        const intentUrl = `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(
            resolvedUrl
        )}&mode=ar_preferred&resizable=false&title=${encodeURIComponent(
            dish.name
        )}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(
            fallbackUrl
        )};end;`;

        window.location.href = intentUrl;
        return "scene-viewer";
    }

    onOpenModal({ mode: "desktop-qr" });
    return "modal";
}
