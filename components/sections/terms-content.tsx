"use client";

import { ShieldCheck, FileText } from "lucide-react";

const lastUpdated = "20 August 2026";

const sections = [
    {
        title: "1. Scope of Service",
        content: [
            "PlateSight (PlateSight Web Studio) provides on-site 3D culinary photogrammetry, high-performance WebGL digital twins, and hosted WebAR menu platforms for restaurants, cafes, and hospitality groups.",
            "By engaging PlateSight for on-site scanning or subscribing to our WebAR platform, you agree to these standard operating terms.",
        ],
    },
    {
        title: "2. Intellectual Property & 3D Model Ownership",
        content: [
            "• Client Branding: The restaurant client retains 100% full ownership of all logos, dish recipes, culinary trademarks, and brand photography provided to PlateSight.",
            "• 3D Digital Twins: Upon payment settlement, all custom 3D models (GLB and USDZ files) reconstructed for the client become the exclusive intellectual property of the restaurant client.",
            "• Engine Proprietary Code: The underlying PlateSight WebGL renderer algorithms, turntable shader code, and platform architecture remain the proprietary property of PlateSight.",
        ],
    },
    {
        title: "3. Platform Subscription & Rate Card",
        content: [
            "• Subscription Plans: Essential Plan at ₹3,500 / month (or discounted annual equivalent) for PlateSight-hosted 3D menus (20 dishes); Immersive Plan at ₹5,000 / month for bespoke restaurant websites on custom domains (20 dishes free, ₹250 flat one-time fee per additional dish via customer-submitted video footage).",
            "• Payment Terms: Fees are payable monthly or annually via UPI, Bank Transfer, or Razorpay online gateway.",
            "• 30-Day Cancellation: You may cancel your platform hosting subscription at any time with 30 days written notice. You will receive an archive download of all your 3D GLB/USDZ models.",
        ],
    },
    {
        title: "4. On-Site Kitchen Scanning Safety & Protocol",
        content: [
            "PlateSight's mobile optical rig operates on self-contained battery packs and non-invasive polarized strobe lighting. Scanning is conducted strictly at designated chef prep tables without interfering with line cooking or food hygiene standards.",
        ],
    },
];

export function TermsContent() {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
            <div className="max-w-4xl mx-auto flex flex-col gap-10">
                
                <div className="flex flex-col gap-3 pb-6 border-b border-studio-hairline">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper w-fit">
                        <FileText className="w-3.5 h-3.5" />
                        <span>LEGAL ARCHIVE // TERMS & CONDITIONS</span>
                    </div>
                    <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-studio-cream">
                        Terms & Conditions
                    </h1>
                    <span className="font-mono text-xs text-studio-oyster">
                        Last Updated: {lastUpdated} • Kothrud, Pune, Maharashtra 411038
                    </span>
                </div>

                <div className="flex flex-col gap-8">
                    {sections.map((section, idx) => (
                        <div key={idx} className="p-6 rounded-lg border border-studio-hairline bg-studio-stone flex flex-col gap-3">
                            <h2 className="font-mono text-sm font-bold text-studio-copper uppercase tracking-loose-spec">
                                {section.title}
                            </h2>
                            <div className="flex flex-col gap-2 font-sans text-xs sm:text-sm text-studio-oyster leading-relaxed">
                                {section.content.map((p, pIdx) => (
                                    <p key={pIdx}>{p}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 rounded-lg border border-studio-copper/30 bg-studio-stone font-mono text-xs text-studio-oyster flex flex-col gap-2">
                    <strong className="text-studio-cream">Questions Regarding Service Terms?</strong>
                    <span>Email: platesight@gmail.com • WhatsApp: +91 8669483266</span>
                    <span>Studio Jurisdiction: Pune, Maharashtra, India</span>
                </div>

            </div>
        </section>
    );
}
