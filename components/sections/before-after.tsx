"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { Frown, Sparkles } from "lucide-react";

export function BeforeAfter() {
    return (
        <Section className="relative py-24 md:py-32 overflow-hidden border-y border-white/5">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <FadeIn>
                        <h2 className="text-4xl md:text-6xl font-serif mb-6 text-foreground">
                            The era of the <span className="text-muted-foreground line-through">PDF menu</span> is over.
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Stop forcing your customers to zoom in on blurry text or guess what their food looks like.
                        </p>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative">
                    {/* The Past */}
                    <FadeIn delay={0.1} className="relative rounded-3xl p-8 md:p-12 border border-white/5 bg-white/5 backdrop-blur-sm overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40 z-0" />
                        <div className="relative z-10 flex flex-col h-full min-h-[400px] justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-white/5 border border-white/10 text-muted-foreground text-sm">
                                    <Frown className="w-4 h-4" />
                                    The Old Way
                                </div>
                                <h3 className="text-3xl font-display mb-4 text-muted-foreground">Static & Boring</h3>
                                <ul className="space-y-4 text-muted-foreground/70">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-destructive/50" />
                                        Customers guess what dishes look like
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-destructive/50" />
                                        Text-heavy, unappetizing PDFs
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-destructive/50" />
                                        Missed upsell opportunities
                                    </li>
                                </ul>
                            </div>
                            
                            {/* Abstract representation of boring menu */}
                            <div className="mt-12 opacity-50 group-hover:opacity-30 transition-opacity">
                                <div className="w-full h-4 bg-white/10 rounded mb-3 w-3/4" />
                                <div className="w-full h-4 bg-white/10 rounded mb-3 w-full" />
                                <div className="w-full h-4 bg-white/10 rounded mb-8 w-5/6" />
                                <div className="w-full h-4 bg-white/10 rounded mb-3 w-1/2" />
                            </div>
                        </div>
                    </FadeIn>

                    {/* The Future */}
                    <FadeIn delay={0.3} className="relative rounded-3xl p-8 md:p-12 border border-gold/30 bg-plum/20 backdrop-blur-md overflow-hidden group shadow-[0_0_50px_rgba(218,165,32,0.1)]">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-glow/30 to-transparent z-0" />
                        <div className="absolute right-0 bottom-0 w-64 h-64 bg-gold/20 blur-[100px] rounded-full z-0" />
                        
                        <div className="relative z-10 flex flex-col h-full min-h-[400px] justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-medium">
                                    <Sparkles className="w-4 h-4" />
                                    PlateSight AR
                                </div>
                                <h3 className="text-3xl font-display mb-4 text-foreground">Immersive & Selling</h3>
                                <ul className="space-y-4 text-foreground/90">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        Photorealistic 3D visualization
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        Interactive ordering experience
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        Proven 30% increase in order value
                                    </li>
                                </ul>
                            </div>

                            {/* Abstract representation of 3D AR */}
                            <div className="mt-12 flex justify-center items-center">
                                <motion.div 
                                    className="w-32 h-32 rounded-full border border-gold/50 flex items-center justify-center relative"
                                    animate={{ 
                                        rotateY: 360,
                                        rotateX: [0, 10, -10, 0]
                                    }}
                                    transition={{
                                        duration: 8,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                >
                                    <div className="absolute inset-0 rounded-full border border-gold/20 scale-110" />
                                    <div className="absolute inset-0 rounded-full border border-gold/10 scale-125" />
                                    <span className="text-gold font-bold tracking-widest text-sm">3D AR</span>
                                </motion.div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Container>
        </Section>
    );
}
