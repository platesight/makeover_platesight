import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { Camera, MapPin, CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Bangalore Restaurant 3D Menu & Photogrammetry — Indiranagar, Koramangala",
    description:
        "PlateSight provides 3D food menu scanning, zero-install WebAR menus & acrylic table stands for Bangalore restaurants in Indiranagar, Koramangala & Whitefield.",
    openGraph: {
        title: "Bangalore Restaurant 3D Menu & Photogrammetry — PlateSight",
        description:
            "3D food scanning, WebAR spatial menus & custom web development for Bangalore restaurants.",
        url: "/bangalore",
    },
    alternates: {
        canonical: "/bangalore",
    },
};

export default function BangalorePage() {
    const neighborhoods = [
        { name: "Indiranagar (100ft & 12th Main)", desc: "India's microbrewery capital, craft cocktail bars, specialty cafes, and high-street dining lounges." },
        { name: "Koramangala (5th & 7th Block)", desc: "Vibrant culinary ecosystem, artisanal dessert bars, Pan-Asian bistros, and tech startup dining spots." },
        { name: "Whitefield & ITPB", desc: "Expansive microbreweries, rooftop garden lounges, corporate dining, and luxury hotel venues." },
        { name: "HSR Layout & BTM", desc: "Trendy gourmet burger joints, specialty coffee roasteries, and modern fusion food concepts." },
        { name: "UB City & Lavelle Road", desc: "Ultra-luxury dining, high-end European bistros, wine bars, and fine dining destinations." },
        { name: "JP Nagar & Jayanagar", desc: "Heritage South Indian dining, modern fusion microbreweries, and family dining hubs." }
    ];

    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Bangalore Coverage" }]} />
            <WebPageJsonLd
                name="Bangalore Restaurant 3D Menu Studio"
                description="3D food photogrammetry and WebAR menu platform serving Bangalore restaurants."
                path="/bangalore"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Bangalore", path: "/bangalore" },
                ]}
            />

            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas optical-grid">
                <div className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>BANGALORE FIELD OPERATIONS</span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream leading-tight">
                        Culinary 3D food scanning & WebAR menus for <span className="italic text-studio-copper">Bangalore dining.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed max-w-3xl">
                        From craft microbreweries in Indiranagar to fine dining bistros in UB City, PlateSight provides on-site kitchen photogrammetry and table QR/NFC stands for Bangalore's tech-savvy diners.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                        <a
                            href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20schedule%20a%20Bangalore%20restaurant%203D%20scan."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-copper text-studio-canvas font-mono text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all shadow-[0_0_20px_rgba(217,121,56,0.25)]"
                        >
                            <span>BOOK BANGALORE SCAN (+91 8669483266)</span>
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

            <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-stone">
                <div className="max-w-5xl mx-auto flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // BANGALORE DISTRICT COVERAGE
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            Deploying across Indiranagar, Koramangala & Whitefield.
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
