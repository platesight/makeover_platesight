"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";

export function Cta() {
    const whatsappMsg = encodeURIComponent(
        "Hi! I'm interested in PlateSight AR menus for my restaurant. Can we set up a free demo?"
    );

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
                            <h2 className="mb-6 text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight text-foreground leading-[1.1]">
                                Your competition is still<br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gold to-white">
                                    using a PDF menu.
                                </span>
                            </h2>

                            <p className="mb-10 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                Every day you wait, a customer guesses what your food looks like — and orders the safe, cheaper option. Let's fix that. Free demo, no pressure, no commitment.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
                                {/* Primary: WhatsApp */}
                                <a
                                    href={`https://wa.me/918669483266?text=${whatsappMsg}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center justify-center gap-2 h-14 px-10 text-base rounded-full bg-gold text-black font-semibold hover:bg-gold/90 transition-all shadow-[0_0_30px_rgba(218,165,32,0.3)] hover:shadow-[0_0_50px_rgba(218,165,32,0.5)] w-full sm:w-auto"
                                >
                                    <MessageCircle className="h-5 w-5" />
                                    WhatsApp us now
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </a>

                                {/* Secondary: Contact form */}
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="h-14 px-10 text-base rounded-full border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20 w-full sm:w-auto"
                                    asChild
                                >
                                    <Link href="/contact">
                                        Or fill the form
                                    </Link>
                                </Button>
                            </div>

                            <p className="mt-6 text-xs text-muted-foreground/50">
                                Free demo · No sales pitch · We reply same day
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </Container>
        </Section>
    );
}
