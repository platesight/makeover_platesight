import Link from "next/link";
import { ArrowUpRight, QrCode, Smartphone, Utensils } from "lucide-react";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "AR Menu for Restaurants",
    description:
        "Table-side augmented reality menus for restaurants using Apple Quick Look and Google Scene Viewer directly from a QR or NFC scan.",
    path: "/ar-menu-for-restaurants",
    keywords: [
        "AR menu for restaurants",
        "augmented reality menu",
        "WebAR restaurant menu",
        "AR food preview",
    ],
});

const highlights = [
    {
        icon: QrCode,
        title: "QR and NFC table entry",
        description:
            "Guests scan a table QR code or tap an NFC stand where provided. Menus open straight in Safari or Chrome.",
    },
    {
        icon: Smartphone,
        title: "Native iOS & Android AR",
        description:
            "Compatible iPhones launch Apple AR Quick Look and compatible Android phones launch Google Scene Viewer or WebXR.",
    },
    {
        icon: Utensils,
        title: "True-to-scale tabletop placement",
        description:
            "Dishes are calibrated at real physical proportions and grounded cleanly so they sit naturally on the table surface.",
    },
];

export default function ARMenuPage() {
    return (
        <>
            <WebPageJsonLd
                name="AR Menu for Restaurants"
                description="Table-side augmented reality menus for restaurants built by PlateSight."
                path="/ar-menu-for-restaurants"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AR Menus", path: "/ar-menu-for-restaurants" },
                ]}
            />
            <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-7xl mx-auto space-y-14">
                    <div className="max-w-3xl space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">AR Menu for Restaurants</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Let guests place the dish on their table before ordering.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            Browser-based augmented reality menus with no app install, backed by a clear 3D view on every device.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {highlights.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-7 space-y-3"
                                >
                                    <span className="h-10 w-10 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <h2 className="font-serif text-2xl font-medium text-[#1C241E]">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="surface-cinema rounded-[28px] bg-[#18201B] text-[#F6F2EB] border border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7 space-y-5">
                            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F6F2EB]">
                                See it on a real dining table.
                            </h2>
                            <p className="text-base text-[#C9C4BA] leading-relaxed">
                                Watch how a guest scans a table card, inspects the 3D dish in their browser, and launches AR directly on their phone.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/product"
                                    className="min-h-[46px] px-6 rounded-full bg-[#DFC295] text-[#18201B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EAD2AB] transition-colors"
                                >
                                    <span>Open AR menu studio</span>
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="min-h-[46px] px-5 rounded-full border border-white/18 text-[#F6F2EB] text-sm font-medium inline-flex items-center hover:bg-white/[0.08] transition-colors"
                                >
                                    Talk to us
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="relative aspect-[9/16] max-w-[300px] mx-auto rounded-2xl overflow-hidden bg-black border border-white/10">
                                <video
                                    controls
                                    playsInline
                                    preload="none"
                                    poster="/videos/posters/platesight-reel-poster.webp"
                                    className="w-full h-full object-cover"
                                    aria-label="PlateSight AR menu walkthrough video"
                                >
                                    <source src="/videos/platesight-ar-menu-reel.mp4" type="video/mp4" />
                                    <track
                                        kind="captions"
                                        src="/videos/platesight-ar-menu-reel.vtt"
                                        srcLang="en"
                                        label="English"
                                        default
                                    />
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
