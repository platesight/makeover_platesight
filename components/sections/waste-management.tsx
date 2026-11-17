import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, ClipboardList, Scale } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";

const KITCHEN_CAPABILITIES = [
    {
        icon: Camera,
        title: "Overhead pass identification",
        body: "Computer vision logs dish categories and trim types directly above the clearing or prep station without slowing stewards.",
    },
    {
        icon: Scale,
        title: "Paired clearing weight logging",
        body: "Weights are recorded against shift and meal session timestamps so kitchen teams track real output over time.",
    },
    {
        icon: ClipboardList,
        title: "Station & meal-period review",
        body: "Executive chefs inspect recurring plate returns and trim patterns across breakfast buffets, banquets, and à la carte shifts.",
    },
];

export function WasteManagementSection() {
    return (
        <div className="bg-[#F6F2EB] text-[#1C241E]">
            {/* Primary Light Mineral Editorial Header */}
            <section className="pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div data-reveal="" className="lg:col-span-6 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">For commercial hotel kitchens</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.03] tracking-[-0.025em] text-[#1C241E] text-balance">
                            AI-assisted kitchen food-waste tracking built for hotel clearing lines.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[48ch]">
                            Alongside our guest-facing 3D menus, PlateSight builds back-of-house vision and weight logging tools so hotel culinary teams can monitor leftovers by dish, shift, and meal session.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Link
                                href="/contact"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Discuss a kitchen pilot</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/for-restaurants"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Explore front-of-house 3D menus
                            </Link>
                        </div>
                    </div>

                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"
                    >
                        <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-sm">
                            <Image
                                data-parallax-media=""
                                src="/images/env/kitchen-brigade.webp"
                                alt="Culinary team coordinating dishes along a commercial hotel kitchen line"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                        <div className="relative aspect-[3/2] sm:aspect-[3/4] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-sm">
                            <Image
                                data-parallax-media=""
                                src="/images/env/commercial-kitchen-line.webp"
                                alt="Commercial stainless-steel hotel kitchen prep and clearing pass"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                    </div>
                </SectionMotion>
            </section>

            {/* Cinema Video Walkthrough Band */}
            <section className="surface-cinema bg-[#18201B] text-[#F6F2EB] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-white/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div
                        data-reveal-media=""
                        className="lg:col-span-7 rounded-[24px] bg-[#101612] border border-white/12 p-3 shadow-2xl"
                    >
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
                            <video
                                controls
                                playsInline
                                preload="none"
                                poster="/videos/posters/waste-management-poster.webp"
                                className="w-full h-full object-cover"
                                aria-label="PlateSight AI kitchen waste tracking walkthrough"
                            >
                                <source src="/videos/waste-management-walkthrough.mp4" type="video/mp4" />
                                <track
                                    kind="captions"
                                    src="/videos/waste-management-walkthrough.vtt"
                                    srcLang="en"
                                    label="English captions"
                                    default
                                />
                            </video>
                        </div>
                    </div>

                    <div data-reveal="" className="lg:col-span-5 space-y-6">
                        <p className="text-sm font-medium text-[#DFC295]">System walkthrough</p>
                        <h2 className="font-serif font-medium text-[clamp(1.9rem,3.3vw,2.8rem)] leading-[1.08] tracking-[-0.02em] text-[#F6F2EB] text-balance">
                            Structured clearing visibility without disrupting kitchen service.
                        </h2>
                        <p className="text-base text-[#C9C4BA] leading-relaxed">
                            Watch how clearing stations capture plate return events automatically so culinary directors can review prep volumes, garnish returns, and station waste trends on a clear daily log.
                        </p>
                    </div>
                </SectionMotion>
            </section>

            {/* Three Operational Capabilities */}
            <section className="bg-[#ECE5D8] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                    {KITCHEN_CAPABILITIES.map((cap) => {
                        const Icon = cap.icon;
                        return (
                            <article
                                key={cap.title}
                                data-reveal=""
                                className="rounded-[24px] bg-[#F6F2EB] border border-[#1C241E]/10 p-6 sm:p-7 space-y-4"
                            >
                                <span className="h-10 w-10 rounded-xl bg-[#ECE5D8] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <h2 className="font-serif font-medium text-2xl text-[#1C241E]">{cap.title}</h2>
                                <p className="text-sm text-[#4E564E] leading-relaxed">{cap.body}</p>
                            </article>
                        );
                    })}
                </SectionMotion>
            </section>
        </div>
    );
}
