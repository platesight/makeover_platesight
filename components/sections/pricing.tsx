"use client";

import { useState } from "react";
import { Check, ArrowUpRight, Sparkles, HelpCircle, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

interface PricingTier {
    id: string;
    name: string;
    tag: string;
    tagStyle?: string;
    description: string;
    monthlyPrice: string;
    annualPrice: string;
    period: string;
    features: string[];
    isPopular?: boolean;
    ctaText: string;
    ctaAction: string;
}

const TIERS: PricingTier[] = [
    {
        id: "essential",
        name: "Essential",
        tag: "SINGLE VENUES",
        description: "Perfect for restaurants wanting a high-converting 3D digital menu hosted directly on the PlateSight platform.",
        monthlyPrice: "₹3,500",
        annualPrice: "₹2,800",
        period: "/ month",
        features: [
            "20 Signature 3D Dish Models Included",
            "Hosted on PlateSight (platesight.in/menu/your-restaurant)",
            "No Custom Domain / No Custom Website",
            "10 Laser-Engraved Acrylic & NFC Table Stands",
            "Zero-App WebAR Engine (iOS QuickLook & Android)",
            "Website & Menu Maintenance Every 6 Months",
            "Sub-1.5MB WebGL Assets & High-Speed Edge CDN",
            "Self-Serve Video Submission Pipeline (No On-Site Re-Scans)",
            "Standard WhatsApp & Email Support",
        ],
        ctaText: "Select Essential",
        ctaAction: "Essential Plan (₹3,500/mo)",
    },
    {
        id: "immersive",
        name: "Immersive",
        tag: "MOST POPULAR",
        tagStyle: "bg-terracotta text-white",
        description: "Complete digital presence: a bespoke custom website on your own domain with an unlimited 3D spatial menu.",
        monthlyPrice: "₹5,000",
        annualPrice: "₹4,000",
        period: "/ month",
        isPopular: true,
        features: [
            "20 Free 3D Dishes Included in Setup",
            "Unlimited Dish Capacity (₹250 / Dish One-Time Fee After 20)",
            "Fully Custom Luxury Website + Your Own Domain Included",
            "25 Custom Acrylic or Brushed Brass Table Stands",
            "Monthly Website & Menu Updates Included",
            "Quarterly Refreshed SEO & Google 3D Search",
            "Zero-App WebAR Engine + Custom Brand Theme",
            "Diner Spatial Telemetry & Analytics Dashboard",
            "Self-Serve Video Submission Pipeline (No On-Site Re-Scans)",
            "Priority Field Lead & 24/7 Dedicated Support",
        ],
        ctaText: "Select Immersive",
        ctaAction: "Immersive Plan (₹5,000/mo)",
    },
    {
        id: "signature",
        name: "Signature / Multi-Venue",
        tag: "CHAINS & HOTELS",
        description: "Bespoke spatial dining architecture for restaurant groups, hotel brands, and multi-location culinary empires.",
        monthlyPrice: "Custom",
        annualPrice: "Custom",
        period: "/ tailored to outlets",
        features: [
            "Unlimited 3D Food Digital Twins",
            "Multi-Location Bespoke Websites & Custom Domains",
            "Bespoke Solid Wood / Brass Table Hardware",
            "Enterprise Multi-Outlet Brand & Menu Management",
            "Continuous Hyperlocal SEO Across All City Hubs",
            "Dedicated Account Engineer & 1-Hour SLA",
            "Direct Founder Strategy Consultation",
        ],
        ctaText: "Request Consultation",
        ctaAction: "Signature Multi-Venue Plan",
    },
];

export function Pricing() {
    const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

    const handleBooking = (planName: string) => {
        const text = encodeURIComponent(
            `Hi PlateSight! I'm interested in the ${planName} (${billingCycle === "annual" ? "Annual Billing" : "Monthly Billing"}) for my restaurant.`
        );
        window.open(`https://wa.me/918669483266?text=${text}`, "_blank");
    };

    return (
        <section className="py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#0A0B0E] text-[#F4F1EA] paper-grain-dark border-b border-white/8" id="pricing">
            <div className="max-w-7xl mx-auto flex flex-col gap-14 sm:gap-20">
                
                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
                    <span className="font-mono text-xs text-terracotta tracking-telemetry uppercase font-semibold">
                        // TRANSPARENT STUDIO RATE CARD
                    </span>
                    <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-[#F4F1EA] leading-tight">
                        Predictable pricing, <span className="italic text-terracotta font-normal">zero hidden fees.</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#9BA1AE] font-sans leading-relaxed">
                        No per-order commissions, no complex software installations. You own your 3D digital twins and get an all-inclusive hosted WebAR platform.
                    </p>

                    {/* Billing Toggle (Monthly / Annual) */}
                    <div className="inline-flex items-center gap-2 p-1.5 rounded-full border border-white/10 bg-[#12141A] mt-4 font-mono text-xs shadow-md">
                        <button
                            onClick={() => setBillingCycle("monthly")}
                            className={`px-4 py-2 rounded-full transition-all ${
                                billingCycle === "monthly"
                                    ? "bg-[#181B22] text-[#F4F1EA] font-bold shadow-xs border border-white/10"
                                    : "text-[#9BA1AE] hover:text-[#F4F1EA]"
                            }`}
                        >
                            Monthly Billing
                        </button>
                        <button
                            onClick={() => setBillingCycle("annual")}
                            className={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 ${
                                billingCycle === "annual"
                                    ? "bg-terracotta text-white font-bold shadow-xs"
                                    : "text-[#9BA1AE] hover:text-[#F4F1EA]"
                            }`}
                        >
                            <span>Annual Billing</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white text-terracotta font-mono font-bold">
                                SAVE 20%
                            </span>
                        </button>
                    </div>
                </div>

                {/* 3 Tier Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    {TIERS.map((tier) => {
                        const price = billingCycle === "annual" ? tier.annualPrice : tier.monthlyPrice;
                        return (
                            <div
                                key={tier.id}
                                className={`p-8 sm:p-9 rounded-2xl flex flex-col justify-between transition-all duration-300 relative ${
                                    tier.isPopular
                                        ? "bg-[#141720] border-2 border-terracotta shadow-xl scale-[1.02]"
                                        : "bg-[#12141A] border border-white/8 hover:border-white/20 shadow-md"
                                }`}
                            >
                                {/* Header badge */}
                                <div className="flex items-center justify-between border-b border-white/8 pb-4">
                                    <span className="font-editorial text-2xl font-normal text-[#F4F1EA]">
                                        {tier.name}
                                    </span>
                                    <span
                                        className={`font-mono text-[10px] px-2.5 py-1 rounded-full font-bold tracking-wider uppercase ${
                                            tier.isPopular
                                                ? "bg-terracotta text-white"
                                                : "bg-white/5 border border-white/10 text-[#9BA1AE]"
                                        }`}
                                    >
                                        {tier.tag}
                                    </span>
                                </div>

                                {/* Price block */}
                                <div className="flex flex-col gap-1 py-6 border-b border-white/8">
                                    <div className="flex items-baseline gap-1.5 font-mono">
                                        <span className="text-4xl sm:text-5xl font-bold text-[#F4F1EA]">
                                            {price}
                                        </span>
                                        <span className="text-xs text-[#9BA1AE]">
                                            {tier.period}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#9BA1AE] font-sans mt-2 leading-relaxed">
                                        {tier.description}
                                    </p>
                                </div>

                                {/* Features List */}
                                <div className="py-6 flex-1 flex flex-col gap-3 font-sans text-xs text-[#9BA1AE]">
                                    <span className="font-mono text-[10px] text-terracotta uppercase tracking-wider font-semibold">
                                        // WHAT IS INCLUDED:
                                    </span>
                                    {tier.features.map((feat, idx) => (
                                        <div key={idx} className="flex items-start gap-2.5">
                                            <Check className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                                            <span className="leading-tight text-[#F4F1EA]/90">{feat}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Action CTA */}
                                <div className="pt-4 border-t border-white/8">
                                    <button
                                        onClick={() => handleBooking(tier.ctaAction)}
                                        className={`w-full py-3.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-2 ${
                                            tier.isPopular
                                                ? "bg-terracotta text-white hover:bg-terracotta-dark shadow-sm"
                                                : "bg-white/5 border border-white/15 text-[#F4F1EA] hover:bg-terracotta hover:text-white hover:border-terracotta"
                                        }`}
                                    >
                                        <span>{tier.ctaText}</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Assurance Note */}
                <div className="max-w-2xl mx-auto text-center flex flex-col gap-2 font-sans text-xs text-[#9BA1AE]">
                    <p>
                        20 dishes are included free with onboarding. Need more? Additional 3D models are a flat one-time fee of <strong className="text-[#F4F1EA]">₹250 per dish</strong> — never a recurring subscription cost.
                    </p>
                    <p className="font-mono text-[11px] text-[#646A78]">
                        All plans include physical NFC table hardware & zero-install WebAR hosting. (No on-site re-scans; easy video submission for new dishes).
                    </p>
                </div>

            </div>
        </section>
    );
}

export const PricingSection = Pricing;
