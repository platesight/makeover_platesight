"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/ui/logo";

const INTRO_SEEN_KEY = "platesight_intro_seen";
const subscribeNoop = () => () => {};

function getShouldShowIntro(): boolean {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
        return sessionStorage.getItem(INTRO_SEEN_KEY) !== "1";
    } catch {
        return true;
    }
}

interface IntroOverlayProps {
    isAssetReady: boolean;
    onComplete?: () => void;
}

export function IntroOverlay({ isAssetReady, onComplete }: IntroOverlayProps) {
    const clientWantsIntro = useSyncExternalStore(
        subscribeNoop,
        getShouldShowIntro,
        () => false
    );
    const [dismissed, setDismissed] = useState(false);
    const active = clientWantsIntro && !dismissed;
    const [closing, setClosing] = useState(false);
    const overlayRef = useRef<HTMLDivElement>(null);
    const sweepRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const mountTimeRef = useRef<number>(0);

    const finishIntro = useCallback(() => {
        if (closing) return;
        setClosing(true);

        try {
            sessionStorage.setItem(INTRO_SEEN_KEY, "1");
        } catch {
            // Ignore restricted storage
        }

        const el = overlayRef.current;
        if (!el) {
            setDismissed(true);
            onComplete?.();
            return;
        }

        gsap.to(el, {
            opacity: 0,
            duration: 0.38,
            ease: "power2.out",
            onComplete: () => {
                setDismissed(true);
                onComplete?.();
            },
        });
    }, [closing, onComplete]);

    useEffect(() => {
        if (!clientWantsIntro) {
            try {
                sessionStorage.setItem(INTRO_SEEN_KEY, "1");
            } catch {
                // Ignore
            }
            onComplete?.();
            return;
        }
        mountTimeRef.current = performance.now();
    }, [clientWantsIntro, onComplete]);

    useEffect(() => {
        if (!active) return;

        const ctx = gsap.context(() => {
            if (cardRef.current) {
                gsap.fromTo(
                    cardRef.current,
                    { opacity: 0, y: 12 },
                    { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
                );
            }
            if (sweepRef.current) {
                gsap.fromTo(
                    sweepRef.current,
                    { xPercent: -110 },
                    { xPercent: 120, duration: 0.95, ease: "power2.inOut" }
                );
            }
        }, overlayRef);

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") finishIntro();
        };
        window.addEventListener("keydown", onKey);

        const deadlineTimer = window.setTimeout(() => {
            finishIntro();
        }, 1400);

        return () => {
            window.clearTimeout(deadlineTimer);
            window.removeEventListener("keydown", onKey);
            ctx.revert();
        };
    }, [active, finishIntro]);

    useEffect(() => {
        if (!active || closing || !isAssetReady) return;
        const elapsed = performance.now() - mountTimeRef.current;
        const waitMore = Math.max(0, 680 - elapsed);
        const t = window.setTimeout(() => {
            finishIntro();
        }, waitMore);
        return () => window.clearTimeout(t);
    }, [active, closing, isAssetReady, finishIntro]);

    if (!active) return null;

    return (
        <div
            ref={overlayRef}
            role="status"
            aria-label="PlateSight entrance"
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#F6F2EB]/96 backdrop-blur-lg px-6 select-none"
        >
            <div
                ref={cardRef}
                className="relative overflow-hidden rounded-[28px] border border-[#1C241E]/12 bg-white/80 px-8 py-7 sm:px-12 sm:py-9 shadow-[0_24px_60px_-15px_rgba(24,32,27,0.16)] flex flex-col items-center text-center gap-3 max-w-md w-full"
            >
                <div
                    ref={sweepRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#DFC295]/30 to-transparent"
                />

                <div className="inline-flex items-center gap-2.5">
                    <BrandMark tone="dark" className="h-8 w-[42px] shrink-0" />
                    <span className="text-xl font-semibold tracking-[-0.02em] text-[#1C241E]">
                        PlateSight
                    </span>
                </div>
                <p className="text-xs text-[#4E564E]">
                    {isAssetReady ? "Menu table ready" : "Preparing 3D menu…"}
                </p>
            </div>

            <button
                type="button"
                onClick={finishIntro}
                className="mt-6 min-h-[44px] px-5 rounded-full border border-[#1C241E]/15 bg-white/80 hover:bg-white text-xs font-medium text-[#1C241E] inline-flex items-center gap-1.5 transition-colors"
            >
                <span>Skip intro</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
            </button>
        </div>
    );
}
