import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { getGuidePath, getGuidesByLocale } from "@/lib/seo/guides";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "Guides: 3D Menus & Waste Analytics",
    description:
        "Practical guides on browser 3D and AR restaurant menus, AI food-waste analytics for hotels, QR vs. AR menus, and hospitality SEO.",
    path: "/guides",
    keywords: [
        "3D restaurant menu guides",
        "AR menu guides India",
        "hotel food waste management guide",
        "restaurant SEO checklist",
    ],
    ogImageAlt: "PlateSight Hospitality Guides: 3D Menus, AR Dining, and Hotel Waste Analytics",
});

export default function GuidesHubPage() {
    const guides = getGuidesByLocale("en");

    return (
        <>
            <WebPageJsonLd
                name="Guides"
                description="Practical guides on browser 3D and AR restaurant menus, AI food-waste analytics for hotels, QR vs. AR menus, and hospitality SEO."
                path="/guides"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Guides", path: "/guides" },
                ]}
            />
            <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Guides</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Practical notes on 3D menus, WebAR, and hospitality web search.
                        </h1>
                    </div>

                    <div className="divide-y divide-[#1C241E]/12 border-y border-[#1C241E]/12">
                        {guides.map((guide, index) => (
                            <Link
                                key={guide.slug}
                                href={getGuidePath("en", guide.slug)}
                                className="group py-7 flex items-start justify-between gap-6 hover:bg-[#ECE5D8]/60 px-3 rounded-xl transition-colors"
                            >
                                <div className="flex items-start gap-5 min-w-0">
                                    <span className="font-serif text-2xl text-[#8A612B] tabular-nums shrink-0 pt-0.5">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <div className="space-y-2 min-w-0">
                                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C241E] group-hover:text-[#8A612B] transition-colors">
                                            {guide.title}
                                        </h2>
                                        <p className="text-sm sm:text-base text-[#4E564E] leading-relaxed">
                                            {guide.description}
                                        </p>
                                    </div>
                                </div>
                                <ArrowUpRight className="h-5 w-5 text-[#8A612B] shrink-0 mt-1" aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
