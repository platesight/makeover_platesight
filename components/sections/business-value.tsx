"use client";

import { Sparkles, ArrowRight } from "lucide-react";

const VALUE_PILLARS = [
    {
        num: "01",
        title: "Help customers choose with total confidence.",
        description:
            "When guests can inspect true portion dimensions and ingredient textures, anxiety disappears. Diners stop asking the floor captain 'how big is this dish?' and order with genuine enthusiasm.",
    },
    {
        num: "02",
        title: "Showcase your kitchen’s signature craftsmanship.",
        description:
            "High-concept plating, artisanal garnishes, and hand-pulled textures deserve more than a text line. PlateSight gives your chef's finest work the visual prominence of an editorial art piece.",
    },
    {
        num: "03",
        title: "Dissolve language and cultural dining boundaries.",
        description:
            "For domestic tourists, international guests, and first-time visitors, food is universally understood through sight. 3D spatial food eliminates translation gaps and dietary hesitation.",
    },
    {
        num: "04",
        title: "Turn tables into organic brand storytellers.",
        description:
            "When an augmented reality dish appears on the table, phones come out naturally. Diners record, share, and tag your dining room organically without forced social prompts.",
    },
];

export function BusinessValue() {
    return (
        <section className="py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#0A0B0E] text-[#F4F1EA] paper-grain-dark border-b border-white/8" id="value">
            <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
                
                {/* Standout Editorial Pull-Quote Block */}
                <div className="max-w-4xl mx-auto text-center flex flex-col gap-6 py-8 border-y border-white/10">
                    <span className="font-mono text-xs text-terracotta tracking-telemetry uppercase font-semibold">
                        // THE PHILOSOPHY OF SPATIAL HOSPITALITY
                    </span>
                    <blockquote className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-normal text-[#F4F1EA] leading-[1.2]">
                        “When a diner truly sees the craft behind a plate, dining stops being a transaction and becomes <span className="italic text-terracotta">a memorable cultural memory.</span>”
                    </blockquote>
                    <span className="font-mono text-xs text-[#9BA1AE]">
                        PlateSight Studio Principle // Kothrud, Pune
                    </span>
                </div>

                {/* 4 Editorial Storytelling Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
                    {VALUE_PILLARS.map((pillar) => (
                        <div
                            key={pillar.num}
                            className="flex flex-col gap-4 p-8 rounded-2xl bg-[#12141A] border border-white/8 hover:border-terracotta/40 transition-colors shadow-md"
                        >
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs font-bold text-gold tracking-widest">
                                    // {pillar.num}
                                </span>
                                <span className="h-px flex-1 bg-white/8" />
                            </div>

                            <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#F4F1EA] leading-snug">
                                {pillar.title}
                            </h3>

                            <p className="text-sm sm:text-base text-[#9BA1AE] font-sans leading-relaxed">
                                {pillar.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
