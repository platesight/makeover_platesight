import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { Camera, MapPin, CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mumbai Restaurant 3D Menu & Photogrammetry Studio — Bandra, Juhu, BKC",
    description:
        "PlateSight provides on-site 3D food scanning, zero-install WebAR menus, and acrylic table stands for Mumbai restaurants in Bandra, Juhu, Lower Parel, and BKC.",
    openGraph: {
        title: "Mumbai Restaurant 3D Menu & Photogrammetry — PlateSight",
        description:
            "3D food scanning, WebAR spatial menus & custom web development for Mumbai restaurants in Bandra, Juhu, Lower Parel, and Powai.",
        url: "/mumbai",
    },
    alternates: {
        canonical: "/mumbai",
    },
};

export default function MumbaiPage() {
    const neighborhoods = [
        { name: "Bandra (West & Pali Hill)", desc: "Trendy coastal dining, artisanal bakeries, and high-profile culinary hangouts on Pali Hill & Carter Road." },
        { name: "Juhu & Versova", desc: "Beachfront dining, sea-view lounge bars, and premium chef-driven culinary hotspots." },
        { name: "Lower Parel & Worli", desc: "Corporate fine dining, gastro-pubs, and craft cocktail bars in Kamala Mills & Phoenix Palladium." },
        { name: "BKC (Bandra Kurla Complex)", desc: "Executive business dining, international concepts, and luxury hotel restaurants." },
        { name: "Powai & Hiranandani", desc: "Modern lakeside bistros, craft breweries, and tech-driven casual dining venues." },
        { name: "Colaba & Fort", desc: "Heritage South Mumbai bistros, continental cafes, and landmark dining destinations." }
    ];

    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Mumbai Coverage" }]} />
            <WebPageJsonLd
                name="Mumbai Restaurant 3D Menu Studio"
                description="On-site 3D food photogrammetry and WebAR menu platform serving Mumbai restaurants."
                path="/mumbai"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Mumbai", path: "/mumbai" },
                ]}
            />

            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas optical-grid">
                <div className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>MUMBAI METRO FIELD OPERATIONS</span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream leading-tight">
                        Culinary 3D food scanning & WebAR menus for <span className="italic text-studio-copper">Mumbai hospitality.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed max-w-3xl">
                        From high-end cocktail bistros in Bandra to corporate lounges in BKC, PlateSight provides on-site kitchen photogrammetry and table QR/NFC hardware designed for fast-paced Mumbai restaurants.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                        <a
                            href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20schedule%20a%20Mumbai%20restaurant%203D%20scan."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-copper text-studio-canvas font-mono text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all shadow-[0_0_20px_rgba(217,121,56,0.25)]"
                        >
                            <span>BOOK MUMBAI SCAN (+91 8669483266)</span>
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
                            // MUMBAI NEIGHBORHOOD COVERAGE
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            Deploying across premier Mumbai dining destinations.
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
