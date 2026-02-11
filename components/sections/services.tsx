"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const services = [
    {
        number: "01",
        title: "Augmented Reality Menus",
        description: "Customers preview dishes in photorealistic 3D from their phone. No app downloads — just point, view, and decide.",
        highlights: ["No app download required", "Works on any smartphone", "Increases order confidence", "Higher average ticket size"],
    },
    {
        number: "02",
        title: "High-Performance Websites",
        description: "Fast-loading, conversion-focused websites. Every page scores 95+ on Lighthouse. Clean code, no templates.",
        highlights: ["95+ Lighthouse score", "Mobile-first responsive", "SEO-ready structure", "Custom design"],
    },
    {
        number: "03",
        title: "SEO & Speed Optimization",
        description: "We optimize site structure, metadata, Core Web Vitals, and local search to drive organic traffic that converts.",
        highlights: ["Local search optimization", "Core Web Vitals tuning", "Schema markup setup", "Monthly performance reports"],
    },
    {
        number: "04",
        title: "3D Product Visualization",
        description: "Interactive 3D models embedded directly into your website. Customers explore products from every angle.",
        highlights: ["Photorealistic rendering", "No plugins needed", "Lightweight WebGL models", "Cross-device compatible"],
    },
];

export function Services() {
    return (
        <Section className="pt-32 pb-16 md:pt-48 md:pb-20">
            <Container>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 md:mb-24 text-center"
                >
                    <h1 className="mb-4 text-4xl font-serif tracking-tight text-foreground sm:text-5xl md:text-6xl">
                        What we build
                    </h1>
                    <p className="max-w-xl mx-auto text-lg text-muted-foreground">
                        Four capabilities, one studio. Every detail engineered for performance.
                    </p>
                </motion.div>

                {/* Service rows */}
                <div className="space-y-0">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            viewport={{ once: true }}
                            className="grid md:grid-cols-[auto_1fr_1fr] gap-6 md:gap-12 py-10 border-b border-border/40 first:border-t"
                        >
                            {/* Number */}
                            <span className="text-xs font-mono text-gold/70 mt-1">
                                {service.number}
                            </span>

                            {/* Title + description */}
                            <div>
                                <h2 className="text-xl md:text-2xl font-medium text-foreground mb-3">
                                    {service.title}
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-sm max-w-md">
                                    {service.description}
                                </p>
                            </div>

                            {/* Highlights */}
                            <div className="md:pl-8">
                                <ul className="space-y-2">
                                    {service.highlights.map((highlight) => (
                                        <li key={highlight} className="text-sm text-muted-foreground flex items-center gap-2">
                                            <span className="w-1 h-1 rounded-full bg-muted-foreground/30 shrink-0" />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </div>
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
                    <p className="text-muted-foreground mb-6">Not sure what you need?</p>
                    <Button variant="default" size="lg" className="h-12 px-8 text-base rounded-full" asChild>
                        <Link href="/contact">
                            Get a free consultation
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </motion.div>
            </Container>
        </Section>
    );
}
