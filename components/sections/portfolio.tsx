"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const projects = [
    {
        title: "Terra",
        category: "AR Menu · Café",
        description: "A modern café featuring immersive 3D dish previews. Clean design, intuitive AR, and fast performance.",
        link: "https://terra.platesight.in",
        stats: [
            { label: "Lighthouse", value: "95+" },
            { label: "AR Objects", value: "3+" },
        ],
        tags: ["3D Visualization", "Speed Optimized", "Responsive"],
    },
    {
        title: "BrewBurg",
        category: "AR Menu · Restaurant",
        description: "A craft burger restaurant reimagined with AR menus. Scan, view burgers in 3D, and order with confidence.",
        link: "https://brewburg.platesight.in",
        stats: [
            { label: "Load Time", value: "<1s" },
            { label: "3D Models", value: "3+" },
        ],
        tags: ["AR Menu Scan", "3D Preview", "Mobile-First"],
    },
];

export function Portfolio() {
    return (
        <Section className="pt-24 pb-12 md:pt-48 md:pb-20">
            <Container>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 md:mb-24 text-center"
                >
                    <h1 className="mb-3 md:mb-4 text-3xl font-serif tracking-tight text-foreground sm:text-4xl md:text-6xl">
                        Selected work
                    </h1>
                    <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground">
                        Real projects. Real results.
                    </p>
                    <a
                        href="/pricing"
                        className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-gold hover:text-gold/80 transition-colors"
                    >
                        See our plans & pricing →
                    </a>
                </motion.div>

                {/* Project cards */}
                <div className="space-y-0">
                    {projects.map((project, index) => (
                        <motion.a
                            key={project.title}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group block py-8 md:py-14 px-3 md:px-4 border-b border-border/40 first:border-t transition-colors hover:bg-muted/30 active:bg-muted/40 rounded-lg"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
                                {/* Left */}
                                <div className="flex-1">
                                    <span className="text-xs font-medium text-gold/70 uppercase tracking-widest">
                                        {project.category}
                                    </span>

                                    <h2 className="text-2xl md:text-3xl font-medium text-foreground mt-2 mb-3 flex items-center gap-3">
                                        {project.title}
                                        <ArrowUpRight className="h-5 w-5 text-muted-foreground/30 transition-all duration-200 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </h2>

                                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base max-w-lg mb-5">
                                        {project.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs text-muted-foreground/60 border border-border/50 rounded-md px-2.5 py-1 min-h-[28px] inline-flex items-center"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Right stats */}
                                <div className="flex gap-8 md:gap-12 lg:pt-6 mt-4 lg:mt-0">
                                    {project.stats.map((stat) => (
                                        <div key={stat.label} className="text-center">
                                            <span className="text-2xl font-bold text-foreground block">
                                                {stat.value}
                                            </span>
                                            <span className="text-xs text-muted-foreground mt-1 block">
                                                {stat.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
