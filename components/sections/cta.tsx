"use client";

import Link from "next/link";
import { ArrowUpRight, Phone, Camera, CheckCircle2, MessageSquare, Compass } from "lucide-react";

export function Cta() {
    return (
        <section className="py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#0A0B0E] text-[#F4F1EA] paper-grain-dark relative">
            <div className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-[#12141A] p-8 sm:p-14 md:p-16 flex flex-col items-center text-center gap-8 shadow-2xl relative overflow-hidden">
                
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181B22] border border-white/8 font-mono text-xs text-terracotta font-medium tracking-wide">
                    <Compass className="w-3.5 h-3.5" />
                    <span>ON-SITE CAPTURE RIG AVAILABLE ACROSS PUNE & MUMBAI</span>
                </div>

                {/* Headline */}
                <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#F4F1EA] max-w-3xl leading-[1.12]">
                    Ready to bring the photogrammetry rig <span className="italic text-terracotta font-normal">to your kitchen?</span>
                </h2>

                {/* Description */}
                <p className="text-sm sm:text-base md:text-lg text-[#9BA1AE] font-sans max-w-2xl leading-relaxed">
                    We can digitize 15 to 20 signature dishes in a single 45-minute afternoon prep window. Your guests can experience dishes in WebAR on their tables before this weekend’s dinner rush.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <a
                        href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20book%20an%20on-site%20kitchen%20scan%20for%20my%20restaurant."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-terracotta text-white font-sans text-sm font-semibold tracking-wide hover:bg-terracotta-dark transition-all shadow-md active:scale-[0.98]"
                    >
                        <span>Book Scan via WhatsApp (+91 8669483266)</span>
                        <ArrowUpRight className="w-4 h-4 opacity-90" />
                    </a>
                    <Link
                        href="/pricing"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/15 text-[#F4F1EA] font-sans text-sm font-medium hover:border-terracotta hover:text-terracotta transition-all"
                    >
                        <span>View Rate Card & Specs</span>
                        <ArrowUpRight className="w-4 h-4 opacity-60" />
                    </Link>
                </div>

                {/* Micro Assurance Checklist */}
                <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-mono text-xs text-[#9BA1AE] border-t border-white/8 w-full">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0" />
                        <span>Zero App Download</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0" />
                        <span>Sub-1.5MB WebGL</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0" />
                        <span>Sub-24h Delivery</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
