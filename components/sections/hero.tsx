"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function Hero() {
    return (
        <Section className="relative pt-32 pb-20 md:pt-44 md:pb-32">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-foreground leading-[0.95] mb-8">
                        Menus that
                        <br />
                        feel real.
                    </h1>

                    <p className="max-w-lg mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
                        We build AR-powered websites that let your customers see dishes in 3D
                        before they order. Premium digital experiences for restaurants.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="default" size="lg" className="h-12 px-8 text-base rounded-full" asChild>
                            <Link href="/work">
                                See our work
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="lg" className="h-12 px-8 text-base rounded-full" asChild>
                            <Link href="/contact">Book a demo</Link>
                        </Button>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
