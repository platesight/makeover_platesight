import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { GuideJsonLd } from "@/components/seo/guide-json-ld";
import {
    getGuide,
    getGuidePath,
    getGuidesByLocale,
    getRelatedGuides,
} from "@/lib/seo/guides";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    return getGuidesByLocale("en").map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const guide = getGuide("en", slug);

    if (!guide) {
        return {
            title: "Guide Not Found",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const canonicalPath = getGuidePath("en", slug);

    return {
        title: guide.title,
        description: guide.description,
        keywords: guide.keywords,
        openGraph: {
            type: "article",
            title: guide.title,
            description: guide.description,
            url: canonicalPath,
        },
        twitter: {
            card: "summary_large_image",
            title: guide.title,
            description: guide.description,
        },
        alternates: {
            canonical: canonicalPath,
            languages: {
                "en-IN": canonicalPath,
            },
        },
    };
}

export default async function GuidePage({ params }: PageProps) {
    const { slug } = await params;
    const guide = getGuide("en", slug);

    if (!guide) {
        notFound();
    }

    const relatedGuides = getRelatedGuides("en", guide.relatedSlugs);
    const guidePath = getGuidePath("en", slug);

    return (
        <>
            <WebPageJsonLd
                name={guide.title}
                description={guide.description}
                path={guidePath}
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Guides", path: "/guides" },
                    { name: guide.title, path: guidePath },
                ]}
            />
            <GuideJsonLd guide={guide} path={guidePath} inLanguage="en-IN" />

            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container className="max-w-4xl">
                    {/* Header */}
                    <div className="mb-10 md:mb-14">
                        <Link
                            href="/guides"
                            className="inline-flex items-center text-sm text-muted-foreground hover:text-gold transition-colors"
                        >
                            {"<- Back to all guides"}
                        </Link>
                        <h1 className="mt-4 text-3xl md:text-5xl font-serif tracking-tight leading-tight">
                            {guide.title}
                        </h1>
                        <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                            {guide.description}
                        </p>
                        <p className="mt-3 text-sm text-muted-foreground/70">
                            Updated: {guide.updatedAt}
                        </p>
                    </div>

                    {/* Body Sections */}
                    <div className="space-y-10 md:space-y-14">
                        {guide.bodySections.map((section, index) => (
                            <article
                                key={section.heading}
                                className="border-b border-border/40 pb-8 md:pb-10 last:border-0"
                            >
                                <div className="flex items-start gap-4 md:gap-6 mb-4">
                                    {/* Section number */}
                                    <span className="text-xs font-mono text-gold/60 mt-1.5 shrink-0 hidden md:block">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <h2 className="text-xl md:text-2xl font-medium">{section.heading}</h2>
                                </div>
                                <div className="space-y-3 md:pl-10">
                                    {section.paragraphs.map((paragraph) => (
                                        <p
                                            key={paragraph}
                                            className="text-sm md:text-base text-muted-foreground leading-relaxed"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                                {section.bullets && section.bullets.length > 0 ? (
                                    <ul className="mt-4 space-y-2 md:pl-10">
                                        {section.bullets.map((bullet) => (
                                            <li
                                                key={bullet}
                                                className="text-sm md:text-base text-muted-foreground flex items-start gap-2"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold/40 shrink-0" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}
                            </article>
                        ))}
                    </div>

                    {/* FAQ Section */}
                    <div className="mt-10 md:mt-14 rounded-2xl p-[1px] bg-gradient-to-b from-border/60 via-border/20 to-transparent">
                        <div className="rounded-2xl bg-card/60 backdrop-blur-sm p-6 md:p-8">
                            <h2 className="text-xl md:text-2xl font-medium mb-6">Frequently Asked Questions</h2>
                            <div className="space-y-6">
                                {guide.faq.map((item) => (
                                    <div key={item.question} className="border-b border-border/30 pb-5 last:border-0 last:pb-0">
                                        <h3 className="text-base font-medium text-foreground mb-2">{item.question}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Related Guides */}
                    {relatedGuides.length > 0 ? (
                        <div className="mt-10 md:mt-14">
                            <h2 className="text-lg font-medium mb-4">Related guides</h2>
                            <div className="grid gap-3 md:grid-cols-2">
                                {relatedGuides.map((item) => (
                                    <Link
                                        key={item.slug}
                                        href={getGuidePath("en", item.slug)}
                                        className="group rounded-2xl p-[1px] bg-gradient-to-b from-border/50 via-border/15 to-transparent hover:from-gold/30 hover:via-gold/10 transition-all duration-300"
                                    >
                                        <div className="rounded-2xl bg-card/50 backdrop-blur-sm p-4">
                                            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                                {item.title}
                                                <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {/* CTA */}
                    <div className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-3">
                        <Button asChild className="rounded-full" size="lg">
                            <Link href="/contact">
                                Get a free consultation
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="rounded-full" size="lg">
                            <Link href="/pricing">View pricing</Link>
                        </Button>
                    </div>
                </Container>
            </Section>
        </>
    );
}
