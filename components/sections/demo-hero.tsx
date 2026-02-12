"use client";

import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function DemoHero() {
    return (
        <Section className="relative pt-24 pb-16 md:pt-44 md:pb-32 overflow-hidden">
            {/* Animated background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-gold/5 blur-[80px] md:blur-[120px]" />
            </div>

            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mx-auto text-center relative"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-medium tracking-wide mb-6 md:mb-8"
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        Interactive Demos
                    </motion.div>

                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-foreground leading-[0.95] mb-6 md:mb-8">
                        See it in
                        <br />
                        action.
                    </h1>

                    <p className="max-w-lg mx-auto text-base md:text-xl text-muted-foreground leading-relaxed mb-8 md:mb-12 px-2 sm:px-0">
                        Explore live demos of our AR menus, 3D visualizations, and
                        high-performance restaurant websites.
                    </p>
                </motion.div>

                {/* Coming Soon Card */}
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="relative rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-8 md:p-16 text-center overflow-hidden">
                        {/* Subtle grid pattern */}
                        <div
                            className="absolute inset-0 opacity-[0.03]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                                backgroundSize: "40px 40px",
                            }}
                        />

                        <div className="relative">
                            <motion.div
                                animate={{
                                    scale: [1, 1.05, 1],
                                    opacity: [0.6, 1, 0.6],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gold/30 bg-gold/10 flex items-center justify-center mx-auto mb-6 md:mb-8"
                            >
                                <Play className="h-6 w-6 text-gold ml-0.5" />
                            </motion.div>

                            <h2 className="text-2xl md:text-3xl font-serif tracking-tight text-foreground mb-4">
                                Demos coming soon
                            </h2>

                            <p className="text-muted-foreground leading-relaxed max-w-md mx-auto mb-8">
                                We&apos;re preparing interactive demos for you to experience our
                                AR and 3D capabilities firsthand. Stay tuned.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Button
                                    variant="default"
                                    size="lg"
                                    className="h-14 sm:h-12 px-8 text-base rounded-full w-full sm:w-auto"
                                    asChild
                                >
                                    <Link href="/contact">Get notified</Link>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="lg"
                                    className="h-14 sm:h-12 px-8 text-base rounded-full active:bg-muted/50 w-full sm:w-auto"
                                    asChild
                                >
                                    <Link href="/work">View our work</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
