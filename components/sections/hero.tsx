"use client";

import { motion } from "framer-motion";
import { Play, ArrowDown } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { StaggerContainer, StaggerItem } from "@/components/ui/motion";

export function Hero() {
    return (
        <Section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden p-0">
            {/* Background Image with Cinematic overlays */}
            <div className="absolute inset-0 w-full h-full">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/hero-bg.jpg')",
                    }}
                />
                <div className="absolute inset-0 cinematic-gradient" />
                <div className="absolute inset-0 noise-overlay" />
            </div>

            {/* Content */}
            <Container className="relative z-10 w-full px-4 sm:px-6 mt-16">
                <StaggerContainer staggerDelay={0.15} className="max-w-4xl mx-auto text-center flex flex-col items-center">
                    <StaggerItem>
                        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-bone mb-6 drop-shadow-xl max-w-3xl leading-tight">
                            The Future of Dining is Here.
                        </h1>
                    </StaggerItem>

                    <StaggerItem>
                        <p className="font-body-lg text-body-lg text-secondary mb-12 max-w-2xl mx-auto drop-shadow-md">
                            Experience the invisible technology that brings culinary artistry to life before the first bite.
                        </p>
                    </StaggerItem>

                    <StaggerItem className="flex flex-col sm:flex-row items-center gap-5 w-full max-w-[320px] sm:max-w-none justify-center z-20">
                        {/* Primary Button */}
                        <Link
                            href="/demo"
                            className="btn-mechanic font-ui-button text-ui-button uppercase tracking-widest bg-saffron text-midnight px-8 py-4 w-full sm:w-auto hover:bg-tertiary-fixed-dim transition-colors rounded-[4px] text-center"
                        >
                            Discover AR Dining
                        </Link>

                        {/* Secondary Button */}
                        <Link
                            href="/work"
                            className="btn-mechanic font-ui-button text-ui-button uppercase tracking-widest border border-bone text-bone px-8 py-4 w-full sm:w-auto hover:bg-bone/10 backdrop-blur-sm transition-colors rounded-[4px] flex items-center justify-center gap-2"
                        >
                            <Play className="h-4 w-4 text-bone fill-transparent" />
                            Watch the Experience
                        </Link>
                    </StaggerItem>
                </StaggerContainer>
            </Container>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: [0.3, 1, 0.3], y: [0, 8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-secondary/50 pointer-events-none"
            >
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-[10px]">Scroll</span>
                <ArrowDown className="h-4 w-4" />
            </motion.div>
        </Section>
    );
}
