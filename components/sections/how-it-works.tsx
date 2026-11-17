import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, QrCode, Rotate3d, Smartphone } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";

const GUEST_STEPS = [
    {
        step: "01",
        title: "Scan table QR or tap NFC",
        body: "Guests scan the table code or tap an NFC stand where deployed. The menu opens straight in Safari or Chrome with zero app downloads or sign-in walls.",
        icon: QrCode,
    },
    {
        step: "02",
        title: "Inspect dishes in 360° 3D",
        body: "Every featured dish turns smoothly in the browser so guests see portion size, plating composition, garnish, and stoneware details from any angle.",
        icon: Rotate3d,
    },
    {
        step: "03",
        title: "Place it at real scale in AR",
        body: "With one tap, iOS opens Apple AR Quick Look and supported Android phones open Google Scene Viewer, anchoring the dish on the tabletop at its true size.",
        icon: Smartphone,
    },
];

export function HowItWorksSection() {
    return (
        <section id="how-it-works" className="bg-[#F6F2EB] text-[#1C241E] pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
            <SectionMotion className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14 sm:mb-16">
                    <div data-reveal="" className="lg:col-span-6 space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">From table scan to kitchen order</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.4vw,3.7rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            How PlateSight works on every guest&apos;s phone.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[48ch]">
                            No native app store detour. Browser WebGL gives diners immediate interactive 3D inspection, while calibrated Quick Look and Scene Viewer bring dishes onto the dining table.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Link
                                href="/product"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Try live 3D menu</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/contact"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Plan a pilot tasting
                            </Link>
                        </div>
                    </div>

                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 relative aspect-[4/3] rounded-[28px] overflow-hidden border border-[#1C241E]/10 shadow-sm"
                    >
                        <Image
                            data-parallax-media=""
                            src="/images/env/guests-table-moment.webp"
                            alt="Diners sharing a meal at an intimate table inside a contemporary hospitality room"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                    {GUEST_STEPS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <article
                                key={item.step}
                                data-reveal=""
                                className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 sm:p-7 flex flex-col justify-between gap-5"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="h-10 w-10 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <span className="text-xs font-mono text-[#8A612B]">Step {item.step}</span>
                                </div>
                                <div className="space-y-2.5">
                                    <h2 className="font-serif font-medium text-2xl text-[#1C241E] leading-snug">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">{item.body}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </SectionMotion>
        </section>
    );
}
