import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, MapPin, QrCode, Smartphone } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";

const VENUE_FORMATS = [
    {
        title: "Fine dining & chef-led kitchens",
        body: "Show tasting-menu plating, multi-component sauces, and true crockery proportions before guests order unfamiliar courses.",
    },
    {
        title: "Specialty cafes & bakeries",
        body: "Present multi-layer viennoiserie, entremets, plated brunches, and specialty drinks at accurate counter dimensions.",
    },
    {
        title: "Destination hotel restaurants & bars",
        body: "Give out-of-town hotel guests immediate visual confidence across regional specialties, shared platters, and signatures without lengthy server explanations.",
    },
];

const DELIVERY_OPTIONS = [
    {
        icon: QrCode,
        title: "Fits your existing QR menu",
        body: "Add 3D & AR links directly behind highlighted items on your current web menu or table QR workflow.",
    },
    {
        icon: Layers,
        title: "Optional QR & NFC table stands",
        body: "Weighted acrylic or brushed brass stands where offered, letting diners scan or tap their phone right at the table.",
    },
    {
        icon: Smartphone,
        title: "Zero app download for diners",
        body: "Browser 3D opens straight in Safari or Chrome and hands off to Apple Quick Look or Google Scene Viewer.",
    },
];

export function ForRestaurantsSection() {
    return (
        <div className="bg-[#F6F2EB] text-[#1C241E]">
            {/* Intro Hero Band */}
            <section className="pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div data-reveal="" className="lg:col-span-6 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">For restaurants, cafes &amp; hotels</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.4vw,3.8rem)] leading-[1.03] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Bring signature plating closer to guests before the kitchen fires a ticket.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[48ch]">
                            PlateSight prepares custom browser 3D food models and table-side AR menu links tailored to your dining room&apos;s actual vessels, lighting, and service pace.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Link
                                href="/contact"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Book a walkthrough</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/product"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Inspect sample dishes
                            </Link>
                        </div>
                    </div>

                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 relative aspect-[16/10] rounded-[28px] overflow-hidden border border-[#1C241E]/10 shadow-sm"
                    >
                        <Image
                            data-parallax-media=""
                            src="/images/env/modern-dining-hall.webp"
                            alt="Spacious modern restaurant dining hall with warm pendant lights and wooden seating"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>
                </SectionMotion>
            </section>

            {/* Hospitality Venue Formats */}
            <section className="bg-[#ECE5D8] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div data-reveal="" className="lg:col-span-5 space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">Built around signature dishes</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Tailored to dining rooms where presentation leads the order.
                        </h2>
                        <div className="relative aspect-[3/2] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-sm mt-4">
                            <Image
                                data-parallax-media=""
                                src="/images/env/garden-dining-room.webp"
                                alt="Architectural garden-view dining space filled with natural daylight"
                                fill
                                sizes="(max-width: 1024px) 100vw, 42vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                        {VENUE_FORMATS.map((item) => (
                            <article
                                key={item.title}
                                data-reveal=""
                                className="rounded-[24px] bg-[#F6F2EB] border border-[#1C241E]/10 p-6 sm:p-7 space-y-2"
                            >
                                <h3 className="font-serif font-medium text-2xl text-[#1C241E]">{item.title}</h3>
                                <p className="text-sm sm:text-base text-[#4E564E] leading-relaxed">{item.body}</p>
                            </article>
                        ))}
                    </div>
                </SectionMotion>
            </section>

            {/* Delivery & Table Rollout */}
            <section className="bg-[#F6F2EB] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
                <SectionMotion className="max-w-7xl mx-auto space-y-12">
                    <div data-reveal="" className="max-w-2xl space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Flexible menu deployment</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E]">
                            Launch via web QR, NFC stands, or direct menu links.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                        {DELIVERY_OPTIONS.map((opt) => {
                            const Icon = opt.icon;
                            return (
                                <article
                                    key={opt.title}
                                    data-reveal=""
                                    className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 sm:p-7 space-y-4"
                                >
                                    <span className="h-10 w-10 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <h3 className="font-serif font-medium text-2xl text-[#1C241E]">
                                        {opt.title}
                                    </h3>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">{opt.body}</p>
                                </article>
                            );
                        })}
                    </div>

                    {/* Regional capture coverage & specialist route links */}
                    <div
                        data-reveal=""
                        className="rounded-[28px] bg-[#ECE5D8] border border-[#1C241E]/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                    >
                        <div className="space-y-2 max-w-2xl">
                            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#8A612B]">
                                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>On-site kitchen capture in India</span>
                            </p>
                            <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#1C241E]">
                                Local capture teams in Pune &amp; Mumbai.
                            </h3>
                            <p className="text-sm text-[#4E564E] leading-relaxed">
                                Explore our regional rollout guides and dedicated architectural formats for browser 3D menus and table WebAR.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <Link
                                href="/pune"
                                className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                            >
                                <span>Pune restaurants</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/mumbai"
                                className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                            >
                                <span>Mumbai hospitality</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/ar-menu-for-restaurants"
                                className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                            >
                                <span>AR menu overview</span>
                            </Link>
                            <Link
                                href="/3d-restaurant-menu"
                                className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                            >
                                <span>3D menu overview</span>
                            </Link>
                            <Link
                                href="/how-it-works"
                                className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                            >
                                <span>How it works</span>
                            </Link>
                            <Link
                                href="/guides"
                                className="min-h-[42px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-xs font-semibold text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                            >
                                <span>Hospitality guides</span>
                            </Link>
                        </div>
                    </div>
                </SectionMotion>
            </section>
        </div>
    );
}
