import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/components/seo/faq-json-ld";

interface FaqSectionProps {
    eyebrow?: string;
    heading: string;
    intro?: string;
    items: FaqEntry[];
    tone?: "light" | "travertine";
    id?: string;
}

/**
 * Renders question-and-answer pairs directly in SSR HTML using semantic
 * <details>/<summary> elements so search engines, AI crawlers, and visitors
 * inspect identical visible copy paired 1:1 with FaqJsonLd.
 */
export function FaqSection({
    eyebrow = "Frequently asked questions",
    heading,
    intro,
    items,
    tone = "light",
    id = "faq",
}: FaqSectionProps) {
    if (items.length === 0) return null;

    const sectionBg =
        tone === "travertine"
            ? "bg-[#ECE5D8] border-t border-[#1C241E]/10"
            : "bg-[#F6F2EB] border-t border-[#1C241E]/10";
    const cardBg = tone === "travertine" ? "bg-[#F6F2EB]" : "bg-[#ECE5D8]/70";

    return (
        <section
            id={id}
            aria-labelledby={`${id}-heading`}
            className={`${sectionBg} text-[#1C241E] py-16 sm:py-20 px-4 sm:px-6 lg:px-10`}
        >
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="space-y-3 max-w-3xl">
                    <p className="text-sm font-medium text-[#8A612B]">{eyebrow}</p>
                    <h2
                        id={`${id}-heading`}
                        className="font-serif font-medium text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E] text-balance"
                    >
                        {heading}
                    </h2>
                    {intro ? (
                        <p className="text-base text-[#4E564E] leading-relaxed">{intro}</p>
                    ) : null}
                </div>

                <div className="space-y-3">
                    {items.map((item, idx) => (
                        <details
                            key={item.question}
                            open={idx < 2}
                            className={`group rounded-[20px] ${cardBg} border border-[#1C241E]/10 px-5 sm:px-6 py-4 transition-colors open:border-[#8A612B]/40`}
                        >
                            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base sm:text-lg font-medium text-[#1C241E] select-none min-h-[32px]">
                                <span>{item.question}</span>
                                <ChevronDown
                                    className="h-4 w-4 text-[#8A612B] shrink-0 transition-transform duration-200 group-open:rotate-180"
                                    aria-hidden="true"
                                />
                            </summary>
                            <p className="pt-3 text-sm sm:text-base text-[#4E564E] leading-relaxed border-t border-[#1C241E]/8 mt-3">
                                {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
