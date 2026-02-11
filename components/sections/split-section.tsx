"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const features = [
    {
        title: "AR Menus",
        desc: "Point your camera, see the dish. No app needed.",
    },
    {
        title: "Performance",
        desc: "Sub-second load times. 95+ Lighthouse scores.",
    },
    {
        title: "SEO Ready",
        desc: "Built to rank for local search.",
    },
    {
        title: "3D Assets",
        desc: "Production-grade models on any device.",
    },
];

export function SplitSection() {
    return (
        <Section className="py-24 md:py-32">
            <Container>
                <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
                    {/* Left: Content */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground leading-tight mb-6">
                            Built for growth
                            <br />
                            and speed.
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                            Most restaurant websites are static brochures. We build engines
                            that convert traffic into covers.
                        </p>

                        <div className="space-y-6 mb-10">
                            {features.map((f) => (
                                <div key={f.title} className="border-l-2 border-gold/40 pl-4">
                                    <p className="text-sm font-medium text-foreground mb-0.5">{f.title}</p>
                                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                                </div>
                            ))}
                        </div>

                        <Link href="/services" className="text-sm font-medium text-foreground inline-flex items-center hover:opacity-70 transition-opacity">
                            Explore services
                            <ArrowRight className="ml-1 w-4 h-4" />
                        </Link>
                    </div>

                    {/* Right: Large stat */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex flex-col justify-center items-center md:items-start rounded-2xl bg-card border border-border p-12 md:p-16"
                    >
                        <span className="text-7xl md:text-8xl font-serif font-bold text-foreground leading-none mb-4">
                            95+
                        </span>
                        <span className="text-sm text-muted-foreground font-medium uppercase tracking-widest">
                            Lighthouse Score
                        </span>
                        <span className="text-sm text-muted-foreground mt-2">
                            Every site we ship.
                        </span>
                    </motion.div>
                </div>
            </Container>
        </Section>
    );
}
