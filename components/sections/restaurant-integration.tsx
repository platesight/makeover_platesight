import Link from "next/link";
import { ArrowUpRight, QrCode } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";

const TABLE_PREVIEWS = [
    {
        slug: "penne-pomodoro",
        name: "Penne Pomodoro",
        category: "Main Course · 22 × 22 cm",
    },
    {
        slug: "omakase-nigiri-boat",
        name: "Omakase Nigiri Boat",
        category: "Chef's Platter · 46 × 16 cm",
    },
    {
        slug: "samosa-platter",
        name: "Samosa & Kachori Platter",
        category: "Starters · 17 × 17 cm",
    },
];

export function RestaurantIntegrationSection() {
    return (
        <section className="bg-[#F6F2EB] text-[#1C241E] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
            <SectionMotion className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div data-reveal="" className="lg:col-span-5 space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">Table &amp; menu integration</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Direct links alongside your existing digital menu.
                        </h2>
                        <p className="text-base text-[#4E564E] leading-relaxed">
                            PlateSight can live behind your existing QR menu or sit on custom-finished QR and NFC table stands where offered. Every dish resolves to a clean URL you can share or embed directly.
                        </p>
                        <Link
                            href="/for-restaurants"
                            className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                        >
                            <span>See hospitality deployment options</span>
                            <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {TABLE_PREVIEWS.map((dish) => (
                            <article
                                key={dish.slug}
                                data-reveal=""
                                className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-5 flex flex-col justify-between gap-5"
                            >
                                <div className="space-y-2">
                                    <span className="h-9 w-9 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                        <QrCode className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <h3 className="font-serif font-medium text-xl text-[#1C241E] pt-1">
                                        {dish.name}
                                    </h3>
                                    <p className="text-xs text-[#4E564E]">{dish.category}</p>
                                </div>

                                <Link
                                    href={`/product?dish=${dish.slug}&ar=1`}
                                    className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center justify-between hover:border-[#1C241E]/40 transition-colors"
                                >
                                    <span>Open AR dish preview</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </SectionMotion>
        </section>
    );
}
