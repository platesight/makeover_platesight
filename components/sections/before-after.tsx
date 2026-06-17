"use client";

import Script from "next/script";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { Frown, Sparkles } from "lucide-react";

export function BeforeAfter() {
    return (
        <Section className="relative py-24 md:py-32 overflow-hidden border-y border-white/5">
            <Script
                type="module"
                src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
                strategy="lazyOnload"
            />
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
                        <div className="relative z-10 flex flex-col h-full min-h-[420px] justify-between">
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
                                        Missed upsell opportunities every single day
                                    </li>
                                </ul>
                            </div>

                            {/* Abstract boring menu mockup */}
                            <div className="mt-12 opacity-40 group-hover:opacity-20 transition-opacity space-y-3">
                                <div className="flex gap-3 items-center">
                                    <div className="h-3 bg-white/10 rounded w-1/3" />
                                    <div className="h-3 bg-white/10 rounded w-1/4" />
                                </div>
                                <div className="h-3 bg-white/10 rounded w-full" />
                                <div className="h-3 bg-white/10 rounded w-5/6" />
                                <div className="h-3 bg-white/10 rounded w-3/4" />
                                <div className="h-px bg-white/5 my-4" />
                                <div className="flex gap-3 items-center">
                                    <div className="h-3 bg-white/10 rounded w-1/2" />
                                    <div className="h-3 bg-white/10 rounded w-1/4" />
                                </div>
                                <div className="h-3 bg-white/10 rounded w-4/5" />
                            </div>
                        </div>
                    </FadeIn>

                    {/* The Future — real 3D model */}
                    <FadeIn delay={0.3} className="relative rounded-3xl p-8 md:p-12 border border-gold/30 bg-plum/20 backdrop-blur-md overflow-hidden group shadow-[0_0_50px_rgba(218,165,32,0.1)]">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-glow/30 to-transparent z-0" />
                        <div className="absolute right-0 bottom-0 w-64 h-64 bg-gold/20 blur-[100px] rounded-full z-0" />

                        <div className="relative z-10 flex flex-col h-full min-h-[420px] justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-medium">
                                    <Sparkles className="w-4 h-4" />
                                    PlateSight AR
                                </div>
                                <h3 className="text-3xl font-display mb-4 text-foreground">Immersive & Selling</h3>
                                <ul className="space-y-4 text-foreground/90">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        Photorealistic 3D — customers see every detail
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        Interactive — spin, zoom, inspect before ordering
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        Customers order more confidently — and more often
                                    </li>
                                </ul>
                            </div>

                            {/* Real 3D model instead of the placeholder circle */}
                            <div className="mt-8 flex flex-col items-center justify-center relative">
                                <div className="absolute inset-0 bg-gold/5 blur-[40px] rounded-full -z-10" />
                                <model-viewer
                                    src="/models/pasta8k.glb?v=3"
                                    auto-rotate
                                    camera-controls
                                    disable-zoom
                                    interaction-prompt="none"
                                    shadow-intensity="1.2"
                                    shadow-softness="0.8"
                                    exposure="1.0"
                                    environment-image="neutral"
                                    camera-orbit="30deg 70deg 105%"
                                    style={{ width: "100%", height: "220px" }}
                                />
                                <p className="text-xs text-gold/70 tracking-wide mt-2">
                                    Drag to spin · Your customers see this, live
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Container>
        </Section>
    );
}
