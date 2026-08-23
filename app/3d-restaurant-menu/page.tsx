import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { Camera, CheckCircle2, ArrowRight, Eye, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "3D Restaurant Menu Platform — Interactive Food Photogrammetry | PlateSight",
    description:
        "Transform your restaurant menu into a photorealistic 3D spatial experience. Boost average order value by up to 34% with sub-1.5MB WebGL food models.",
    openGraph: {
        title: "3D Restaurant Menu Platform — PlateSight",
        description:
            "Photorealistic 3D food visualization for restaurants. Increase guest confidence, upsell high-margin dishes, and modernize table ordering.",
        url: "/3d-restaurant-menu",
    },
    alternates: {
        canonical: "/3d-restaurant-menu",
    },
};

export default function ThreeDRestaurantMenuPage() {
    const benefits = [
        {
            title: "+34% Increase in Average Order Value",
            desc: "Guests who visualize signature dishes, artisanal desserts, and cocktails in 3D are 3.4x more likely to add premium items to their bill."
        },
        {
            title: "Zero Menu Guesswork & Reduced Returns",
            desc: "Guests inspect exact portion sizes, garnishes, and ingredients before ordering, eliminating dish dissatisfaction and kitchen remakes."
        },
        {
            title: "Sub-200ms Mobile Web Browser Access",
            desc: "No mobile app download needed. Guests scan a table QR code or tap an NFC acrylic stand to instantly view dishes in 360 degrees."
        },
        {
            title: "High-Margin Upselling Automation",
            desc: "Highlight chef signature specials, wine pairings, and artisanal desserts with interactive 3D motion callouts."
        }
    ];

    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "3D Restaurant Menu Guide" }]} />
            <WebPageJsonLd
                name="3D Restaurant Menu Platform"
                description="Interactive 3D food models and spatial menu platform for restaurants."
                path="/3d-restaurant-menu"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "3D Restaurant Menu", path: "/3d-restaurant-menu" },
                ]}
            />

            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas optical-grid">
                <div className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper">
                        <Camera className="w-3.5 h-3.5" />
                        <span>SPATIAL FOOD ARCHITECTURE</span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream leading-tight">
                        The definitive guide to <span className="italic text-studio-copper">3D restaurant menus.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed max-w-3xl">
                        Discover how on-site photogrammetry and WebGL decimation create sub-1.5MB 3D food models that load in under 200 milliseconds and boost table check sizes by up to 34%.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                        <Link
                            href="/pricing"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-copper text-studio-canvas font-mono text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all shadow-[0_0_20px_rgba(217,121,56,0.25)]"
                        >
                            <span>VIEW RATE CARD (FROM ₹3,500/MO)</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-stone border border-studio-hairline text-studio-cream font-mono text-xs tracking-loose-spec hover:border-studio-copper hover:bg-studio-surface transition-all"
                        >
                            <span>BOOK ON-SITE SCAN DEMO</span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-stone">
                <div className="max-w-5xl mx-auto flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // CORE REVENUE IMPACT
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            Why spatial menus outperform flat digital PDFs.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {benefits.map((b, i) => (
                            <div key={i} className="p-6 rounded border border-studio-hairline bg-studio-canvas flex flex-col gap-2">
                                <h3 className="font-mono text-base font-bold text-studio-cream">
                                    {b.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-studio-oyster font-sans leading-relaxed">
                                    {b.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Trust />
            <Cta />
        </div>
    );
}
