export function isIOS(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || navigator.vendor || "";
    const isStandardIOS = /iPhone|iPod|iPad/i.test(ua);
    const isIPadOS =
        (/Macintosh/i.test(ua) || navigator.platform === "MacIntel") &&
        typeof navigator.maxTouchPoints === "number" &&
        navigator.maxTouchPoints > 1;
    return isStandardIOS || isIPadOS;
}

export function isAndroid(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    return /Android/i.test(navigator.userAgent || "");
}

const KNOWN_IN_APP_REGEX =
    /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Orca|Barcelona|WhatsApp|Line\/|LinkedInApp|Snapchat|BytedanceWebview|musical_ly|TikTok|ByteLocale|MicroMessenger|Twitter|Slack|Discord|Telegram|Pinterest|Reddit|GSA\//i;

const IOS_THIRD_PARTY_BROWSER_REGEX =
    /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|Focus/i;

export function isInAppBrowser(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    const ua = navigator.userAgent || "";
    if (KNOWN_IN_APP_REGEX.test(ua)) {
        return true;
    }
    // Generic Android System WebView marker
    if (isAndroid() && /;\s*wv\)/i.test(ua)) {
        return true;
    }
    // Generic iOS embedded WKWebView (omits "Safari/" unlike Safari & SFSafariViewController)
    const isStandalonePwa =
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone) ||
        window.matchMedia?.("(display-mode: standalone)")?.matches;
    if (isIOS() && !isStandalonePwa && !/Safari\//i.test(ua)) {
        return true;
    }
    return false;
}

export function isIOSNonSafariBrowser(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    if (!isIOS() || isInAppBrowser()) return false;
    return IOS_THIRD_PARTY_BROWSER_REGEX.test(navigator.userAgent || "");
}

export function isIOSSafari(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
        return false;
    }
    return isIOS() && !isInAppBrowser() && !isIOSNonSafariBrowser();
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
