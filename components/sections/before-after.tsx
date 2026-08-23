"use client";

import { X, Check, Sparkles, ArrowRight, Eye, Utensils } from "lucide-react";
import Image from "next/image";

export function BeforeAfter() {
    return (
        <section className="relative py-24 sm:py-32 px-4 sm:px-8 md:px-12 bg-[#0A0B0E] text-[#F4F1EA] overflow-hidden paper-grain-dark border-b border-white/8">
            <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-20 relative z-10">
                
                {/* Section Header */}
                <div className="flex flex-col gap-4 max-w-3xl">
                    <span className="font-mono text-xs text-terracotta tracking-telemetry uppercase font-semibold">
                        // THE DINING ROOM DILEMMA
                    </span>
                    <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-tight">
                        When food is treated as literature, <span className="italic text-terracotta font-normal">the table hesitates.</span>
                    </h2>
                    <p className="text-base sm:text-lg text-[#9BA1AE] font-sans leading-relaxed">
                        An executive chef spends hours balancing texture, colour, and plating architecture. Yet diners are asked to imagine that craft through three lines of generic text on a plastic-laminated card.
                    </p>
                </div>

                {/* Editorial Two-Column Comparison */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative items-stretch">
                    
                    {/* Column 1: The Traditional Paradigm */}
                    <div className="p-8 sm:p-10 rounded-2xl bg-[#12141A] border border-white/8 flex flex-col justify-between relative group hover:border-white/15 transition-all">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center justify-between border-b border-white/8 pb-4">
                                <span className="font-mono text-xs text-[#9BA1AE] tracking-widest uppercase">
                                    01 // THE TRADITIONAL CARD
                                </span>
                                <span className="text-xs font-mono text-red-400 font-medium">Text & Guesswork</span>
                            </div>

                            <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] font-normal leading-snug">
                                Static lines leave your highest-margin creations to chance.
                            </h3>

                            <div className="space-y-5 text-sm font-sans text-[#9BA1AE] leading-relaxed">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mt-0.5 shrink-0">
                                        <X className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <strong className="text-[#F4F1EA] font-medium">Safe choices over signature plates:</strong>
                                        <p className="mt-0.5 text-xs text-[#9BA1AE]">Guests hesitate to risk ₹900+ on unfamiliar culinary descriptions, defaulting to predictable comfort items.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mt-0.5 shrink-0">
                                        <X className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <strong className="text-[#F4F1EA] font-medium">Portion and plating mismatches:</strong>
                                        <p className="mt-0.5 text-xs text-[#9BA1AE]">Diners build uncertain mental pictures, leading to mismatched expectations and wasted kitchen effort.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mt-0.5 shrink-0">
                                        <X className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <strong className="text-[#F4F1EA] font-medium">Reprint cycles & static friction:</strong>
                                        <p className="mt-0.5 text-xs text-[#9BA1AE]">Every seasonal harvest or price pivot demands physical reprinting, waste, and visual clutter.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-5 border-t border-white/8 font-mono text-xs text-[#9BA1AE]">
                            Outcome: Flat average check sizes · Hidden chef artistry
                        </div>
                    </div>

                    {/* Column 2: The PlateSight Experience */}
                    <div className="p-8 sm:p-10 rounded-2xl bg-[#141720] border-2 border-terracotta/40 flex flex-col justify-between relative shadow-lg hover:border-terracotta/60 transition-all">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-mono text-xs text-terracotta font-semibold tracking-widest uppercase">
                                        02 // PLATESIGHT SPATIAL TWIN
                                    </span>
                                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-gold/15 border border-gold/30 text-gold font-bold tracking-widest uppercase">
                                        SPATIAL REALITY
                                    </span>
                                </div>
                                <span className="text-xs font-mono text-emerald-400 font-bold shrink-0">
                                    +34% Avg Lift
                                </span>
                            </div>

                            <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] font-normal leading-snug">
                                Tactile 3D plates remove uncertainty and awaken genuine appetite.
                            </h3>

                            <div className="space-y-5 text-sm font-sans text-[#9BA1AE] leading-relaxed">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-5 h-5 rounded-full bg-terracotta/15 flex items-center justify-center text-terracotta mt-0.5 shrink-0">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <strong className="text-[#F4F1EA] font-medium">Confidence to order premium items:</strong>
                                        <p className="mt-0.5 text-xs text-[#9BA1AE]">Guests see the exact glaze, artisanal cut, and garnish volume in life-sized scale directly on their table.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-5 h-5 rounded-full bg-terracotta/15 flex items-center justify-center text-terracotta mt-0.5 shrink-0">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <strong className="text-[#F4F1EA] font-medium">Zero app download friction:</strong>
                                        <p className="mt-0.5 text-xs text-[#9BA1AE]">Opens instantly in Safari and Chrome via table NFC tap or QR scan. Fast, effortless, and elegant.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-5 h-5 rounded-full bg-terracotta/15 flex items-center justify-center text-terracotta mt-0.5 shrink-0">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <strong className="text-[#F4F1EA] font-medium">Instant cloud menu synchronization:</strong>
                                        <p className="mt-0.5 text-xs text-[#9BA1AE]">Update seasonal specials, featured pairings, and prices in real time with our cloud menu dashboard.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-5 border-t border-white/8 font-mono text-xs text-terracotta font-semibold">
                            Outcome: Higher check averages · Memorable dining moments
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
