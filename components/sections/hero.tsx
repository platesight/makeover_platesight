"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem, ParallaxOrb } from "@/components/ui/motion";

export function Hero() {
    return (
        <Section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[95vh]">
            <ParallaxOrb className="w-[600px] h-[600px] bg-purple-glow/40 top-[-10%] left-[-10%]" speed={0.2} />
            <ParallaxOrb className="w-[800px] h-[800px] bg-gold/10 bottom-[-20%] right-[-10%]" speed={0.4} />

            <Container className="relative z-10 w-full">
                <StaggerContainer staggerDelay={0.15} className="max-w-5xl mx-auto text-center flex flex-col items-center">
                    <StaggerItem>
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
                            <span className="text-xs font-medium text-gold uppercase tracking-wider">The Future of Dining</span>
                        </div>
                    </StaggerItem>

                    <StaggerItem>
                        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-serif tracking-tight text-foreground leading-[0.9] mb-8">
                            Taste the<br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                                difference.
                            </span>
                        </h1>
                    </StaggerItem>

                    <StaggerItem>
                        <p className="max-w-2xl mx-auto text-lg md:text-2xl text-muted-foreground leading-relaxed mb-10 px-4">
                            Immersive 3D menus. Augmented reality right on your table. No apps to download. Turn every dish into an irresistible visual experience.
                        </p>
                    </StaggerItem>

                    <StaggerItem className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full px-4 sm:px-0 z-20">
                        <Button variant="default" size="lg" className="h-14 px-8 text-lg rounded-full bg-foreground text-background hover:bg-foreground/90 w-full sm:w-auto" asChild>
                            <Link href="/contact">Build my AR Menu</Link>
                        </Button>
                        <Button variant="ghost" size="lg" className="h-14 px-8 text-lg rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-foreground hover:bg-white/10 w-full sm:w-auto group transition-all duration-300" asChild>
                            <Link href="/demo">
                                <Play className="mr-2 h-4 w-4 text-gold group-hover:scale-110 transition-transform" />
                                Watch Demo
                            </Link>
                        </Button>
                    </StaggerItem>
                </StaggerContainer>
            </Container>

            <FadeIn delay={0.6} duration={1.2} y={100} className="w-full max-w-6xl mx-auto mt-16 md:mt-24 px-4 relative z-10 perspective-1000">
                <motion.div 
                    className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl md:rounded-[40px] overflow-hidden shadow-2xl border border-white/10"
                    whileHover={{ scale: 1.02, rotateX: 2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
                    <Image
                        src="/images/hero-mockup.png"
                        alt="PlateSight AR Burger Experience"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </motion.div>
                
                {/* Glow under the image */}
                <div className="absolute left-1/2 -bottom-20 -translate-x-1/2 w-3/4 h-40 bg-purple-glow/50 blur-[100px] -z-10 pointer-events-none" />
            </FadeIn>
        </Section>
    );
}
