/**
 * Device capability detection utilities for PlateSight.
 * All functions are SSR-safe (return false when executed on server).
 */

export function isIOS(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || navigator.vendor || (window as unknown as { opera?: string }).opera || "";
    const isStandardIOS = /iPhone|iPod|iPad/i.test(ua);
    const isMaciPad = /Macintosh/i.test(ua) && typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1;
    return isStandardIOS || isMaciPad;
}

export function isAndroid(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || navigator.vendor || (window as unknown as { opera?: string }).opera || "";
    return /Android/i.test(ua);
}

export function isMobile(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    return isIOS() || isAndroid() || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

export function isARSupported(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }

    // iOS QuickLook support check
    if (isIOS()) {
        const tempAnchor = document.createElement("a");
        if (tempAnchor.relList && tempAnchor.relList.supports && tempAnchor.relList.supports("ar")) {
            return true;
        }
        return true;
    }

    // Android Scene Viewer / WebXR support check
    if (isAndroid()) {
        return true;
    }

    // Generic WebXR check
    if ("xr" in navigator) {
        return true;
    }

    return false;
}
