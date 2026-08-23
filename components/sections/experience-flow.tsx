"use client";

import { useRef } from "react";
import Image from "next/image";
import { Smartphone, RotateCw, Eye, CheckCircle2, QrCode, ArrowRight, Layers, Sparkles } from "lucide-react";

interface StepItem {
    step: string;
    action: string;
    title: string;
    subtitle: string;
    description: string;
    stat: string;
    statLabel: string;
    image: string;
    telemetry: string;
}

const EXPERIENCE_STEPS: StepItem[] = [
    {
        step: "01",
        action: "SCAN",
        title: "Touch or Point",
        subtitle: "Zero-App WebAR Table Initiation",
        description:
            "The diner arrives at the table and taps their smartphone against the weighted acrylic table stand or scans the laser-engraved QR code with their default camera app. No App Store or Play Store barrier.",
        stat: "0.18s",
        statLabel: "Average Load Latency",
        image: "/images/platesight_phone.png",
        telemetry: "PROTOCOL: NTAG213 NFC · SPEED: EDGE CDN",
    },
    {
        step: "02",
        action: "EXPLORE",
        title: "360° Tactile Inspection",
        subtitle: "Sub-Millimeter Texture Precision",
        description:
            "Guests smoothly drag to rotate the signature dish, zoom into micro-herbs and artisanal sauce glazes, and review true portion dimensions before ordering.",
        stat: "14,200",
        statLabel: "PBR Triangles Per Dish",
        image: "/images/dishes/pasta.webp",
        telemetry: "OPTICS: 4K MULTI-PASS PBR SHADERS",
    },
    {
        step: "03",
        action: "VISUALIZE",
        title: "True 1:1 Table Projection",
        subtitle: "Spatial Augmented Reality",
        description:
            "With a single tap, the dish manifests directly on the restaurant tablecloth at 100% exact real-world scale, casting realistic contact shadows under ambient room lighting.",
        stat: "1:1",
        statLabel: "Real-World Table Scale",
        image: "/images/platesight_hologram.png",
        telemetry: "ENGINE: APPLE ARKIT 6 / ANDROID SCENE VIEWER",
    },
    {
        step: "04",
        action: "DECIDE",
        title: "Confident Ordering",
        subtitle: "Zero Regret & Higher Check Value",
        description:
            "Eliminating portion uncertainty empowers diners to order higher-margin chef specials, wine pairings, and artisanal desserts with absolute trust.",
        stat: "+34%",
        statLabel: "Signature Item Order Lift",
        image: "/images/portfolio-demo.png",
        telemetry: "CONVERSION: 4.2X ENGAGEMENT MULTIPLIER",
    },
];

export function ExperienceFlow() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === "left" ? -400 : 400;
            scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 bg-[#0C0E13] border-b border-white/8 text-[#F4F1EA] relative overflow-hidden" id="experience">
            <div className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-16">
                
                {/* Section Header with Controls */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
                    <div className="flex flex-col gap-3 max-w-2xl">
                        <span className="font-mono text-xs text-terracotta tracking-telemetry uppercase font-semibold">
                            // THE SEQUENCE OF INTERACTION
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-[#F4F1EA] leading-tight">
                            Scan → Explore → Visualize → <span className="italic text-terracotta font-normal">Decide.</span>
                        </h2>
                        <p className="text-sm sm:text-base text-[#9BA1AE] font-sans leading-relaxed">
                            How a customer experiences your menu from the moment they sit down at the table.
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="p-3 rounded-full border border-white/10 bg-[#12141A] text-[#F4F1EA] hover:bg-terracotta hover:text-white hover:border-terracotta transition-all shadow-sm"
                            aria-label="Scroll left"
                        >
                            <ArrowRight className="w-4 h-4 rotate-180" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-3 rounded-full border border-white/10 bg-[#12141A] text-[#F4F1EA] hover:bg-terracotta hover:text-white hover:border-terracotta transition-all shadow-sm"
                            aria-label="Scroll right"
                        >
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Horizontal Scroll Gallery */}
                <div
                    ref={scrollContainerRef}
                    className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory px-1"
                >
                    {EXPERIENCE_STEPS.map((item) => (
                        <div
                            key={item.step}
                            className="w-[86vw] sm:w-[380px] md:w-[420px] max-w-[440px] flex-shrink-0 snap-start p-5 sm:p-7 rounded-2xl bg-[#12141A] border border-white/8 flex flex-col justify-between shadow-md hover:border-white/20 transition-all group"
                        >
                            <div className="flex flex-col gap-5 sm:gap-6">
                                {/* Header: Gold Step Number & Action */}
                                <div className="flex items-center justify-between border-b border-white/8 pb-3.5 font-mono text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-gold text-sm tracking-wide">
                                            {item.step}
                                        </span>
                                        <span className="text-[#9BA1AE]">•</span>
                                        <span className="text-terracotta font-semibold tracking-wider">
                                            {item.action}
                                        </span>
                                    </div>
                                    <span className="text-[10px] text-[#9BA1AE] truncate max-w-[140px] text-right">{item.telemetry.split("·")[0]}</span>
                                </div>

                                {/* Visual Container */}
                                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0B0E] border border-white/5">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 90vw, 440px"
                                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    
                                    {/* Stat Badge */}
                                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#0A0B0E]/90 backdrop-blur-md border border-white/10 text-xs font-mono">
                                        <span className="text-[#9BA1AE] text-[11px]">{item.statLabel}</span>
                                        <span className="font-bold text-terracotta">{item.stat}</span>
                                    </div>
                                </div>

                                {/* Copy */}
                                <div className="flex flex-col gap-1.5 sm:gap-2">
                                    <h3 className="font-editorial text-xl sm:text-2xl text-[#F4F1EA] font-normal leading-snug">
                                        {item.title}
                                    </h3>
                                    <span className="font-sans text-xs text-terracotta font-medium">
                                        {item.subtitle}
                                    </span>
                                    <p className="text-xs sm:text-sm text-[#9BA1AE] leading-relaxed font-sans mt-1">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            {/* Telemetry Footer */}
                            <div className="mt-5 pt-3.5 border-t border-white/8 font-mono text-[10px] text-[#9BA1AE] flex items-center justify-between">
                                <span className="truncate pr-2">{item.telemetry}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
