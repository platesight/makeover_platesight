"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
    {
        q: "How much kitchen time does the on-site 3D food scanning take?",
        a: "Our photogrammetry team sets up a compact turntable rig with polarized ring lights directly at your prep station. Capturing a signature dish takes approximately 3 minutes (180 RAW exposures). We can scan 15 to 20 signature dishes in a single 45-minute window during afternoon prep without disrupting dinner service.",
    },
    {
        q: "Do diners have to download an app from the App Store or Play Store?",
        a: "No, 100% zero app download is required. When guests scan the acrylic QR table stand or tap the NFC tag, the interactive 3D menu opens immediately in their default browser (Safari on iPhone or Chrome on Android) utilizing native WebGL and Apple ARKit / Android Scene Viewer.",
    },
    {
        q: "How fast do the 3D food models load on typical Indian 4G/5G mobile connections?",
        a: "Every dish is decimated and compressed down to sub-1.5 MB with baked 4K Normal and Roughness textures. Our assets are distributed via high-speed Indian edge CDN nodes, loading in under 200 milliseconds — faster than opening a standard multi-page PDF menu.",
    },
    {
        q: "What tabletop hardware and display options are available?",
        a: "We provide custom laser-engraved acrylic and brushed brass table stands embedded with NTAG213 NFC microchips and high-contrast QR codes, designed to match high-end dining table aesthetics.",
    },
    {
        q: "What happens when our kitchen introduces new seasonal dishes?",
        a: "You can add new 3D dishes anytime by simply sending us a 360-degree video of the plated dish. We reconstruct the 3D digital twin through our studio pipeline for a flat one-time fee of just ₹250 per dish without requiring on-site visits.",
    },
    {
        q: "What physical tabletop hardware do you provide?",
        a: "We supply weighted, water-resistant matte acrylic and brushed brass table stands embedded with NTAG213 NFC microchips and laser-engraved QR codes. They are durable, wipeable, and match high-end restaurant table aesthetics.",
    },
];

export function FaqHome() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
            <div className="max-w-4xl mx-auto flex flex-col gap-10">
                
                <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                        // RESTAURATEUR FIELD FAQ
                    </span>
                    <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                        Everything you need to know about <span className="italic text-studio-copper">on-site scanning & table tech.</span>
                    </h2>
                </div>

                <div className="flex flex-col border-t border-studio-hairline">
                    {FAQS.map((faq, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div key={i} className="border-b border-studio-hairline">
                                <button
                                    onClick={() => toggleFaq(i)}
                                    className="w-full py-5 text-left flex items-center justify-between gap-4 group focus:outline-none"
                                >
                                    <span className="font-mono text-sm sm:text-base font-semibold text-studio-cream group-hover:text-studio-copper transition-colors">
                                        {faq.q}
                                    </span>
                                    <ChevronDown
                                        className={cn(
                                            "w-4 h-4 text-studio-copper flex-shrink-0 transition-transform duration-200",
                                            isOpen && "rotate-180"
                                        )}
                                    />
                                </button>
                                {isOpen && (
                                    <div className="pb-5 font-sans text-xs sm:text-sm text-studio-oyster leading-relaxed">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
