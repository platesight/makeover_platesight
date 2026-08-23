import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { Camera, MapPin, CheckCircle2, ArrowRight, ArrowUpRight, Smartphone, Search, Zap } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pune Culinary 3D Food Scanning & WebAR Menus — Kothrud, Baner, KP, Viman Nagar",
    description:
        "PlateSight's home studio in Kothrud, Pune provides on-site 3D food photogrammetry and WebAR menus for Pune restaurants across Kothrud, Baner, Koregaon Park, Viman Nagar, and Balewadi.",
    openGraph: {
        title: "Pune Culinary 3D Food Scanning & WebAR Menus — PlateSight",
        description:
            "On-site 3D food scanning, sub-1.5MB WebGL menus, and acrylic table stands for Pune restaurants.",
        url: "/pune",
    },
    alternates: {
        canonical: "/pune",
    },
};

export default function PunePage() {
    const neighborhoods = [
        { name: "Kothrud & Deccan Gymkhana", desc: "Signature cafes, craft bakeries, and high-volume dining hubs along Paud Road and Karve Road." },
        { name: "Baner & Balewadi High Street", desc: "Fine dining, microbreweries, and modern lounge menus on Baner Road & Balewadi High Street." },
        { name: "Koregaon Park (KP)", desc: "Artisanal cafes, Asian lounges, and gourmet European bistros along North Main Road." },
        { name: "Viman Nagar & Kalyani Nagar", desc: "High-footfall cafes, cocktail bars, and craft roasteries near Phoenix Marketcity." },
        { name: "FC Road & Shivajinagar", desc: "Heritage Pune food brands, student hangouts, and high-volume casual dining." },
        { name: "Camp & MG Road", desc: "Classic bakeries, Parsi cafes, and traditional North/South Indian establishments." },
        { name: "Hinjawadi IT Corridor", desc: "High-volume corporate dining, gastro-pubs, and tech-driven delivery cloud kitchens." }
    ];

    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Pune Coverage" }]} />
            <WebPageJsonLd
                name="Pune Culinary 3D Photogrammetry Studio"
                description="On-site 3D food scanning and WebAR menu platform headquartered in Kothrud, Pune."
                path="/pune"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Pune", path: "/pune" },
                ]}
            />

            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas optical-grid">
                <div className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>PUNE HEADQUARTERS // KOTHRUD RIG LAB</span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream leading-tight">
                        On-site 3D food scanning & WebAR menus for <span className="italic text-studio-copper">Pune restaurants.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed max-w-3xl">
                        Headquartered in Kothrud, Pune, our mobile photogrammetry team arrives at your kitchen with self-powered strobe turntables. We digitize your signature plates in 45 minutes and deploy table stands across your dining room.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                        <a
                            href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20book%20a%20Pune%20on-site%20kitchen%20scan%20demo."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-copper text-studio-canvas font-mono text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all shadow-[0_0_20px_rgba(217,121,56,0.25)]"
                        >
                            <span>BOOK PUNE ON-SITE SCAN (+91 8669483266)</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                        <Link
                            href="/pricing"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-stone border border-studio-hairline text-studio-cream font-mono text-xs tracking-loose-spec hover:border-studio-copper hover:bg-studio-surface transition-all"
                        >
                            <span>VIEW RATE CARD (FROM ₹3,500/MO)</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Neighborhoods */}
            <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-stone">
                <div className="max-w-5xl mx-auto flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // PUNE DISTRICT COVERAGE
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            Serving top culinary hubs across Pune.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {neighborhoods.map((n, i) => (
                            <div key={i} className="p-5 rounded border border-studio-hairline bg-studio-canvas flex flex-col gap-2">
                                <h3 className="font-mono text-sm font-bold text-studio-cream">
                                    {n.name}
                                </h3>
                                <p className="text-xs text-studio-oyster font-sans leading-relaxed">
                                    {n.desc}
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
