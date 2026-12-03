import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Founders } from "@/components/sections/founders";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { SectionMotion } from "@/lib/gsap-motion";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "About and Co-founders",
    description:
        "Co-founded in Pune by Aditya Raj and Gandhaar Joshi, PlateSight builds 3D and AR restaurant menus alongside AI food-waste analytics for kitchens.",
    path: "/about",
    ogImageAlt: "About PlateSight and Co-founders Aditya Raj and Gandhaar Joshi",
});

export default function AboutPage() {
    return (
        <>
            <WebPageJsonLd
                name="About PlateSight"
                description="PlateSight builds browser-based 3D and AR restaurant menus and kitchen AI software in Pune, India."
                path="/about"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "About", path: "/about" },
                ]}
            />

            <section className="bg-[#F6F2EB] text-[#1C241E] pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div data-reveal="" className="lg:col-span-6 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">About PlateSight</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Helping guests see the food, and helping kitchens understand waste.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[46ch]">
                            Based in Pune, PlateSight builds two practical tools for hospitality teams: interactive 3D and AR menus that open straight from a table QR or NFC tap, and AI-assisted food-waste tracking for hotel kitchens.
                        </p>
                        <div className="pt-1 flex flex-wrap items-center gap-4">
                            <Link
                                href="/product"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Try the 3D menu studio</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/contact"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Contact us
                            </Link>
                        </div>
                    </div>

                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 relative aspect-[3/2] rounded-[28px] overflow-hidden border border-[#1C241E]/10 shadow-sm"
                    >
                        <Image
                            data-parallax-media=""
                            src="/images/env/warm-bistro-interior.webp"
                            alt="Sunlight across timber dining tables and warm plaster walls inside a neighborhood restaurant"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>
                </SectionMotion>
            </section>

            <Founders />
        </>
    );
}
