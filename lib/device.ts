export function isIOS(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || navigator.vendor || "";
    const isStandardIOS = /iPhone|iPod|iPad/i.test(ua);
    const isIPadOS =
        /Macintosh/i.test(ua) &&
        typeof navigator.maxTouchPoints === "number" &&
        navigator.maxTouchPoints > 1;
    return isStandardIOS || isIPadOS;
}

export function isAndroid(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || "";
    return /Android/i.test(ua);
}

export function isMobileDevice(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    return (
        isIOS() ||
        isAndroid() ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent || ""
        )
    );
}

export function isInAppBrowser(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || "";
    return /Instagram|FBAN|FBAV|WhatsApp|Line\/|LinkedInApp|Snapchat/i.test(ua);
}

export function isWebGLAvailable(): boolean {
    if (typeof window === "undefined" || typeof document === "undefined") {
        return true;
    }
    try {
        const canvas = document.createElement("canvas");
        return Boolean(
            window.WebGLRenderingContext &&
                (canvas.getContext("webgl2") || canvas.getContext("webgl"))
        );
    } catch {
        return false;
    }
}
