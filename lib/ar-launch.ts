import type { Group } from "three";
import { isAndroid, isIOS, isInAppBrowser } from "@/lib/device";
import type { DishSpec } from "@/lib/dishes";

export type ArLaunchMode = "desktop-qr" | "in-app-browser";

const MAX_USDZ_CACHE = 3;
const usdzUrlCache = new Map<string, string>();
const usdzInflight = new Map<string, Promise<string | null>>();

export function getCachedUsdzUrl(dishId: string): string | undefined {
    return usdzUrlCache.get(dishId);
}

function storeUsdzUrl(dishId: string, blobUrl: string): void {
    const existing = usdzUrlCache.get(dishId);
    if (existing && existing !== blobUrl && existing.startsWith("blob:")) {
        URL.revokeObjectURL(existing);
    }
    usdzUrlCache.delete(dishId);
    if (usdzUrlCache.size >= MAX_USDZ_CACHE) {
        const oldestKey = usdzUrlCache.keys().next().value;
        if (oldestKey) {
            const oldUrl = usdzUrlCache.get(oldestKey);
            if (oldUrl?.startsWith("blob:")) URL.revokeObjectURL(oldUrl);
            usdzUrlCache.delete(oldestKey);
        }
    }
    usdzUrlCache.set(dishId, blobUrl);
}

/**
 * Exports and caches a true 1:1 metric USDZ blob URL from the unscaled `gltf.scene` root
 * using WebGLTextureUtils so KTX2 compressed models export cleanly for Apple AR Quick Look.
 */
export async function prepareUsdzForDish(
    dish: DishSpec,
    metricGroup: Group
): Promise<string | null> {
    if (typeof window === "undefined") return null;

    if (dish.usdzUrl) {
        return dish.usdzUrl;
    }

    const existing = usdzUrlCache.get(dish.id);
    if (existing) return existing;

    const pending = usdzInflight.get(dish.id);
    if (pending) return pending;

    const job = (async () => {
        try {
            const [{ USDZExporter }, WebGLTextureUtils] = await Promise.all([
                import("three/examples/jsm/exporters/USDZExporter.js"),
                import("three/examples/jsm/utils/WebGLTextureUtils.js"),
            ]);

            const exporter = new USDZExporter();
            exporter.setTextureUtils(WebGLTextureUtils);

            metricGroup.updateMatrixWorld(true);
            const arraybuffer = await exporter.parseAsync(metricGroup, {
                ar: {
                    anchoring: { type: "plane" },
                    planeAnchoring: { alignment: "horizontal" },
                },
                includeAnchoringProperties: true,
                quickLookCompatible: true,
                maxTextureSize: 1024,
            });
            const blob = new Blob([arraybuffer], {
                type: "model/vnd.usdz+zip",
            });
            const blobUrl = URL.createObjectURL(blob);
            storeUsdzUrl(dish.id, blobUrl);
            return blobUrl;
        } catch {
            return null;
        } finally {
            usdzInflight.delete(dish.id);
        }
    })();

    usdzInflight.set(dish.id, job);
    return job;
}

function triggerQuickLookLink(usdzHref: string): void {
    const anchor = document.createElement("a");
    anchor.setAttribute("rel", "ar");
    anchor.setAttribute("href", usdzHref);
    anchor.style.position = "fixed";
    anchor.style.opacity = "0";
    anchor.style.pointerEvents = "none";

    // Apple Quick Look requires a child <img> inside <a rel="ar"> on iOS Safari
    const img = document.createElement("img");
    img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";
    img.alt = "";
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
    onOpenQrModal: (mode: ArLaunchMode) => void;
}

export async function launchNativeAr({
    dish,
    activeModelUrl,
    metricSceneGroup,
    targetPath = "/product",
    onOpenQrModal,
}: LaunchArParams): Promise<"scene-viewer" | "quick-look" | "modal"> {
    if (typeof window === "undefined") {
        onOpenQrModal("desktop-qr");
        return "modal";
    }

    if (isInAppBrowser()) {
        onOpenQrModal("in-app-browser");
        return "modal";
    }

    if (isAndroid()) {
        const resolvedUrl = new URL(
            dish.arModelUrl || activeModelUrl || dish.modelUrl,
            window.location.origin
        ).toString();

        // Android Scene Viewer requires a public HTTPS endpoint
        if (!resolvedUrl.startsWith("https://")) {
            onOpenQrModal("desktop-qr");
            return "modal";
        }

        const fallbackUrl = new URL(
            `${targetPath}?dish=${encodeURIComponent(dish.slug)}`,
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

    if (isIOS()) {
        const cached = dish.usdzUrl || usdzUrlCache.get(dish.id);
        if (cached) {
            triggerQuickLookLink(cached);
            return "quick-look";
        }

        if (metricSceneGroup) {
            const generated = await prepareUsdzForDish(dish, metricSceneGroup);
            if (generated) {
                triggerQuickLookLink(generated);
                return "quick-look";
            }
        }

        onOpenQrModal("desktop-qr");
        return "modal";
    }

    onOpenQrModal("desktop-qr");
    return "modal";
}
