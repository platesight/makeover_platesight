"use client";

import { CheckCircle2, Clock, Camera, Cpu, Smartphone, Sparkles, ArrowRight } from "lucide-react";

interface Step {
    step: string;
    title: string;
    stageName: string;
    timing: string;
    headline: string;
    description: string;
    details: string[];
}

const IMPLEMENTATION_STEPS: Step[] = [
    {
        step: "01",
        stageName: "ONBOARD",
        title: "Curation & Planning",
        timing: "Day 1 // 30 Mins",
        headline: "We identify your highest-margin signature plates.",
        description:
            "Together with your chef and GM, we select 15 to 30 signature dishes, desserts, and cocktails that benefit most from visual spatial presentation.",
        details: ["Menu margin analysis", "Plating & garnish alignment", "Schedule afternoon scan window"],
    },
    {
        step: "02",
        stageName: "DIGITIZE",
        title: "45-Minute Kitchen Photogrammetry",
        timing: "Day 2 // Prep Window",
        headline: "Zero disruption to your dinner rush workflow.",
        description:
            "Our team sets up a portable turntable rig inside your kitchen prep station. We capture 180 RAW cross-polarized exposures per dish under 5600K studio strobe lighting.",
        details: ["Cross-polarized optical strobes", "True surface reflectivity", "Non-intrusive 3 mins per plate"],
    },
    {
        step: "03",
        stageName: "CALIBRATE",
        title: "3D Asset Engineering",
        timing: "Day 3 // Sub-24h",
        headline: "Sub-1.5 MB payloads with instant 4G load times.",
        description:
            "Raw photogrammetry scans of 1M+ polygons are decimated down to lightweight 14,000 tris with baked 4K Normal, Roughness, and Albedo maps for fluid mobile WebGL rendering.",
        details: ["WebGL 2.0 & Three.js ready", "Apple QuickLook / Android Scene Viewer", "< 200ms edge CDN speed"],
    },
    {
        step: "04",
        stageName: "DEPLOY",
        title: "Table Hardware Deployment",
        timing: "Day 4 // Table Setup",
        headline: "Laser-engraved acrylic stands & NFC placement.",
        description:
            "We furnish your dining tables with custom weighted acrylic or brushed brass NFC stands, pre-configured for instant mobile scanning.",
        details: ["Weighted matte acrylic hardware", "NTAG213 NFC chips embedded", "Frictionless QR & NFC activation"],
    },
    {
        step: "05",
        stageName: "INTERACT",
        title: "Diners Tap, Explore & Order",
        timing: "Continuous // Live Tables",
        headline: "Watch guest confidence and average check sizes grow.",
        description:
            "Guests tap their phones to inspect 1:1 scale dishes right on the tablecloth. You gain live spatial telemetry on dish views, AR engagements, and conversion lift.",
        details: ["100% zero app download", "+34% signature item lift", "Monthly telemetry reports"],
    },
];

export function HowItWorks() {
    return (
        <section className="py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#0C0E13] border-b border-white/8 text-[#F4F1EA] relative overflow-hidden" id="how-it-works">
            <div className="max-w-7xl mx-auto flex flex-col gap-14 sm:gap-20">
                
                {/* Section Header */}
                <div className="flex flex-col gap-3 max-w-3xl">
                    <span className="font-mono text-xs text-terracotta tracking-telemetry uppercase font-semibold">
                        // THE RESTAURANT ONBOARDING PROTOCOL
                    </span>
                    <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-[#F4F1EA] leading-tight">
                        From kitchen prep to dining tables in <span className="italic text-terracotta font-normal">five seamless steps.</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#9BA1AE] font-sans leading-relaxed">
                        We engineered our capture pipeline so your kitchen team never has to change a single prep habit or download complex software.
                    </p>
                </div>

                {/* 5-Step Vertical Sequence */}
                <div className="flex flex-col divide-y divide-white/8 border-y border-white/8">
                    {IMPLEMENTATION_STEPS.map((step) => (
                        <div
                            key={step.step}
                            className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group hover:bg-white/[0.02] transition-colors rounded-xl px-4 sm:px-6"
                        >
                            {/* Step Number & Badge (3 Cols) */}
                            <div className="lg:col-span-3 flex flex-col gap-2 font-mono">
                                <div className="flex items-center gap-3">
                                    <span className="font-editorial text-4xl sm:text-5xl text-gold font-normal">
                                        {step.step}
                                    </span>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-terracotta font-bold tracking-widest uppercase">
                                            {step.stageName}
                                        </span>
                                        <span className="text-[11px] text-[#9BA1AE]">
                                            {step.timing}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Title & Description (6 Cols) */}
                            <div className="lg:col-span-6 flex flex-col gap-3">
                                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] font-normal leading-snug">
                                    {step.title}
                                </h3>
                                <p className="font-sans text-xs sm:text-sm text-terracotta font-semibold">
                                    {step.headline}
                                </p>
                                <p className="font-sans text-sm text-[#9BA1AE] leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Bullet Checklist (3 Cols) */}
                            <div className="lg:col-span-3 flex flex-col gap-2 font-sans text-xs text-[#9BA1AE] border-t lg:border-t-0 pt-4 lg:pt-0 border-white/6">
                                {step.details.map((item, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-terracotta shrink-0" />
                                        <span>{item}</span>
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
