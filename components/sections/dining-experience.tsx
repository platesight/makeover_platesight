import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";

export function DiningExperienceSection() {
    return (
        <section className="surface-cinema bg-[#18201B] text-[#F6F2EB] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-white/10">
            <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div
                    data-reveal-media=""
                    className="lg:col-span-5 grid grid-cols-2 gap-4 items-center"
                >
                    <div className="rounded-[24px] bg-[#101612] border border-white/12 p-2.5 shadow-2xl">
                        <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black">
                            <video
                                controls
                                playsInline
                                preload="none"
                                poster="/videos/posters/platesight-reel-poster.webp"
                                className="w-full h-full object-cover"
                                aria-label="PlateSight interactive 3D menu demonstration filmed at a table"
                            >
                                <source src="/videos/platesight-ar-menu-reel.mp4" type="video/mp4" />
                                <track
                                    kind="captions"
                                    src="/videos/platesight-ar-menu-reel.vtt"
                                    srcLang="en"
                                    label="English captions"
                                    default
                                />
                            </video>
                        </div>
                    </div>

                    <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden border border-white/12">
                        <Image
                            data-parallax-media=""
                            src="/images/env/table-phone-dining.webp"
                            alt="Guest holding a phone beside plated courses on a wooden dining table"
                            fill
                            sizes="(max-width: 1024px) 50vw, 22vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>
                </div>

                <div data-reveal="" className="lg:col-span-7 space-y-6">
                    <p className="text-sm font-medium text-[#DFC295]">The table experience</p>
                    <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#F6F2EB] text-balance">
                        Built for low lighting, shared tables, and standard guest phones.
                    </h2>
                    <p className="text-base sm:text-lg text-[#C9C4BA] leading-relaxed max-w-[48ch]">
                        Hospitality rooms are rarely bright studio boxes. PlateSight pairs a fast-loading 3D view with real-scale AR placement so first-time visitors understand unfamiliar dishes without needing to ask staff for explanations.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/12 text-sm text-[#C9C4BA]">
                        <li>
                            <strong className="block font-medium text-[#F6F2EB] mb-1">True crockery scale</strong>
                            Maintains 1:1 metric width and height in iOS Quick Look and Android Scene Viewer.
                        </li>
                        <li>
                            <strong className="block font-medium text-[#F6F2EB] mb-1">Adaptive performance</strong>
                            Automatically steps down shading and pixel ratio on entry-level mobile phones.
                        </li>
                    </ul>
                    <div className="pt-1">
                        <Link
                            href="/ar-menu-for-restaurants"
                            className="min-h-[46px] px-6 rounded-full bg-[#DFC295] text-[#18201B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EAD2AB] transition-colors"
                        >
                            <span>Explore mobile AR compatibility</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </SectionMotion>
        </section>
    );
}
