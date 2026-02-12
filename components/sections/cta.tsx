"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function Cta() {
    return (
        <Section className="py-16 md:py-32">
            <Container>
                <div className="border-t border-border/40 pt-12 md:pt-24">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="mb-4 md:mb-6 text-2xl md:text-4xl font-serif tracking-tight text-foreground leading-tight">
                            Ready to start?
                        </h2>
                        <p className="mb-3 md:mb-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                            Tell us about your restaurant. We&apos;ll show you how an AR menu website and immersive 3D experiences can increase orders and engagement.
                        </p>
                        <p className="mb-8 md:mb-10 text-sm text-muted-foreground/70">
                            No commitment. No sales pitch. Free consultation for restaurants across India.
                        </p>
                        <Button variant="default" size="lg" className="h-14 sm:h-12 px-8 text-base rounded-full w-full sm:w-auto" asChild>
                            <Link href="/contact">
                                Let&apos;s talk
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
