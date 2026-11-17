import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D & AR Menus for Restaurants in Pune",
    description:
        "PlateSight is based in Pune and builds interactive 3D food previews, WebAR menus, and digital hospitality websites for restaurants and cafes.",
    path: "/pune",
    keywords: [
        "AR menu Pune",
        "3D restaurant menu Pune",
        "restaurant website design Pune",
        "PlateSight Pune",
    ],
});

const solutions = [
    {
        title: "On-site dish capture in Pune",
        description:
            "Our team works directly with kitchens across Pune—from Koregaon Park and Kothrud to Baner and Viman Nagar—to capture signature dishes cleanly.",
    },
    {
        title: "Browser-based 3D & AR menus",
        description:
            "Guests scan a QR code or tap an NFC stand to inspect portions in 3D and place dishes on their table using supported iOS or Android AR.",
    },
    {
        title: "Search-friendly restaurant websites",
        description:
            "Structured menus, fast mobile pages, and clear local metadata so diners searching nearby can explore your food before visiting.",
    },
    {
        title: "Kitchen waste tracking for hotel teams",
        description:
            "Optional post-service waste capture and weight logging built for commercial hotel kitchens in and around Pune.",
    },
];

export default function PunePage() {
    return (
        <>
            <WebPageJsonLd
                name="3D & AR Menus for Restaurants in Pune"
                description="PlateSight builds interactive 3D and AR restaurant menus in Pune, Maharashtra."
                path="/pune"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Pune", path: "/pune" },
                ]}
            />
            <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Pune, Maharashtra</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-[#1C241E] text-balance">
                            3D and AR menus built in Pune.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[58ch]">
                            PlateSight is headquartered in Pune, working alongside cafes, specialty restaurants, and hotel kitchens to turn signature plates into browser-based 3D and AR experiences.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {solutions.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 space-y-2"
                            >
                                <h2 className="font-serif text-2xl font-medium text-[#1C241E]">
                                    {item.title}
                                </h2>
                                <p className="text-sm text-[#4E564E] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/product"
                            className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                        >
                            <span>Explore the 3D menu studio</span>
                            <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/contact"
                            className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                        >
                            Book a Pune walkthrough
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
