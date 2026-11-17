import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";
import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL } from "@/lib/seo/site";

export function HomeChapters() {
    return (
        <>
            {/* Chapter 1 — Table-side guest journey on Warm Travertine */}
            <section className="bg-[#ECE5D8] text-[#1C241E] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 relative aspect-[4/3] rounded-[28px] overflow-hidden border border-[#1C241E]/10 shadow-sm"
                    >
                        <Image
                            data-parallax-media=""
                            src="/images/env/table-phone-dining.webp"
                            alt="Guest holding smartphone over a plated restaurant meal at the dining table"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>

                    <div data-reveal="" className="lg:col-span-6 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">From menu scan to table</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Menus guests inspect before ordering.
                        </h2>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[46ch]">
                            Diners scan a table QR code or tap an NFC stand to open dishes directly in Safari or Chrome—no app download, no sign-up barrier. Every featured plate turns 360 degrees and places on the table at real scale.
                        </p>
                        <div className="pt-1">
                            <Link
                                href="/how-it-works"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>See how it works</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </SectionMotion>
            </section>

            {/* Chapter 2 — Hospitality venue showcase & live reel on Deep Forest Cinema ground */}
            <section className="surface-cinema bg-[#18201B] text-[#F6F2EB] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-white/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div data-reveal="" className="lg:col-span-6 space-y-6">
                        <p className="text-sm font-medium text-[#DFC295]">Designed for hospitality rooms</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#F6F2EB] text-balance">
                            Prepared from your kitchen&apos;s own signature dishes.
                        </h2>
                        <p className="text-base sm:text-lg text-[#C9C4BA] leading-relaxed max-w-[46ch]">
                            We capture dishes as your chefs plate them, prepare lightweight browser 3D assets calibrated to true vessel proportions, and deliver ready-to-launch QR and NFC menu links.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Link
                                href="/for-restaurants"
                                className="min-h-[46px] px-6 rounded-full bg-[#DFC295] text-[#18201B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EAD2AB] transition-colors"
                            >
                                <span>For restaurants &amp; hotels</span>
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/product"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#DFC295] hover:underline underline-offset-4"
                            >
                                Open full 3D catalog
                            </Link>
                        </div>
                    </div>

                    <div data-reveal-media="" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden border border-white/10">
                            <Image
                                data-parallax-media=""
                                src="/images/env/architectural-dining-lounge.webp"
                                alt="Sunlit restaurant dining lounge with warm oak seating and lush perimeter greenery"
                                fill
                                sizes="(max-width: 640px) 100vw, 25vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                        <div className="rounded-[24px] bg-[#101612] border border-white/12 p-2.5 shadow-2xl">
                            <div className="relative aspect-[9/16] max-h-[380px] mx-auto rounded-2xl overflow-hidden bg-black">
                                <video
                                    controls
                                    playsInline
                                    preload="none"
                                    poster="/videos/posters/platesight-reel-poster.webp"
                                    className="w-full h-full object-cover"
                                    aria-label="PlateSight AR menu running on a phone at a dining table"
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
                </SectionMotion>
            </section>

            {/* Chapter 3 — Secondary Product: AI Waste Management on Warm Mineral Linen */}
            <section className="bg-[#F6F2EB] text-[#1C241E] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 order-2 lg:order-1 relative aspect-[16/10] rounded-[28px] overflow-hidden border border-[#1C241E]/10 shadow-sm"
                    >
                        <Image
                            data-parallax-media=""
                            src="/videos/posters/waste-management-poster.webp"
                            alt="PlateSight AI Kitchen Food-Waste Tracking interface showing post-service dish weights"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div data-reveal="" className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">For hotel kitchens</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Understand what returns to the pass.
                        </h2>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[46ch]">
                            Alongside dining-room 3D menus, PlateSight builds AI-assisted food-waste tracking for commercial kitchens—pairing tray vision checks with weight logs after each service.
                        </p>
                        <div className="pt-1">
                            <Link
                                href="/ai-waste-management"
                                className="min-h-[46px] px-6 rounded-full border border-[#1C241E]/22 text-[#1C241E] hover:bg-[#ECE5D8] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                            >
                                <span>Explore AI Waste Management</span>
                                <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </SectionMotion>
            </section>

            {/* Closing Consultation Band on Soft Travertine */}
            <section className="bg-[#ECE5D8] text-[#1C241E] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
                <SectionMotion className="max-w-4xl mx-auto text-center space-y-6">
                    <p data-reveal="" className="text-sm font-medium text-[#8A612B]">
                        Built in Pune · Working with hospitality teams
                    </p>
                    <h2
                        data-reveal=""
                        className="font-serif font-medium text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] tracking-[-0.02em] text-[#1C241E] text-balance"
                    >
                        Start with five signature dishes on your menu.
                    </h2>
                    <p data-reveal="" className="text-base sm:text-lg text-[#4E564E] max-w-[50ch] mx-auto leading-relaxed">
                        Tell us what you serve and whether you want to test interactive 3D menus, mobile table AR, or kitchen waste tracking.
                    </p>
                    <div data-reveal="" className="pt-2 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/contact"
                            className="min-h-[48px] px-8 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                        >
                            <span>Contact us</span>
                            <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                        </Link>
                        <a
                            href={CONTACT_WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-3 inline-flex items-center text-sm font-medium text-[#1C241E] hover:text-[#8A612B] underline underline-offset-4"
                        >
                            WhatsApp +91 8669483266
                        </a>
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="min-h-[44px] px-3 inline-flex items-center text-sm font-medium text-[#1C241E] hover:text-[#8A612B] underline underline-offset-4"
                        >
                            {CONTACT_EMAIL}
                        </a>
                    </div>
                </SectionMotion>
            </section>
        </>
    );
}
