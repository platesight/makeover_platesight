"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

let registered = false;

export function ensureGsapRegistered(): void {
    if (typeof window !== "undefined" && !registered) {
        gsap.registerPlugin(ScrollTrigger);
        registered = true;
    }
}

interface SectionMotionProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * Unified GSAP + ScrollTrigger section choreography:
 * - `[data-reveal]`: calm vertical settle on non-reduced-motion viewports
 * - `[data-reveal-media]`: optical photograph aperture settle (scale 1.04 -> 1.0)
 * - `[data-parallax-media]`: desktop-only subtle scrubbed scroll parallax
 * Never hides elements prior to scroll trigger (`immediateRender: false`).
 */
export function SectionMotion({ children, className }: SectionMotionProps) {
    const scopeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        ensureGsapRegistered();
        const root = scopeRef.current;
        if (!root) return;

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const items = Array.from(
                root.querySelectorAll<HTMLElement>("[data-reveal]")
            );
            items.forEach((el, idx) => {
                gsap.from(el, {
                    y: 16,
                    opacity: 0,
                    duration: 0.55,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: "power3.out",
                    immediateRender: false,
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 94%",
                        once: true,
                        fastScrollEnd: true,
                    },
                });
            });

            const mediaFrames = Array.from(
                root.querySelectorAll<HTMLElement>("[data-reveal-media]")
            );
            mediaFrames.forEach((frame) => {
                gsap.from(frame, {
                    scale: 1.04,
                    opacity: 0,
                    duration: 0.72,
                    ease: "power2.out",
                    immediateRender: false,
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                        trigger: frame,
                        start: "top 92%",
                        once: true,
                        fastScrollEnd: true,
                    },
                });
            });
        });

        // Subtle photography parallax strictly on wide fine-pointer viewports
        mm.add(
            "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
            () => {
                const parallaxEls = Array.from(
                    root.querySelectorAll<HTMLElement>("[data-parallax-media]")
                );
                parallaxEls.forEach((el) => {
                    gsap.fromTo(
                        el,
                        { yPercent: -3 },
                        {
                            yPercent: 3,
                            ease: "none",
                            scrollTrigger: {
                                trigger: el,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 0.6,
                            },
                        }
                    );
                });
            }
        );

        const refreshTimer = window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 280);

        return () => {
            window.clearTimeout(refreshTimer);
            mm.revert();
        };
    }, []);

    return (
        <div ref={scopeRef} className={cn(className)}>
            {children}
        </div>
    );
}
