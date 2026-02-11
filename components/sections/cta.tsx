"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function Cta() {
    return (
        <Section className="py-24 md:py-32">
            <Container>
                <div className="border-t border-border/40 pt-16 md:pt-24">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="mb-6 text-3xl md:text-4xl font-serif tracking-tight text-foreground leading-tight">
                            Ready to start?
                        </h2>
                        <p className="mb-4 text-lg text-muted-foreground leading-relaxed">
                            Tell us about your restaurant. We&apos;ll show you how AR and a fast website can increase orders.
                        </p>
                        <p className="mb-10 text-sm text-muted-foreground/70">
                            No commitment. No sales pitch. Just a clear plan.
                        </p>
                        <Button variant="default" size="lg" className="h-12 px-8 text-base rounded-full" asChild>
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
