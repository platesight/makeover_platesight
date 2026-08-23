"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { getGuidePath, getGuidesByLocale } from "@/lib/seo/guides";

const guides = getGuidesByLocale("en");

export default function GuidesHubPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Growth Guides" }]} />
            <Section className="pt-8 pb-12 md:pt-12 md:pb-20">
                <Container>
                    {/* Animated Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-10 md:mb-20 text-center"
                    >
                        <h1 className="mb-3 md:mb-4 text-3xl font-serif tracking-tight text-foreground sm:text-4xl md:text-6xl">
                            Growth Guides
                        </h1>
                        <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
                            Actionable playbooks on AR menus, 3D content, and search visibility for restaurants.
                        </p>
                    </motion.div>

                    {/* Guide Cards */}
                    <div className="grid gap-4 md:gap-6 max-w-4xl mx-auto">
                        {guides.map((guide, index) => (
                            <motion.div
                                key={guide.slug}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                viewport={{ once: true }}
                            >
                                <Link
                                    href={getGuidePath("en", guide.slug)}
                                    className="group grid md:grid-cols-[auto_1fr] gap-4 md:gap-8 rounded-2xl p-[1px] bg-gradient-to-b from-border/60 via-border/20 to-transparent hover:from-gold/40 hover:via-gold/10 transition-all duration-300"
                                >
                                    <div className="rounded-2xl bg-card/60 backdrop-blur-sm p-5 md:p-7 flex items-start gap-4 md:gap-8 md:col-span-2">
                                        {/* Number */}
                                        <span className="text-xs font-mono text-gold/70 mt-1.5 shrink-0 hidden md:block">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <h2 className="text-xl md:text-2xl font-medium text-foreground mb-2 flex items-center gap-2">
                                                {guide.title}
                                                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                                            </h2>
                                            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3">
                                                {guide.description}
                                            </p>

                                            {/* Keyword pills */}
                                            <div className="flex flex-wrap gap-1.5">
                                                {guide.keywords.slice(0, 3).map((kw) => (
                                                    <span
                                                        key={kw}
                                                        className="inline-block text-[11px] px-2 py-0.5 rounded-full bg-gold/5 text-gold/70 border border-gold/10"
                                                    >
                                                        {kw}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="mt-16 text-center"
                    >
                        <p className="text-muted-foreground mb-6">Need help implementing any of this?</p>
                        <Button variant="default" size="lg" className="h-14 sm:h-12 px-8 text-base rounded-full w-full sm:w-auto" asChild>
                            <Link href="/contact">
                                Talk to PlateSight
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>
                </Container>
            </Section>
        </div>
    );
}
