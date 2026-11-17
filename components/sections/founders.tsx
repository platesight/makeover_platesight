import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionMotion } from "@/lib/gsap-motion";
import { FOUNDERS } from "@/lib/seo/site";

export function Founders() {
    return (
        <section
            id="founders"
            className="bg-[#ECE5D8] text-[#1C241E] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10"
        >
            <SectionMotion className="max-w-7xl mx-auto space-y-12">
                <div data-reveal="" className="max-w-2xl space-y-4">
                    <p className="text-sm font-medium text-[#8A612B]">Behind PlateSight</p>
                    <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E] text-balance">
                        Co-founded by Aditya Raj and Gandhaar Joshi.
                    </h2>
                    <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                        PlateSight is built in Pune by two co-founders working across 3D web engineering, browser AR, model capture, and practical kitchen tools.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {FOUNDERS.map((founder) => (
                        <article
                            key={founder.id}
                            data-reveal=""
                            className="rounded-[28px] bg-[#F6F2EB] border border-[#1C241E]/12 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs"
                        >
                            <div className="space-y-5">
                                <div className="flex items-center gap-5">
                                    <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden bg-[#ECE5D8] border border-[#1C241E]/12 shrink-0">
                                        <Image
                                            src={founder.portrait}
                                            alt={`${founder.name}, ${founder.role}`}
                                            fill
                                            loading="eager"
                                            sizes="120px"
                                            className="object-cover object-top"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C241E]">
                                            {founder.name}
                                        </h3>
                                        <p className="text-sm font-medium text-[#8A612B] mt-1">
                                            {founder.role}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-sm sm:text-base text-[#4E564E] leading-relaxed">
                                    {founder.bio}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-[#1C241E]/10 flex flex-wrap items-center gap-2.5">
                                <a
                                    href={founder.profileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] px-4 rounded-full bg-[#1F3026] text-[#F6F2EB] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#2A3F32] transition-colors"
                                >
                                    <span>{founder.profileLabel}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#DFC295]" aria-hidden="true" />
                                </a>

                                <a
                                    href={founder.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] px-4 rounded-full border border-[#1C241E]/18 bg-white/70 text-[#1C241E] text-xs font-medium inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                                >
                                    <span>LinkedIn</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                </a>

                                <a
                                    href={founder.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] px-4 rounded-full border border-[#1C241E]/18 bg-white/70 text-[#1C241E] text-xs font-medium inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                                >
                                    <span>Instagram</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                </a>

                                {"github" in founder && founder.github && (
                                    <a
                                        href={founder.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="min-h-[44px] px-4 rounded-full border border-[#1C241E]/18 bg-white/70 text-[#1C241E] text-xs font-medium inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                                    >
                                        <span>GitHub</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </SectionMotion>
        </section>
    );
}
