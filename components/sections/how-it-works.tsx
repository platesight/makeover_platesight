"use client";

import { useRef } from "react";
import Script from "next/script";
import { motion, useScroll, useTransform } from "framer-motion";
import { Smartphone, ScanLine, Box, Utensils } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

const steps = [
    {
        icon: ScanLine,
        title: "Scan the QR",
        description: "Customers scan a sleek code on their table. No apps to download, no accounts to create.",
    },
    {
        icon: Smartphone,
        title: "Camera Opens",
        description: "Instant access to your digital menu right through their native smartphone browser.",
    },
    {
        icon: Box,
        title: "See it in AR",
        description: "Photorealistic 3D dishes appear hovering over the table. They can spin, scale, and inspect the food.",
    },
    {
        icon: Utensils,
        title: "Order Confidently",
        description: "What they see is exactly what they get. Upsell side dishes visually and increase average order value.",
    },
];

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    return (
        <Section className="relative py-24 md:py-40 bg-background/50 overflow-hidden" id="how-it-works">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                    
                    {/* Sticky Left Content */}
                    <div className="relative z-10" ref={containerRef}>
                        <div className="lg:sticky lg:top-40">
                            <FadeIn>
                                <h2 className="text-4xl md:text-6xl font-serif mb-6 text-foreground">
                                    Magic happens in <br />
                                    <span className="text-gold">seconds.</span>
                                </h2>
                                <p className="text-lg text-muted-foreground mb-12 max-w-md">
                                    We've engineered a frictionless experience designed to wow your customers the moment they sit down.
                                </p>
                            </FadeIn>

                            <StaggerContainer className="space-y-12">
                                {steps.map((step, index) => (
                                    <StaggerItem key={index} className="flex gap-6 group">
                                        <div className="relative">
                                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative z-10 group-hover:border-gold/50 group-hover:bg-gold/10 transition-colors duration-500">
                                                <step.icon className="w-6 h-6 text-foreground group-hover:text-gold transition-colors duration-500" />
                                            </div>
                                            {index !== steps.length - 1 && (
                                                <div className="absolute top-12 bottom-[-48px] left-1/2 w-px bg-gradient-to-b from-white/10 to-transparent -translate-x-1/2" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-display font-medium text-foreground mb-2 group-hover:text-gold transition-colors duration-500">
                                                {step.title}
                                            </h3>
                                            <p className="text-muted-foreground text-base leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </div>
                    </div>

                    {/* Right Side Visuals */}
                    <FadeIn delay={0.3} className="relative h-[400px] lg:h-[800px] rounded-3xl overflow-hidden border border-white/10 bg-black/50 shadow-2xl flex items-center justify-center group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-glow/20 via-transparent to-gold/10" />
                        
                        {/* Abstract visual representation of the process */}
                        <div className="relative w-full h-full flex items-center justify-center">
                            <motion.div 
                                className="w-[300px] h-[600px] rounded-[40px] border-[8px] border-white/10 bg-black/80 shadow-[0_0_100px_rgba(138,43,226,0.2)] flex flex-col items-center justify-center overflow-hidden relative"
                                style={{
                                    rotateY: useTransform(scrollYProgress, [0, 1], [20, -20]),
                                    rotateX: useTransform(scrollYProgress, [0, 1], [10, -10]),
                                    perspective: 1000
                                }}
                            >
                                <motion.div 
                                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent opacity-0"
                                    style={{
                                        opacity: useTransform(scrollYProgress, [0.3, 0.6, 0.9], [0, 1, 0])
                                    }}
                                />
                                <Script
                                    type="module"
                                    src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
                                    strategy="lazyOnload"
                                />
                                <motion.div
                                    style={{
                                        scale: useTransform(scrollYProgress, [0, 0.3, 0.5, 0.8], [0.8, 1, 1.2, 1]),
                                        opacity: useTransform(scrollYProgress, [0, 0.3, 0.5, 0.8], [0.5, 1, 1, 0.5])
                                    }}
                                    className="relative w-full h-full flex flex-col items-center justify-center"
                                >
                                    <div className="relative w-64 h-64 mt-20">
                                        {/* Table Edge Illusion */}
                                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-72 h-16 bg-gradient-to-b from-white/5 to-transparent rounded-[100%] blur-[2px] pointer-events-none -z-10 shadow-[0_-2px_10px_rgba(255,255,255,0.02)] border-t border-white/10" />
                                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/60 blur-xl rounded-[100%] pointer-events-none -z-10" />
                                        
                                        <model-viewer
                                            src="/models/pasta8k.glb?v=3"
                                            auto-rotate
                                            camera-controls
                                            disable-zoom
                                            interaction-prompt="none"
                                            shadow-intensity="1.5"
                                            shadow-softness="0.8"
                                            exposure="0.9"
                                            environment-image="neutral"
                                            camera-orbit="45deg 65deg 105%"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))"
                                            }}
                                        />
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </FadeIn>
                </div>
            </Container>
        </Section>
    );
}
