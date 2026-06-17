"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import Image from "next/image";

const projects = [
    {
        title: "PlateSight Demo Portal",
        category: "AR Menu Showcase",
        description:
            "Our primary live demo site highlighting interactive dining. Let your customers experience fluid 3D dish previews and augmented reality right on their table.",
        link: "https://demo.platesight.in",
        image: "/images/portfolio-demo.png",
        stats: [
            { label: "AR Ready", value: "Yes" },
            { label: "Interactions", value: "Smooth" },
        ],
        tags: ["3D Catalog", "NFC Enabled", "Conversion Optimized"],
    },
];

export function Portfolio() {
    return (
        <Section className="pt-24 pb-12 md:pt-48 md:pb-20">
            <Container>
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
                        Real live projects. Interactive dining experiences built for high performance.
                    </p>
                </motion.div>

                <div className="space-y-16 md:space-y-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-8 px-4 border-b border-border/40 pb-16 last:border-b-0"
                        >
                            {/* Text Content */}
                            <div className="lg:col-span-5 space-y-6">
                                <div>
                                    <span className="text-xs font-semibold text-gold tracking-widest uppercase">
                                        {project.category}
                                    </span>
                                    <h2 className="text-2xl md:text-4xl font-serif text-foreground mt-2 mb-3">
                                        {project.title}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex gap-8 py-2 border-y border-white/5">
                                    {project.stats.map((stat) => (
                                        <div key={stat.label}>
                                            <span className="text-xl md:text-2xl font-bold text-foreground block">
                                                {stat.value}
                                            </span>
                                            <span className="text-xs text-muted-foreground uppercase tracking-wider">
                                                {stat.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs text-muted-foreground/60 border border-border/50 rounded-md px-2.5 py-1"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-white transition-colors duration-200 group/link pt-2"
                                >
                                    <span>Visit Live Website</span>
                                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                </a>
                            </div>

                            {/* Screenshot Mockup Container */}
                            <div className="lg:col-span-7">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block group-hover:-translate-y-1 transition-transform duration-300"
                                >
                                    {/* Browser frame */}
                                    <div className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                                        {/* Browser header */}
                                        <div className="bg-[#121212] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                                            <div className="flex gap-1.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                                            </div>
                                            <div className="bg-white/5 rounded-md px-3 py-1 text-[10px] text-muted-foreground/80 font-mono w-1/2 text-center truncate">
                                                {project.link.replace("https://", "")}
                                            </div>
                                            <div className="w-10" />
                                        </div>
                                        {/* Screenshot Image wrapper */}
                                        <div className="relative aspect-[16/10] overflow-hidden bg-black flex items-center justify-center">
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover object-top opacity-90 transition-transform duration-500 group-hover:scale-105"
                                                sizes="(max-w-768px) 100vw, 800px"
                                                priority={index === 0}
                                            />
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
