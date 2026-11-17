"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Group } from "three";
import gsap from "gsap";
import { ArrowUpRight, Box, Smartphone } from "lucide-react";
import { DISH_CATALOG, getDishBySlug, type DishSpec } from "@/lib/dishes";
import { isIOS, isInAppBrowser, isMobileDevice } from "@/lib/device";
import { launchNativeAr, prepareUsdzForDish } from "@/lib/ar-launch";
import type { ViewerStatus } from "@/components/3d/three-dish-stage";
import { IntroOverlay } from "@/components/sections/intro-overlay";
import { cn } from "@/lib/utils";

const ThreeDishStage = dynamic(
    () => import("@/components/3d/three-dish-stage").then((m) => m.ThreeDishStage),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-full min-h-[340px] flex items-center justify-center">
                <span className="px-3.5 py-1.5 rounded-full atelier-crystal-shelf text-xs font-medium text-[#1C241E]">
                    Preparing 3D view…
                </span>
            </div>
        ),
    }
);

const ArQrModal = dynamic(
    () => import("@/components/3d/ar-qr-modal").then((m) => m.ArQrModal),
    { ssr: false }
);

const subscribeNoop = () => () => {};
const subscribeReducedMotion = (cb: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

export function Hero() {
    const [manualDish, setManualDish] = useState<DishSpec | null>(null);
    const [viewerStatus, setViewerStatus] = useState<ViewerStatus>("loading");
    const [heroBgReady, setHeroBgReady] = useState(false);
    const [introComplete, setIntroComplete] = useState(false);
    const [inspectMode, setInspectMode] = useState(false);
    const [qrModalMode, setQrModalMode] = useState<"desktop-qr" | "in-app-browser" | null>(null);
    const [bannerDismissed, setBannerDismissed] = useState(false);

    const mobile = useSyncExternalStore(subscribeNoop, isMobileDevice, () => false);
    const inAppBrowser = useSyncExternalStore(subscribeNoop, isInAppBrowser, () => false);
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        () => false
    );
    const urlDishParam = useSyncExternalStore(
        subscribeNoop,
        () => new URLSearchParams(window.location.search).get("dish"),
        () => null
    );
    const urlArParam = useSyncExternalStore(
        subscribeNoop,
        () => new URLSearchParams(window.location.search).get("ar") === "1",
        () => false
    );

    const selectedDish = manualDish ?? (urlDishParam ? getDishBySlug(urlDishParam) : DISH_CATALOG[0]);
    const arPromptBanner = urlArParam && !bannerDismissed;

    const portalRef = useRef<HTMLDivElement>(null);
    const dishButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const metricGroupRef = useRef<Group | null>(null);
    const activeModelUrlRef = useRef<string>(DISH_CATALOG[0].modelUrl);
    const usdzWarmTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (usdzWarmTimerRef.current) {
                window.clearTimeout(usdzWarmTimerRef.current);
            }
        };
    }, []);

    // Gentle aperture entrance after intro without moving backdrop relative to fixed 3D dish
    useEffect(() => {
        if (!introComplete || prefersReducedMotion || !portalRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                portalRef.current,
                { scale: 1.012 },
                { scale: 1, duration: 0.55, ease: "power3.out", clearProps: "transform" }
            );
        });
        return () => ctx.revert();
    }, [introComplete, prefersReducedMotion]);

    const handleStatusChange = useCallback((next: ViewerStatus, activeUrl?: string) => {
        setViewerStatus(next);
        if (activeUrl) {
            activeModelUrlRef.current = activeUrl;
        }
    }, []);

    const handleModelReady = useCallback(
        (metricGroup: Group, activeUrl: string) => {
            metricGroupRef.current = metricGroup;
            activeModelUrlRef.current = activeUrl;

            if (usdzWarmTimerRef.current) {
                window.clearTimeout(usdzWarmTimerRef.current);
            }
            if (isIOS()) {
                usdzWarmTimerRef.current = window.setTimeout(() => {
                    prepareUsdzForDish(selectedDish, metricGroup).catch(() => undefined);
                }, 120);
            }
        },
        [selectedDish]
    );

    const activeIndex = DISH_CATALOG.findIndex((d) => d.id === selectedDish.id);

    const selectDish = useCallback((dish: DishSpec) => {
        setManualDish(dish);
        setInspectMode(false);
        setBannerDismissed(true);
        metricGroupRef.current = null;
        activeModelUrlRef.current = dish.modelUrl;
    }, []);

    const handleViewAR = () => {
        setBannerDismissed(true);
        void launchNativeAr({
            dish: selectedDish,
            activeModelUrl: activeModelUrlRef.current,
            metricSceneGroup: metricGroupRef.current,
            targetPath: "/product",
            onOpenQrModal: (mode) => setQrModalMode(mode),
        });
    };

    const handleDishKeyDown = (e: React.KeyboardEvent, idx: number) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            e.preventDefault();
            const next = (idx + 1) % DISH_CATALOG.length;
            selectDish(DISH_CATALOG[next]);
            dishButtonRefs.current[next]?.focus();
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            e.preventDefault();
            const prev = (idx - 1 + DISH_CATALOG.length) % DISH_CATALOG.length;
            selectDish(DISH_CATALOG[prev]);
            dishButtonRefs.current[prev]?.focus();
        }
    };

    return (
        <>
            <IntroOverlay
                isAssetReady={heroBgReady && (viewerStatus === "ready" || viewerStatus === "error")}
                onComplete={() => setIntroComplete(true)}
            />

            <section
                id="showcase"
                className="relative w-full bg-[#F6F2EB] text-[#1C241E] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10"
            >
                <div className="max-w-[1400px] mx-auto">
                    {/* Mobile QR arrival prompt (?ar=1) */}
                    {arPromptBanner && (
                        <div className="mb-6 rounded-2xl bg-[#ECE5D8] border border-[#8A612B]/35 px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <p className="text-sm text-[#1C241E]">
                                Ready for tabletop AR: tap <strong>View in AR</strong> to place {selectedDish.shortName}.
                            </p>
                            <button
                                type="button"
                                onClick={handleViewAR}
                                disabled={viewerStatus !== "ready"}
                                className="min-h-[44px] px-5 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold disabled:opacity-50 shrink-0"
                            >
                                {viewerStatus === "ready" ? `Place ${selectedDish.shortName} in AR` : "Preparing AR…"}
                            </button>
                        </div>
                    )}

                    {/* Asymmetric Warm Mineral Atelier Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Left Column: Breathable Typography, Primary Action & Curated Tasting Menu Index */}
                        <div className="lg:col-span-5 flex flex-col gap-6">
                            <div className="space-y-4">
                                <p className="text-xs sm:text-sm font-medium text-[#8A612B]">
                                    3D &amp; AR Menus · Pune
                                </p>

                                <h1 className="font-serif font-medium text-[clamp(2.35rem,4.5vw,4.15rem)] leading-[1.02] tracking-[-0.025em] text-[#1C241E] text-balance">
                                    See the dish before it arrives.
                                </h1>

                                <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[38ch]">
                                    Interactive 3D food previews and table-scale mobile AR that run directly in your guest&apos;s browser.
                                </p>
                            </div>

                            {/* Single Focal Primary CTA + Quiet Text Secondary */}
                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href="/product"
                                    className="min-h-[48px] px-7 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors shadow-sm"
                                >
                                    <span>Explore the menu</span>
                                    <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                </Link>

                                <Link
                                    href="/contact"
                                    className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:text-[#8A612B] underline underline-offset-4 transition-colors"
                                >
                                    Contact us
                                </Link>
                            </div>

                            {/* Desktop Tasting Menu Switcher (replaces redundant summary pill + carousel chrome) */}
                            <div className="hidden lg:block pt-3 border-t border-[#1C241E]/12">
                                <div className="flex items-center justify-between text-xs text-[#4E564E] mb-2">
                                    <span>Tasting table preview</span>
                                    <span className="tabular-nums font-medium text-[#1C241E]">
                                        0{activeIndex + 1} / 0{DISH_CATALOG.length}
                                    </span>
                                </div>
                                <div
                                    role="radiogroup"
                                    aria-label="Select dish to inspect"
                                    className="divide-y divide-[#1C241E]/10"
                                >
                                    {DISH_CATALOG.map((dish, idx) => {
                                        const active = dish.id === selectedDish.id;
                                        return (
                                            <button
                                                key={dish.id}
                                                ref={(el) => {
                                                    dishButtonRefs.current[idx] = el;
                                                }}
                                                type="button"
                                                role="radio"
                                                aria-checked={active}
                                                onClick={() => selectDish(dish)}
                                                onKeyDown={(e) => handleDishKeyDown(e, idx)}
                                                className={cn(
                                                    "w-full py-2.5 px-2.5 -mx-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors",
                                                    active
                                                        ? "bg-[#ECE5D8]/90 text-[#1C241E]"
                                                        : "hover:bg-[#ECE5D8]/45 text-[#4E564E]"
                                                )}
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[#1C241E]/12 shrink-0 bg-white">
                                                        <Image
                                                            src={dish.posterUrl}
                                                            alt=""
                                                            fill
                                                            unoptimized
                                                            sizes="40px"
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium text-[#1C241E] truncate">
                                                            {dish.name}
                                                        </p>
                                                        <p className="text-xs text-[#4E564E] truncate">
                                                            {dish.portionNote}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span
                                                    className={cn(
                                                        "h-2 w-2 rounded-full shrink-0 transition-colors",
                                                        active ? "bg-[#8A612B]" : "bg-[#1C241E]/15"
                                                    )}
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Reference A Natural Daylight Garden Portal + Open 3D Dish + Single Frosted Tasting Shelf */}
                        <div className="lg:col-span-7 flex flex-col gap-3">
                            <div
                                ref={portalRef}
                                className="relative rounded-[28px] sm:rounded-[34px] atelier-portal-frame overflow-hidden bg-[#ECE5D8] min-h-[460px] sm:min-h-0 sm:aspect-[4/3] lg:aspect-[1.38/1] flex flex-col justify-end"
                            >
                                {/* Reference A in crisp sunlit fidelity — responsive vertical crop lifts oak tabletop into open window above crystal shelf on mobile */}
                                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                                    <div className="relative w-full h-[134%] -top-[24%] sm:h-full sm:top-0">
                                        <Image
                                            src="/images/hero-restaurant-garden.webp"
                                            alt="Sunlit Japanese-style garden restaurant pavilion with glass walls, water feature, greenery, and long wooden dining table"
                                            fill
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 58vw"
                                            onLoad={() => setHeroBgReady(true)}
                                            className="object-cover object-[62%_68%] sm:object-[58%_58%] lg:object-[55%_56%]"
                                        />
                                    </div>
                                    {/* Gentle bottom edge feather behind the control shelf */}
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#18201B]/28 via-transparent to-transparent"
                                    />
                                </div>

                                {/* Interactive Three.js canvas stops right above crystal shelf so frosted glass blur never re-reads live WebGL frames */}
                                <div className="absolute inset-x-0 top-0 bottom-[124px] sm:bottom-[86px] z-10">
                                    <ThreeDishStage
                                        dish={selectedDish}
                                        inspectMode={inspectMode}
                                        prefersReducedMotion={prefersReducedMotion}
                                        variant="hero"
                                        hintTone="light"
                                        onStatusChange={handleStatusChange}
                                        onModelReady={handleModelReady}
                                    />
                                </div>

                                {/* Single Slim Daylight Crystal Tasting Shelf */}
                                <div className="relative z-20 p-3 sm:p-5 pointer-events-none">
                                    <div
                                        className="atelier-crystal-shelf pointer-events-auto rounded-[20px] sm:rounded-[24px] p-3.5 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
                                        aria-live="polite"
                                        aria-atomic="true"
                                    >
                                        <div className="min-w-0 space-y-0.5 sm:space-y-1">
                                            <div className="flex items-center gap-2 text-xs font-medium text-[#8A612B]">
                                                <span>{selectedDish.category}</span>
                                                <span aria-hidden="true">·</span>
                                                <span className="truncate">{selectedDish.portionNote}</span>
                                            </div>
                                            <h2 className="font-serif text-lg sm:text-2xl font-medium text-[#1C241E] leading-tight truncate">
                                                {selectedDish.name}
                                            </h2>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => setInspectMode((v) => !v)}
                                                aria-pressed={inspectMode}
                                                className={cn(
                                                    "min-h-[44px] px-4 rounded-full border text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors",
                                                    inspectMode
                                                        ? "bg-[#1C241E] border-[#1C241E] text-[#F6F2EB]"
                                                        : "bg-white/75 border-[#1C241E]/18 text-[#1C241E] hover:bg-white"
                                                )}
                                            >
                                                <Box className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                                                <span>{inspectMode ? "Zoom On" : "3D Zoom"}</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleViewAR}
                                                className="min-h-[44px] px-5 rounded-full bg-[#1F3026] hover:bg-[#2A3F32] text-[#F6F2EB] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                                            >
                                                <Smartphone className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                                <span>
                                                    {mobile && !inAppBrowser && viewerStatus === "loading"
                                                        ? "Preparing…"
                                                        : "View in AR"}
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Compact Mobile & Tablet Horizontal Dish Switcher */}
                            <div
                                role="region"
                                aria-label="Dish selector"
                                className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
                            >
                                {DISH_CATALOG.map((dish) => {
                                    const active = dish.id === selectedDish.id;
                                    return (
                                        <button
                                            key={dish.id}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => selectDish(dish)}
                                            className={cn(
                                                "shrink-0 min-h-[44px] pl-1.5 pr-3.5 py-1.5 rounded-full border flex items-center gap-2 text-xs font-medium transition-colors",
                                                active
                                                    ? "bg-[#1F3026] border-[#1F3026] text-[#F6F2EB]"
                                                    : "bg-white/75 border-[#1C241E]/12 text-[#1C241E]"
                                            )}
                                        >
                                            <span className="relative h-7 w-7 rounded-full overflow-hidden shrink-0">
                                                <Image
                                                    src={dish.posterUrl}
                                                    alt=""
                                                    fill
                                                    unoptimized
                                                    sizes="28px"
                                                    className="object-cover"
                                                />
                                            </span>
                                            <span>{dish.shortName}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {qrModalMode !== null && (
                    <ArQrModal
                        dish={selectedDish}
                        isOpen
                        mode={qrModalMode}
                        targetPath="/product"
                        onClose={() => setQrModalMode(null)}
                    />
                )}
            </section>
        </>
    );
}
