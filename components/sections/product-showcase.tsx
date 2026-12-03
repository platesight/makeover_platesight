"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Group } from "three";
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Smartphone } from "lucide-react";
import { EXTENDED_DEMO_DISHES, getDishBySlug, type DishSpec } from "@/lib/dishes";
import { isIOSSafari, isInAppBrowser, isMobileDevice } from "@/lib/device";
import { launchNativeAr, prepareUsdzForDish, type ArModalRequest } from "@/lib/ar-launch";
import type { ViewerStatus } from "@/components/3d/three-dish-stage";
import { SectionMotion } from "@/lib/gsap-motion";
import { cn } from "@/lib/utils";

const ThreeDishStage = dynamic(
    () => import("@/components/3d/three-dish-stage").then((m) => m.ThreeDishStage),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-[280px] sm:h-[360px] lg:h-[420px] flex items-center justify-center">
                <span className="px-3.5 py-1.5 rounded-full atelier-crystal-shelf text-xs font-medium text-[#1C241E]">
                    Preparing 3D dish stage…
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

export function ProductShowcase() {
    const [manualDish, setManualDish] = useState<DishSpec | null>(null);
    const [viewerStatus, setViewerStatus] = useState<ViewerStatus>("loading");
    const [inspectMode, setInspectMode] = useState(false);
    const [arModal, setArModal] = useState<ArModalRequest | null>(null);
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
    const urlFallbackParam = useSyncExternalStore(
        subscribeNoop,
        () => new URLSearchParams(window.location.search).get("ar_fallback") === "1",
        () => false
    );

    const selectedDish = manualDish ?? (urlDishParam ? getDishBySlug(urlDishParam) : EXTENDED_DEMO_DISHES[0]);
    const arPromptBanner = urlArParam && !bannerDismissed;
    const showFallbackNotice = urlFallbackParam && !bannerDismissed;

    const dishButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const metricGroupRef = useRef<Group | null>(null);
    const activeModelUrlRef = useRef<string>(EXTENDED_DEMO_DISHES[0].modelUrl);
    const activeDishIdRef = useRef<string>(selectedDish.id);

    useEffect(() => {
        activeDishIdRef.current = selectedDish.id;
    }, [selectedDish.id]);

    const handleStatusChange = useCallback((next: ViewerStatus, activeUrl?: string) => {
        setViewerStatus(next);
        if (activeUrl) {
            activeModelUrlRef.current = activeUrl;
        }
    }, []);

    const handleModelReady = useCallback(
        (metricGroup: Group, activeUrl: string) => {
            if (selectedDish.id !== activeDishIdRef.current) return;
            metricGroupRef.current = metricGroup;
            activeModelUrlRef.current = activeUrl;

            if (isIOSSafari()) {
                void prepareUsdzForDish(selectedDish, metricGroup);
            }
        },
        [selectedDish]
    );

    const activeIndex = EXTENDED_DEMO_DISHES.findIndex((d) => d.id === selectedDish.id);

    const selectDish = useCallback((dish: DishSpec) => {
        setManualDish(dish);
        setViewerStatus("loading");
        setInspectMode(false);
        setBannerDismissed(true);
        metricGroupRef.current = null;
        activeModelUrlRef.current = dish.modelUrl;

        const url = new URL(window.location.href);
        url.searchParams.set("dish", dish.slug);
        url.searchParams.delete("ar");
        url.searchParams.delete("ar_fallback");
        window.history.replaceState({}, "", url.toString());
    }, []);

    const stepDish = useCallback(
        (delta: number) => {
            const idx = activeIndex >= 0 ? activeIndex : 0;
            const nextIdx = (idx + delta + EXTENDED_DEMO_DISHES.length) % EXTENDED_DEMO_DISHES.length;
            selectDish(EXTENDED_DEMO_DISHES[nextIdx]);
        },
        [activeIndex, selectDish]
    );

    const handleDishKeyDown = (e: React.KeyboardEvent, index: number) => {
        let nextIndex = index;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            nextIndex = (index + 1) % EXTENDED_DEMO_DISHES.length;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            nextIndex = (index - 1 + EXTENDED_DEMO_DISHES.length) % EXTENDED_DEMO_DISHES.length;
        } else {
            return;
        }
        selectDish(EXTENDED_DEMO_DISHES[nextIndex]);
        dishButtonRefs.current[nextIndex]?.focus();
    };

    const handleLaunchAr = () => {
        setBannerDismissed(true);
        void launchNativeAr({
            dish: selectedDish,
            activeModelUrl: activeModelUrlRef.current,
            metricSceneGroup: metricGroupRef.current,
            targetPath: "/product",
            onOpenModal: (req) => setArModal(req),
        });
    };

    return (
        <div className="bg-[#F6F2EB] text-[#1C241E]">
            {/* Top Studio Stage */}
            <section className="pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-6 sm:mb-8 lg:mb-10">
                        <p className="text-sm font-medium text-[#8A612B] mb-2">Interactive 3D &amp; AR studio</p>
                        <h1 className="font-serif font-medium text-[clamp(2.15rem,4.4vw,3.75rem)] leading-[1.03] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Rotate every plated dish. Place it in your space.
                        </h1>
                        <p className="mt-3 text-sm sm:text-lg text-[#4E564E] leading-relaxed">
                            Five real restaurant dishes running directly in your web browser with calibrated metric dimensions for Apple AR Quick Look on iOS and Google Scene Viewer on Android.
                        </p>
                    </div>

                    {arPromptBanner && (
                        <div className="mb-6 rounded-2xl bg-[#ECE5D8] border border-[#1C241E]/15 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm text-[#1C241E]">
                                Ready for AR: tap <strong className="font-semibold">View in AR</strong> below to place{" "}
                                <span className="font-medium">{selectedDish.name}</span> on a flat surface.
                            </p>
                            <button
                                type="button"
                                onClick={handleLaunchAr}
                                disabled={viewerStatus !== "ready"}
                                className="min-h-[40px] px-4 rounded-full bg-[#1F3026] text-[#F6F2EB] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#2A3F32] disabled:opacity-60 transition-colors"
                            >
                                <Smartphone className="h-3.5 w-3.5 text-[#DFC295]" aria-hidden="true" />
                                <span>{viewerStatus === "ready" ? "Launch AR now" : "Preparing AR…"}</span>
                            </button>
                        </div>
                    )}

                    {showFallbackNotice && (
                        <div className="mb-6 rounded-2xl bg-[#ECE5D8] border border-[#8A612B]/30 px-5 py-3 text-sm text-[#1C241E]">
                            Your Android browser could not open Google Scene Viewer directly. Inspect {selectedDish.name} in 3D below or open in Google Chrome.
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                        {/* Left column: Dish metadata + desktop ledger */}
                        <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
                            <div className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/[0.12] p-5 sm:p-6 space-y-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-medium text-[#8A612B] mb-1">
                                            {selectedDish.category}
                                        </p>
                                        <h2 className="font-serif font-medium text-2xl sm:text-[1.75rem] leading-tight text-[#1C241E]">
                                            {selectedDish.name}
                                        </h2>
                                    </div>
                                    <span className="text-xs font-mono text-[#4E564E] shrink-0 pt-1">
                                        {String(activeIndex + 1).padStart(2, "0")}/
                                        {String(EXTENDED_DEMO_DISHES.length).padStart(2, "0")}
                                    </span>
                                </div>

                                <p className="text-sm text-[#4E564E] leading-relaxed">
                                    {selectedDish.description}
                                </p>

                                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1C241E]/10 text-xs">
                                    <div>
                                        <span className="block text-[#4E564E]">Portion scale</span>
                                        <span className="font-medium text-[#1C241E]">{selectedDish.portionNote}</span>
                                    </div>
                                    <div>
                                        <span className="block text-[#4E564E]">True footprint</span>
                                        <span className="font-medium font-mono text-[#1C241E]">
                                            {selectedDish.dimensionsCm[0]} × {selectedDish.dimensionsCm[2]} ×{" "}
                                            {selectedDish.dimensionsCm[1]} cm
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Desktop & Large Screen Dish Ledger */}
                            <div
                                role="listbox"
                                aria-label="Select sample 3D menu dish"
                                className="rounded-[24px] bg-[#ECE5D8]/60 border border-[#1C241E]/10 p-2 divide-y divide-[#1C241E]/[0.08]"
                            >
                                {EXTENDED_DEMO_DISHES.map((dish, idx) => {
                                    const active = dish.id === selectedDish.id;
                                    return (
                                        <button
                                            key={dish.id}
                                            ref={(el) => {
                                                dishButtonRefs.current[idx] = el;
                                            }}
                                            type="button"
                                            role="option"
                                            aria-selected={active}
                                            onClick={() => selectDish(dish)}
                                            onKeyDown={(e) => handleDishKeyDown(e, idx)}
                                            className={cn(
                                                "w-full min-h-[52px] px-3.5 py-2 flex items-center justify-between gap-3 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl",
                                                active
                                                    ? "bg-[#F6F2EB] text-[#1C241E] font-medium shadow-sm"
                                                    : "text-[#4E564E] hover:text-[#1C241E] hover:bg-[#F6F2EB]/60"
                                            )}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="relative h-10 w-10 rounded-xl overflow-hidden bg-[#E5DDD0] shrink-0 border border-[#1C241E]/10">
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
                                                    <div className="text-sm truncate">{dish.name}</div>
                                                    <div className="text-xs text-[#4E564E] truncate">{dish.category}</div>
                                                </div>
                                            </div>
                                            <span className="text-xs font-mono text-[#8A612B] shrink-0">
                                                {dish.dimensionsCm[0]}cm
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right column: Studio 3D Stage + Docked View in 3D & View in AR */}
                        <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col gap-3">
                            <div className="atelier-portal-frame relative rounded-[28px] overflow-hidden flex flex-col bg-[#ECE5D8]">
                                <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] min-h-[260px] overflow-hidden bg-[#1D1712]">
                                    <Image
                                        key={selectedDish.backgroundUrl}
                                        src={selectedDish.backgroundUrl}
                                        alt={selectedDish.backgroundAlt}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 66vw"
                                        className="object-cover blur-[2.5px] scale-[1.03] transition-opacity duration-300 pointer-events-none"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_74%_at_50%_48%,rgba(20,16,12,0.10)_0%,rgba(20,16,12,0.44)_100%)]"
                                    />

                                    <div className="relative z-10 w-full h-full">
                                        <ThreeDishStage
                                            dish={selectedDish}
                                            inspectMode={inspectMode}
                                            prefersReducedMotion={prefersReducedMotion}
                                            variant="product"
                                            hintTone="light"
                                            onStatusChange={handleStatusChange}
                                            onModelReady={handleModelReady}
                                        />
                                    </div>
                                </div>

                                {/* Docked Action & Carousel Shelf */}
                                <div className="atelier-crystal-shelf relative z-20 px-4 py-3.5 sm:px-5 sm:py-4 border-t border-[#1C241E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div className="flex items-center justify-between sm:justify-start gap-3">
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => stepDish(-1)}
                                                aria-label="Previous sample dish"
                                                className="h-9 w-9 rounded-full border border-[#1C241E]/15 bg-white/80 text-[#1C241E] inline-flex items-center justify-center hover:bg-white transition-colors"
                                            >
                                                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => stepDish(1)}
                                                aria-label="Next sample dish"
                                                className="h-9 w-9 rounded-full border border-[#1C241E]/15 bg-white/80 text-[#1C241E] inline-flex items-center justify-center hover:bg-white transition-colors"
                                            >
                                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                        </div>

                                        <div className="min-w-0 text-xs text-[#1C241E]">
                                            <span className="font-medium">{selectedDish.shortName}</span>
                                            <span aria-hidden="true" className="mx-1.5 text-[#4E564E]">·</span>
                                            <span className="text-[#4E564E]">{selectedDish.portionNote}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 w-full sm:w-auto shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => setInspectMode((v) => !v)}
                                            aria-pressed={inspectMode}
                                            className={cn(
                                                "min-h-[46px] px-4 sm:px-5 rounded-full border text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap",
                                                inspectMode
                                                    ? "bg-[#1C241E] border-[#1C241E] text-[#F6F2EB]"
                                                    : "bg-white/85 border-[#1C241E]/[0.18] text-[#1C241E] hover:bg-white"
                                            )}
                                        >
                                            <Box
                                                className={cn(
                                                    "h-4 w-4",
                                                    inspectMode ? "text-[#DFC295]" : "text-[#8A612B]"
                                                )}
                                                aria-hidden="true"
                                            />
                                            <span>View in 3D</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleLaunchAr}
                                            disabled={mobile && viewerStatus === "loading"}
                                            className="min-h-[46px] px-4 sm:px-5 rounded-full bg-[#1F3026] hover:bg-[#2A3F32] disabled:opacity-60 text-[#F6F2EB] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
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

                            {/* Compact Mobile & Tablet Quick Dish Switcher directly below stage */}
                            <div
                                role="region"
                                aria-label="Quick dish switcher"
                                className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
                            >
                                {EXTENDED_DEMO_DISHES.map((dish) => {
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
                                                    : "bg-white/80 border-[#1C241E]/[0.12] text-[#1C241E]"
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
                            {/* SSR Dish Specifications Summary for Search & Assistive Clarity */}
                            <div className="rounded-[24px] bg-[#ECE5D8]/60 border border-[#1C241E]/10 p-5 space-y-3">
                                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A612B]">
                                    Included 3D &amp; AR menu dishes
                                </h2>
                                <ul className="divide-y divide-[#1C241E]/10 text-xs sm:text-sm">
                                    {EXTENDED_DEMO_DISHES.map((dish) => (
                                        <li key={dish.id} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                                            <div className="flex items-center justify-between gap-2 font-medium text-[#1C241E]">
                                                <span>{dish.name}</span>
                                                <span className="text-xs text-[#4E564E] tabular-nums">
                                                    {dish.portionNote}
                                                </span>
                                            </div>
                                            <p className="text-xs text-[#4E564E] leading-relaxed">
                                                {dish.description}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Craftsmanship bridge band */}
            <section className="bg-[#ECE5D8] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 relative aspect-[3/2] rounded-[28px] overflow-hidden border border-[#1C241E]/10"
                    >
                        <Image
                            data-parallax-media=""
                            src="/images/env/chef-plating-pass.webp"
                            alt="Chef carefully finishing a plated dish at the kitchen pass prior to table service"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>
                    <div data-reveal="" className="lg:col-span-6 space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">Captured from your real plating</p>
                        <h2 className="font-serif font-medium text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Real texture and vessel proportions, not generic stock food.
                        </h2>
                        <p className="text-base text-[#4E564E] leading-relaxed max-w-[46ch]">
                            Each dish model is captured from the exact crockery, garnish, and portion served in your dining room. Geometry and compressed textures are prepared so the browser experience loads reliably on standard guest phones over dining-room Wi-Fi or mobile data.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                                href="/how-it-works"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Explore our 5-stage workflow</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/contact"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Book a sample menu walkthrough
                            </Link>
                        </div>
                    </div>
                </SectionMotion>
            </section>

            {arModal !== null && (
                <ArQrModal
                    dish={selectedDish}
                    isOpen
                    mode={arModal.mode}
                    usdzUrl={arModal.usdzUrl}
                    targetPath="/product"
                    onClose={() => setArModal(null)}
                />
            )}
        </div>
    );
}
