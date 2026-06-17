"use client";

import Script from "next/script";
import { motion } from "framer-motion";
import { Play, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

export function Hero() {
    return (
        <Section className="relative pt-24 pb-16 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[100dvh]">
            {/* Model viewer script */}
            <Script
                type="module"
                src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
                strategy="lazyOnload"
            />

            {/* --- Premium Cinematic Background System --- */}
            <div className="absolute inset-0 bg-[#060508] -z-20" />
            <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] sm:w-[600px] h-[50vh] sm:h-[600px] bg-purple-glow/20 rounded-full blur-[100px] -z-10 pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] sm:w-[500px] h-[40vh] sm:h-[500px] bg-gold/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)] -z-10 pointer-events-none" />
            <div
                className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none -z-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            <Container className="relative z-10 w-full px-4 sm:px-6">
                <StaggerContainer staggerDelay={0.15} className="max-w-5xl mx-auto text-center flex flex-col items-center">
                    <StaggerItem>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 md:mb-8 rounded-full border border-gold/20 bg-gold/[0.03] backdrop-blur-md shadow-[0_0_15px_rgba(255,184,0,0.05)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>
                            <span className="text-[10px] md:text-xs font-semibold text-gold uppercase tracking-[0.2em]">The Future of Dining</span>
                        </div>
                    </StaggerItem>

                    <StaggerItem>
                        <h1 className="text-[40px] sm:text-6xl md:text-8xl lg:text-9xl font-serif tracking-tight text-foreground leading-[1.05] md:leading-[0.95] mb-6 md:mb-8">
                            <span className="text-sm md:text-base font-sans block text-gold/80 mb-4 tracking-[0.3em] uppercase">3D & AR Menu Experiences</span>
                            Taste the<br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/75 drop-shadow-sm">
                                difference.
                            </span>
                        </h1>
                    </StaggerItem>

                    <StaggerItem>
                        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-2xl text-muted-foreground leading-relaxed mb-10 md:mb-12 px-2">
                            Immersive 3D menus. Augmented reality right on your table. No apps to download. Turn every dish into an irresistible visual experience.
                        </p>
                    </StaggerItem>

                    <StaggerItem className="flex flex-col sm:flex-row gap-3.5 sm:gap-5 justify-center items-center w-full max-w-[320px] sm:max-w-none mx-auto z-20">
                        {/* Primary CTA: Watch Demo */}
                        <Link
                            href="/demo"
                            className="group relative flex h-[56px] sm:h-[52px] w-full sm:w-auto items-center justify-center rounded-[16px] p-[1px] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <div className="absolute inset-0 rounded-[16px] bg-gradient-to-b from-white/15 via-white/5 to-[#a882ff]/20 group-hover:from-gold/40 group-hover:via-[#a882ff]/30 group-hover:to-gold/40 transition-colors duration-500" />
                            <div className="relative flex h-full w-full items-center justify-center gap-2.5 rounded-[15px] bg-[#08060A] px-8 backdrop-blur-xl transition-all duration-300 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-b from-[#a882ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-50" />
                                <Play className="relative z-10 h-[17px] w-[17px] text-gold fill-transparent group-hover:fill-gold/20 transition-all duration-300 group-hover:scale-110" />
                                <span className="relative z-10 text-[15px] font-semibold tracking-wide text-white/95 group-hover:text-white transition-colors">
                                    Watch Demo
                                </span>
                            </div>
                            <div className="absolute inset-0 -z-10 rounded-[16px] bg-gradient-to-r from-[#a882ff] to-[#daa520] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
                        </Link>

                        {/* Secondary CTA: WhatsApp */}
                        <a
                            href="https://wa.me/918669483266?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20PlateSight%20AR%20menus%20for%20my%20restaurant."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex h-[56px] sm:h-[52px] w-full sm:w-auto items-center justify-center rounded-[16px] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <div className="absolute inset-0 rounded-[16px] border border-white/10 bg-white/[0.03] backdrop-blur-lg group-hover:bg-white/[0.06] group-hover:border-white/15 transition-colors duration-300" />
                            <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span className="relative z-10 px-8 flex items-center gap-2 text-[15px] font-medium tracking-wide text-white/80 group-hover:text-white transition-colors duration-300">
                                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                                WhatsApp Us
                            </span>
                        </a>
                    </StaggerItem>
                </StaggerContainer>
            </Container>

            {/* Hero 3D Model — The actual product experience */}
            <FadeIn delay={0.7} duration={1.2} y={40} className="w-full max-w-lg mx-auto mt-16 md:mt-20 px-4 sm:px-6 relative z-10">
                <div className="relative flex flex-col items-center">
                    {/* Ambient glow under the model */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[70%] h-24 bg-gold/15 blur-[60px] -z-10 rounded-full pointer-events-none" />
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[50%] h-16 bg-purple-glow/20 blur-[40px] -z-10 rounded-full pointer-events-none" />

                    <motion.div
                        className="w-full"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        <model-viewer
                            src="/models/pasta8k.glb?v=3"
                            auto-rotate
                            camera-controls
                            disable-zoom
                            interaction-prompt="none"
                            shadow-intensity="1.5"
                            shadow-softness="0.8"
                            exposure="1.0"
                            environment-image="neutral"
                            camera-orbit="30deg 70deg 105%"
                            style={{ width: "100%", height: "340px" }}
                        />
                    </motion.div>

                    {/* Drag hint */}
                    <div className="flex items-center gap-2 mt-3 text-[11px] text-muted-foreground/60 tracking-wide">
                        <span className="w-1 h-1 rounded-full bg-gold/60 animate-pulse" />
                        <span>Drag to spin · This is what your customers see</span>
                    </div>
                </div>
            </FadeIn>
        </Section>
    );
}
