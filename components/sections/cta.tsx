"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

export function Cta() {
    return (
        <Section className="relative py-24 md:py-40 overflow-hidden bg-background">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-plum/10" />
            <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-glow/30 blur-[100px] rounded-[100%] pointer-events-none" />

            <Container className="relative z-10">
                <div className="max-w-4xl mx-auto">
                    <FadeIn className="relative rounded-[40px] border border-white/10 bg-black/40 backdrop-blur-xl p-10 md:p-20 text-center overflow-hidden shadow-2xl">
                        {/* Glow inside card */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-gold/10 to-transparent pointer-events-none" />
                        
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/20 mb-8">
                                <Sparkles className="w-8 h-8 text-gold" />
                            </div>

                            <h2 className="mb-6 text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight text-foreground leading-[1.1]">
                                Step into the <br/>
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gold to-white">
                                    future of dining.
                                </span>
                            </h2>
                            
                            <p className="mb-10 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                Transform your static menu into a high-converting, immersive AR experience. No commitment, no sales pitch. Just a free consultation to show you what's possible.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
                                <Button variant="default" size="lg" className="h-14 px-10 text-lg rounded-full bg-gold text-black hover:bg-gold/90 transition-all shadow-[0_0_30px_rgba(218,165,32,0.3)] hover:shadow-[0_0_50px_rgba(218,165,32,0.5)] w-full sm:w-auto" asChild>
                                    <Link href="/contact">
                                        Let's talk
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Container>
        </Section>
    );
}
