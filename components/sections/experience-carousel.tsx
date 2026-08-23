"use client";

import { Camera, Cpu, Smartphone, Search, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const PIPELINE_STAGES = [
    {
        step: "01",
        name: "On-Site Strobe Capture",
        timing: "45 mins during kitchen prep",
        badge: "OPTICAL RIG",
        headline: "180 cross-polarized RAW exposures per plate.",
        description:
            "Our team sets up a portable turntable rig inside your kitchen prep station. We capture your fresh signature dishes under calibrated 5600K studio strobes to eliminate harsh reflections and preserve natural ingredient gloss.",
        specs: ["Cross-polarized lighting", "Zero kitchen workflow disruption", "Macro texture resolution"],
    },
    {
        step: "02",
        name: "PBR Geometry Decimation",
        timing: "Sub-24 hour turnaround",
        badge: "WEBGL PIPELINE",
        headline: "Sub-1.5 MB payloads with zero texture degradation.",
        description:
            "Raw photogrammetry scans of 1M+ polygons are decimated down to 12,000–18,000 tris with baked 4K Normal, Roughness, and Albedo maps. Dishes load in under 200 milliseconds over standard 4G mobile connections.",
        specs: ["WebGL 2.0 & Three.js ready", "< 1.5MB file size", "Real-time shadow projection"],
    },
    {
        step: "03",
        name: "Physical Table Deployment",
        timing: "Next-day table installation",
        badge: "TABLEWARE HARDWARE",
        headline: "Weighted acrylic & brushed brass NFC table stands.",
        description:
            "We furnish your dining room with custom-etched QR & NFC table stands. Diners simply tap their phone or scan with their default camera app to project life-sized 1:1 scale dishes right onto the tablecloth.",
        specs: ["Zero app download needed", "Instant iOS ARKit & Android ARCore", "Waterproof & wipeable hardware"],
    },
    {
        step: "04",
        name: "Google 3D Local Search",
        timing: "Continuous indexing",
        badge: "SEARCH DISCOVERY",
        headline: "Google Maps & Google Search 3D dish listings.",
        description:
            "We inject Schema.org `3DModel` metadata directly into your Google Knowledge Graph. Guests searching for your signature dishes on Google Search and Maps can preview your food in 3D before even leaving home.",
        specs: ["Google 3D Model schema", "Local 3-Pack search dominance", "Direct table reservation links"],
    },
];

export function ExperienceCarousel() {
    return (
        <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
            <div className="max-w-7xl mx-auto flex flex-col gap-12">
                
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-studio-hairline">
                    <div className="flex flex-col gap-2 max-w-2xl">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // THE KITCHEN-TO-TABLE PIPELINE
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-studio-cream">
                            From the chef’s pass to the diner’s phone in <span className="italic text-studio-copper">four disciplined steps.</span>
                        </h2>
                    </div>
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-studio-copper hover:text-studio-copper-light transition-colors pb-1"
                    >
                        <span>EXPLORE FULL TECHNICAL PIPELINE</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>

                {/* 4-Stage Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PIPELINE_STAGES.map((stage) => (
                        <div
                            key={stage.step}
                            className="p-6 rounded-lg border border-studio-hairline bg-studio-stone flex flex-col justify-between hover:border-studio-copper/40 transition-colors group"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between font-mono text-xs border-b border-studio-hairline pb-3">
                                    <span className="text-studio-copper font-bold text-sm">
                                        STAGE {stage.step}
                                    </span>
                                    <span className="text-[10px] px-2 py-0.5 rounded bg-studio-canvas border border-studio-hairline text-studio-oyster">
                                        {stage.badge}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <h3 className="font-mono text-base font-bold text-studio-cream group-hover:text-studio-copper transition-colors">
                                        {stage.name}
                                    </h3>
                                    <span className="font-mono text-[11px] text-studio-oyster">
                                        {stage.timing}
                                    </span>
                                </div>

                                <p className="text-xs text-studio-oyster leading-relaxed font-sans">
                                    {stage.description}
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-studio-hairline flex flex-col gap-1.5 font-mono text-[11px] text-studio-cream">
                                {stage.specs.map((spec, i) => (
                                    <div key={i} className="flex items-center gap-1.5 text-studio-oyster">
                                        <CheckCircle2 className="w-3 h-3 text-studio-copper flex-shrink-0" />
                                        <span>{spec}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
