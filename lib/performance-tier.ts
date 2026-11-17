export type PerformanceTier = "high" | "balanced" | "low";

export interface TierConfig {
    tier: PerformanceTier;
    maxPixelRatio: number;
    antialias: boolean;
    shadows: boolean;
    pmrem: boolean;
    envMapIntensity: number;
    autoRotate: boolean;
}

const CRASH_SENTINEL_KEY = "platesight_3d_crash_sentinel";

export const TIER_CONFIGS: Record<PerformanceTier, TierConfig> = {
    high: {
        tier: "high",
        maxPixelRatio: 1.25,
        antialias: true,
        shadows: true,
        pmrem: true,
        envMapIntensity: 0.92,
        autoRotate: true,
    },
    balanced: {
        tier: "balanced",
        maxPixelRatio: 1.35,
        antialias: true,
        shadows: false,
        pmrem: true,
        envMapIntensity: 0.85,
        autoRotate: true,
    },
    low: {
        tier: "low",
        maxPixelRatio: 1,
        antialias: false,
        shadows: false,
        pmrem: false,
        envMapIntensity: 0,
        autoRotate: false,
    },
};

export function getTierConfig(tier: PerformanceTier, reducedMotion = false): TierConfig {
    const base = TIER_CONFIGS[tier];
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    return {
        ...base,
        maxPixelRatio: Math.min(dpr, base.maxPixelRatio),
        autoRotate: reducedMotion ? false : base.autoRotate,
    };
}

export function downgradeTier(current: PerformanceTier): PerformanceTier {
    if (current === "high") return "balanced";
    return "low";
}

export function mark3DInitStart(): void {
    try {
        sessionStorage.setItem(CRASH_SENTINEL_KEY, "pending");
    } catch {
        // Ignore restricted storage
    }
}

export function mark3DInitSuccess(): void {
    try {
        sessionStorage.setItem(CRASH_SENTINEL_KEY, "ok");
    } catch {
        // Ignore restricted storage
    }
}

export function clear3DInitSentinel(): void {
    try {
        if (sessionStorage.getItem(CRASH_SENTINEL_KEY) === "pending") {
            sessionStorage.removeItem(CRASH_SENTINEL_KEY);
        }
    } catch {
        // Ignore
    }
}

export function detectInitialPerformanceTier(): TierConfig {
    if (typeof window === "undefined") {
        return TIER_CONFIGS.balanced;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    try {
        if (sessionStorage.getItem(CRASH_SENTINEL_KEY) === "pending") {
            return getTierConfig("low", prefersReducedMotion);
        }
    } catch {
        // Ignore restricted storage
    }

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const minEdge = Math.min(window.screen.width || 1024, window.screen.height || 768);
    const cores = navigator.hardwareConcurrency || 8;
    const memory =
        typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === "number"
            ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory!
            : 8;

    // Older devices or low-memory phones
    if (cores <= 2 || memory <= 2) {
        return getTierConfig("low", prefersReducedMotion);
    }

    // Coarse-pointer devices (phones, tablets, unfolded foldables) never enter desktop high tier
    if (coarsePointer) {
        if (memory <= 4 && minEdge < 420) {
            return {
                ...getTierConfig("balanced", prefersReducedMotion),
                maxPixelRatio: 1.15,
                antialias: false,
            };
        }
        return getTierConfig("balanced", prefersReducedMotion);
    }

    return getTierConfig("high", prefersReducedMotion);
}

export interface FpsMonitor {
    recordFrame: (timestampMs: number, continuous?: boolean) => void;
    reset: () => void;
}

export function createFpsMonitor(
    initialTier: PerformanceTier,
    onDowngrade: (nextTier: PerformanceTier, measuredFps: number) => void
): FpsMonitor {
    let activeTier = initialTier;
    let startTime = 0;
    let lastTimestamp = 0;
    let sampleCount = 0;
    let accumMs = 0;

    return {
        recordFrame(timestampMs: number, continuous = true) {
            if (activeTier === "low") return;
            if (!continuous) {
                lastTimestamp = timestampMs;
                return;
            }

            if (startTime === 0) {
                startTime = timestampMs;
                lastTimestamp = timestampMs;
                return;
            }

            const delta = timestampMs - lastTimestamp;
            lastTimestamp = timestampMs;

            if (delta <= 0 || delta > 2000) return;

            // Allow 1.5s warmup after first model mount/resume
            if (timestampMs - startTime < 1500) return;

            accumMs += delta;
            sampleCount += 1;

            // Evaluate every 20 continuous frames (or fast-bail if 6 consecutive frames stall > 100ms)
            if (sampleCount >= 20 || (sampleCount >= 6 && accumMs / sampleCount > 100)) {
                const avgFrameMs = accumMs / sampleCount;
                const avgFps = 1000 / Math.max(avgFrameMs, 1);

                accumMs = 0;
                sampleCount = 0;

                if (avgFps < 34) {
                    const nextTier = avgFps < 18 ? "low" : downgradeTier(activeTier);
                    if (nextTier !== activeTier) {
                        activeTier = nextTier;
                        startTime = 0;
                        onDowngrade(nextTier, Math.round(avgFps));
                    }
                }
            }
        },
        reset() {
            startTime = 0;
            lastTimestamp = 0;
            sampleCount = 0;
            accumMs = 0;
        },
    };
}
