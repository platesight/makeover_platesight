"use client";

import Image from "next/image";
import { Compass, Sparkles } from "lucide-react";

export function EditorialQuote() {
    return (
        <section className="py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#0C0E13] border-b border-white/8 relative overflow-hidden">
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-8 relative z-10">
                
                {/* Eyebrow */}
                <div className="flex items-center gap-2 font-mono text-xs text-terracotta tracking-telemetry uppercase font-semibold">
                    <Compass className="w-3.5 h-3.5" />
                    <span>FOUNDER DIRECTIVE // ATELIER DISPATCH</span>
                </div>

                {/* Main Serif Editorial Quote */}
                <blockquote className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.18] tracking-tight max-w-4xl">
                    “Technology in hospitality should feel completely invisible. The best digital experiences don&apos;t ask guests to adapt — they simply make the familiar feel <span className="italic text-terracotta font-normal">extraordinary.</span>”
                </blockquote>

                {/* Attribution & Location */}
                <div className="flex flex-col items-center gap-1.5 pt-4 border-t border-white/10">
                    <span className="font-sans text-sm font-bold text-[#F4F1EA]">
                        Gandhaar Joshi & Aditya Raj
                    </span>
                    <span className="font-mono text-xs text-[#9BA1AE]">
                        Co-Founders, PlateSight Studio · Kothrud, Pune
                    </span>
                </div>

            </div>
        </section>
    );
}
