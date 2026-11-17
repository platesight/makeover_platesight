import Image from "next/image";
import { SectionMotion } from "@/lib/gsap-motion";

const CREATION_STAGES = [
    {
        step: "01",
        title: "Signature dish selection",
        body: "We work with your culinary and front-of-house leads to choose the signatures, sharing platters, and high-curiosity plates where visual clarity matters most.",
    },
    {
        step: "02",
        title: "On-site multi-angle capture",
        body: "Plates are photographed at the kitchen pass as your chefs finish them, preserving natural glaze, garnish height, and crockery texture without artificial props.",
    },
    {
        step: "03",
        title: "Reconstruction & color calibration",
        body: "Raw captures are reconstructed into clean 3D meshes and tuned under warm hospitality lighting so sauces, crusts, and herbs read truthfully on mobile screens.",
    },
    {
        step: "04",
        title: "Browser & AR optimization",
        body: "Geometry and Basis Universal KTX2 textures are compressed and verified on both iOS Safari and Android Chrome at calibrated centimetre proportions.",
    },
    {
        step: "05",
        title: "Menu link & table launch",
        body: "Every approved dish gets a dedicated web link ready to embed inside your digital menu, table QR workflow, or optional NFC table stands.",
    },
];

export function CreationProcessSection() {
    return (
        <section id="creation-process" className="bg-[#ECE5D8] text-[#1C241E] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
            <SectionMotion className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    <div data-reveal="" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">Onboarding workflow</p>
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Five stages from chef plating to live menu links.
                        </h2>
                        <p className="text-base text-[#4E564E] leading-relaxed">
                            Your team plates each selected dish once; PlateSight handles capture, cleanup, mobile compression, and AR packaging end to end.
                        </p>
                        <div className="relative aspect-[3/2] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-sm">
                            <Image
                                data-parallax-media=""
                                src="/images/env/chef-plating-pass.webp"
                                alt="Chef finishing plated courses along the kitchen pass prior to multi-angle capture"
                                fill
                                sizes="(max-width: 1024px) 100vw, 42vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 divide-y divide-[#1C241E]/12 border-t border-b border-[#1C241E]/12">
                        {CREATION_STAGES.map((stage) => (
                            <article
                                key={stage.step}
                                data-reveal=""
                                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                            >
                                <div className="sm:col-span-2 text-xs font-mono text-[#8A612B]">
                                    Stage {stage.step}
                                </div>
                                <div className="sm:col-span-10 space-y-2">
                                    <h3 className="font-serif font-medium text-2xl text-[#1C241E]">
                                        {stage.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-[#4E564E] leading-relaxed">
                                        {stage.body}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </SectionMotion>
        </section>
    );
}
