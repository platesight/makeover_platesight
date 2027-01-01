import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { GuideJsonLd } from "@/components/seo/guide-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import {
    getGuide,
    getGuidePath,
    getGuidesByLocale,
    getRelatedGuides,
} from "@/lib/seo/guides";
import { FOUNDERS, buildPageMetadata } from "@/lib/seo/site";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
    return getGuidesByLocale("en").map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const guide = getGuide("en", slug);

    if (!guide) {
        return {
            title: "Guide Not Found",
            robots: { index: false, follow: false },
        };
    }

    const canonicalPath = getGuidePath("en", slug);
    return buildPageMetadata({
        title: guide.seoTitle ?? guide.title,
        description: guide.metaDescription ?? guide.description,
        path: canonicalPath,
        keywords: guide.keywords,
        type: "article",
        ogImageAlt: `${guide.seoTitle ?? guide.title} by PlateSight`,
        publishedTime: guide.updatedAt,
        modifiedTime: guide.updatedAt,
        authors: FOUNDERS.map((founder) => founder.profileUrl),
    });
}

export default async function GuidePage({ params }: PageProps) {
    const { slug } = await params;
    const guide = getGuide("en", slug);

    if (!guide) {
        notFound();
    }

    const relatedGuides = getRelatedGuides("en", guide.relatedSlugs);
    const guidePath = getGuidePath("en", slug);
    const isWasteGuide = guide.category === "ai-waste-management";

    return (
        <>
            <WebPageJsonLd
                name={guide.title}
                description={guide.metaDescription ?? guide.description}
                path={guidePath}
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Guides", path: "/guides" },
                    { name: guide.seoTitle ?? guide.title, path: guidePath },
                ]}
            />
            <GuideJsonLd guide={guide} path={guidePath} inLanguage="en-IN" />

            <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-3xl mx-auto space-y-12">
                    <div className="space-y-4">
                        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#4E564E]">
                            <Link href="/" className="hover:text-[#8A612B] transition-colors">
                                Home
                            </Link>
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            <Link href="/guides" className="hover:text-[#8A612B] transition-colors">
                                Guides
                            </Link>
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="text-[#1C241E] font-medium">
                                {guide.seoTitle ?? guide.title}
                            </span>
                        </nav>

                        <Link
                            href="/guides"
                            className="min-h-[40px] inline-flex items-center gap-2 text-sm text-[#4E564E] hover:text-[#8A612B] transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            <span>Back to all guides</span>
                        </Link>
                        <h1 className="font-serif font-medium text-3xl sm:text-5xl leading-[1.08] text-[#1C241E]">
                            {guide.title}
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            {guide.description}
                        </p>
                        <p className="text-xs text-[#4E564E]">Updated: {guide.updatedAt}</p>
                    </div>

                    <div className="divide-y divide-[#1C241E]/12 border-y border-[#1C241E]/12">
                        {guide.bodySections.map((section) => (
                            <article key={section.heading} className="py-8 space-y-4">
                                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C241E]">
                                    {section.heading}
                                </h2>
                                {section.paragraphs.map((p) => (
                                    <p key={p} className="text-sm sm:text-base text-[#4E564E] leading-relaxed">
                                        {p}
                                    </p>
                                ))}
                                {section.bullets && section.bullets.length > 0 && (
                                    <ul className="space-y-2 pt-1">
                                        {section.bullets.map((bullet) => (
                                            <li key={bullet} className="text-sm sm:text-base text-[#1C241E] flex items-start gap-2.5">
                                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8A612B] shrink-0" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </article>
                        ))}
                    </div>

                    <div className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 sm:p-8 space-y-6">
                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C241E]">
                            Frequently asked questions
                        </h2>
                        <div className="divide-y divide-[#1C241E]/10">
                            {guide.faq.map((item) => (
                                <div key={item.question} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                                    <h3 className="text-base font-semibold text-[#1C241E]">{item.question}</h3>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">{item.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {relatedGuides.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="text-lg font-semibold text-[#1C241E]">Related guides</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {relatedGuides.map((item) => (
                                    <Link
                                        key={item.slug}
                                        href={getGuidePath("en", item.slug)}
                                        className="rounded-2xl bg-[#ECE5D8] border border-[#1C241E]/10 p-4 flex items-center justify-between gap-3 hover:border-[#8A612B]/50 transition-colors"
                                    >
                                        <span className="text-sm font-medium text-[#1C241E]">{item.title}</span>
                                        <ArrowUpRight className="h-4 w-4 text-[#8A612B] shrink-0" aria-hidden="true" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Context-aware product CTAs matching guide topic */}
                    <div className="rounded-[24px] bg-[#ECE5D8]/70 border border-[#1C241E]/10 p-6 space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">
                            {isWasteGuide
                                ? "PlateSight AI Waste Management"
                                : "PlateSight Interactive 3D & AR Menu"}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {isWasteGuide ? (
                                <>
                                    <Link
                                        href="/ai-waste-management"
                                        className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                                    >
                                        <span>Explore food-waste analytics</span>
                                        <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                    </Link>
                                    <Link
                                        href="/tools/food-waste-calculator"
                                        className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                    >
                                        Food waste cost calculator
                                    </Link>
                                    <Link
                                        href="/contact?topic=pilot"
                                        className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                    >
                                        Discuss a hospitality pilot
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/ar-menu-for-restaurants"
                                        className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                                    >
                                        <span>Explore AR menus</span>
                                        <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                    </Link>
                                    <Link
                                        href="/product"
                                        className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                    >
                                        Explore the interactive demo
                                    </Link>
                                    <Link
                                        href="/contact?topic=sample-menu"
                                        className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                    >
                                        Discuss a sample menu
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
