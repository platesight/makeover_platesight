"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Group } from "three";
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Smartphone } from "lucide-react";
import { EXTENDED_DEMO_DISHES, getDishBySlug, type DishSpec } from "@/lib/dishes";
import { TABLE_SCENES, type TableSceneId } from "@/lib/table-scenes";
import { isIOS, isInAppBrowser, isMobileDevice } from "@/lib/device";
import { launchNativeAr, prepareUsdzForDish } from "@/lib/ar-launch";
import type { ViewerStatus } from "@/components/3d/three-dish-stage";
import { SectionMotion } from "@/lib/gsap-motion";
import { cn } from "@/lib/utils";

const ThreeDishStage = dynamic(
    () => import("@/components/3d/three-dish-stage").then((m) => m.ThreeDishStage),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-[300px] sm:h-[380px] lg:h-[440px] flex items-center justify-center">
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
    const [tableScene, setTableScene] = useState<TableSceneId>("walnut");
    const [viewerStatus, setViewerStatus] = useState<ViewerStatus>("loading");
    const [inspectMode, setInspectMode] = useState(false);
    const [qrModalMode, setQrModalMode] = useState<"desktop-qr" | "in-app-browser" | null>(null);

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
    const arPromptBanner = useSyncExternalStore(
        subscribeNoop,
        () => new URLSearchParams(window.location.search).get("ar") === "1",
        () => false
    );

    const selectedDish = manualDish ?? (urlDishParam ? getDishBySlug(urlDishParam) : EXTENDED_DEMO_DISHES[0]);

    const dishButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const metricGroupRef = useRef<Group | null>(null);
    const activeModelUrlRef = useRef<string>(EXTENDED_DEMO_DISHES[0].modelUrl);
    const usdzWarmTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (usdzWarmTimerRef.current) {
                window.clearTimeout(usdzWarmTimerRef.current);
            }
        };
    }, []);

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

    const activeIndex = EXTENDED_DEMO_DISHES.findIndex((d) => d.id === selectedDish.id);

    const selectDish = useCallback((dish: DishSpec) => {
        setManualDish(dish);
        setViewerStatus("loading");
        setInspectMode(false);
        metricGroupRef.current = null;
        activeModelUrlRef.current = dish.modelUrl;

        const url = new URL(window.location.href);
        url.searchParams.set("dish", dish.slug);
        url.searchParams.delete("ar");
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
        launchNativeAr({
            dish: selectedDish,
            activeModelUrl: activeModelUrlRef.current,
            metricSceneGroup: metricGroupRef.current,
            targetPath: "/product",
            onOpenQrModal: (mode) => setQrModalMode(mode),
        });
    };

    return (
        <div className="bg-[#F6F2EB] text-[#1C241E]">
            {/* Top Studio Stage */}
            <section className="pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-10 sm:mb-12">
                        <p className="text-sm font-medium text-[#8A612B] mb-2">Interactive 3D &amp; AR studio</p>
                        <h1 className="font-serif font-medium text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.03] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Rotate every plated dish. Place it on the table.
                        </h1>
                        <p className="mt-4 text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            Five real restaurant dishes running directly in Three.js WebGL with calibrated metric dimensions for Apple AR Quick Look on iOS and Google Scene Viewer on Android.
                        </p>
                    </div>

                    {arPromptBanner && (
                        <div className="mb-8 rounded-2xl bg-[#ECE5D8] border border-[#1C241E]/15 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm text-[#1C241E]">
                                Ready for table AR: tap <strong className="font-semibold">View in AR</strong> below to place{" "}
                                <span className="font-medium">{selectedDish.name}</span> on a flat surface.
                            </p>
                            <button
                                type="button"
                                onClick={handleLaunchAr}
                                className="min-h-[40px] px-4 rounded-full bg-[#1F3026] text-[#F6F2EB] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#2A3F32] transition-colors"
                            >
                                <Smartphone className="h-3.5 w-3.5 text-[#DFC295]" aria-hidden="true" />
                                <span>Launch AR now</span>
                            </button>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        {/* Left column: Dish metadata + compact selector */}
                        <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                            <div className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/12 p-6 space-y-5">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-medium text-[#8A612B] mb-1">
                                            {selectedDish.category}
                                        </p>
                                        <h2 className="font-serif font-medium text-2xl sm:text-[1.8rem] leading-tight text-[#1C241E]">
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

                                <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#1C241E]/10 text-xs">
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

                                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                    <button
                                        type="button"
                                        onClick={handleLaunchAr}
                                        className="min-h-[46px] flex-1 px-5 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#2A3F32] transition-colors"
                                    >
                                        <Smartphone className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                        <span>
                                            {inAppBrowser
                                                ? "Open AR link"
                                                : mobile
                                                ? "View on table (AR)"
                                                : "View in AR"}
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setInspectMode((v) => !v)}
                                        aria-pressed={inspectMode}
                                        className={cn(
                                            "min-h-[46px] px-4 rounded-full text-sm font-medium inline-flex items-center gap-1.5 border transition-colors",
                                            inspectMode
                                                ? "bg-[#1C241E] text-[#F6F2EB] border-[#1C241E]"
                                                : "bg-[#F6F2EB] text-[#1C241E] border-[#1C241E]/18 hover:border-[#1C241E]/40"
                                        )}
                                    >
                                        <Box className="h-4 w-4" aria-hidden="true" />
                                        <span>{inspectMode ? "Unlock drag" : "3D Zoom"}</span>
                                    </button>
                                </div>
                            </div>

                            {/* Selectable dish ledger */}
                            <div
                                role="listbox"
                                aria-label="Select sample 3D menu dish"
                                className="rounded-[24px] bg-[#ECE5D8]/60 border border-[#1C241E]/10 p-2 divide-y divide-[#1C241E]/8"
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
                                                "w-full min-h-[54px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl",
                                                active
                                                    ? "bg-[#F6F2EB] text-[#1C241E] font-medium shadow-xs"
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

                        {/* Right column: Empty-table restaurant photography + aligned Three.js stage */}
                        <div className="lg:col-span-8 order-1 lg:order-2">
                            <div className="atelier-portal-frame relative rounded-[28px] overflow-hidden flex flex-col bg-[#ECE5D8]">
                                <div className="relative w-full min-h-[300px] sm:min-h-[390px] lg:aspect-[16/10] overflow-hidden bg-[#221912]">
                                    <Image
                                        src={TABLE_SCENES[tableScene].imageSrc}
                                        alt={TABLE_SCENES[tableScene].imageAlt}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 66vw"
                                        className="object-cover pointer-events-none"
                                        style={{
                                            objectPosition: `${TABLE_SCENES[tableScene].objectPositionX * 100}% ${TABLE_SCENES[tableScene].objectPositionY * 100}%`,
                                        }}
                                    />

                                    {/* Top overlay bar: alternative dining-room scene selector & carousel prev/next */}
                                    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3.5 sm:p-4">
                                        <div
                                            role="group"
                                            aria-label="Select restaurant table setting"
                                            className="pointer-events-auto inline-flex items-center rounded-full p-1 atelier-crystal-shelf gap-1"
                                        >
                                            {(Object.keys(TABLE_SCENES) as TableSceneId[]).map((id) => {
                                                const active = tableScene === id;
                                                return (
                                                    <button
                                                        key={id}
                                                        type="button"
                                                        aria-pressed={active}
                                                        onClick={() => setTableScene(id)}
                                                        className={cn(
                                                            "min-h-[34px] px-3 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
                                                            active
                                                                ? "bg-[#1F3026] text-[#F6F2EB]"
                                                                : "text-[#1C241E] hover:bg-white/70"
                                                        )}
                                                    >
                                                        {TABLE_SCENES[id].shortLabel}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div className="pointer-events-auto flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => stepDish(-1)}
                                                aria-label="Previous sample dish"
                                                className="h-10 w-10 rounded-full atelier-crystal-shelf text-[#1C241E] inline-flex items-center justify-center hover:bg-white transition-colors"
                                            >
                                                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => stepDish(1)}
                                                aria-label="Next sample dish"
                                                className="h-10 w-10 rounded-full atelier-crystal-shelf text-[#1C241E] inline-flex items-center justify-center hover:bg-white transition-colors"
                                            >
                                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Live Three.js dish aligned pixel-exact to the placemat */}
                                    <div className="absolute inset-0 z-10">
                                        <ThreeDishStage
                                            dish={selectedDish}
                                            inspectMode={inspectMode}
                                            prefersReducedMotion={prefersReducedMotion}
                                            variant="product"
                                            tableScene={tableScene}
                                            hintTone="light"
                                            onStatusChange={handleStatusChange}
                                            onModelReady={handleModelReady}
                                        />
                                    </div>
                                </div>

                                {/* Docked bottom bar cleanly below the table surface */}
                                <div className="atelier-crystal-shelf relative z-20 px-4 py-3 sm:px-5 border-t border-[#1C241E]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1C241E]">
                                    <span className="font-medium text-[#4E564E]">
                                        {viewerStatus === "ready"
                                            ? "Drag to orbit · 1:1 metric AR"
                                            : viewerStatus === "loading"
                                            ? "Preparing 3D view…"
                                            : "3D viewer error"}
                                    </span>
                                    <div className="inline-flex items-center gap-2">
                                        <span className="font-medium">{selectedDish.shortName}</span>
                                        <span aria-hidden="true" className="text-[#4E564E]">·</span>
                                        <span className="text-[#4E564E]">{selectedDish.portionNote}</span>
                                    </div>
                                </div>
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

            {qrModalMode !== null && (
                <ArQrModal
                    dish={selectedDish}
                    isOpen
                    mode={qrModalMode}
                    targetPath="/product"
                    onClose={() => setQrModalMode(null)}
                />
            )}
        </div>
    );
}
