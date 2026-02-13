"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function Hero() {
    return (
        <Section className="relative pt-24 pb-16 md:pt-44 md:pb-32 overflow-hidden">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-foreground leading-[0.95] mb-6 md:mb-8">
                        AR Menus & 3D
                        <br />
                        Websites for
                        <br />
                        Restaurants.
                    </h1>

                    <p className="max-w-lg mx-auto text-base md:text-xl text-muted-foreground leading-relaxed mb-8 md:mb-10 px-2 sm:px-0">
                        We build interactive, AR-powered websites that let your customers see dishes in 3D
                        before they order. Immersive digital experiences for restaurants and cafes across India.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
                        <Button variant="default" size="lg" className="h-14 sm:h-12 px-8 text-base rounded-full w-full sm:w-auto" asChild>
                            <Link href="/work">
                                See our work
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="lg" className="h-14 sm:h-12 px-8 text-base rounded-full border border-gold/30 bg-gold/5 text-gold hover:bg-gold/10 hover:text-gold active:bg-gold/20 w-full sm:w-auto" asChild>
                            <Link href="/demo">
                                <Play className="mr-2 h-4 w-4" />
                                Live Demo
                            </Link>
                        </Button>
                        <Button variant="ghost" size="lg" className="h-14 sm:h-12 px-8 text-base rounded-full active:bg-muted/50 w-full sm:w-auto" asChild>
                            <Link href="/contact">Book a demo</Link>
                        </Button>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
