"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { RazorpayButton } from "@/components/ui/razorpay-button";
const included = [
    "20 photorealistic 3D dish models",
    "Custom restaurant website",
    "Custom domain setup & configuration",
    "NFC tag setup & physical installation",
    "Onboarding & staff training session",
    "Managed hosting & maintenance",
    "Menu updates whenever you need them",
    "Dedicated support over WhatsApp",
];

export function Pricing() {
    const whatsappMsg = encodeURIComponent(
        "Hi! I'm interested in PlateSight for my restaurant. I'd like to know more about the ₹8,000/month plan."
    );

    return (
        <Section className="pt-24 pb-12 md:pt-48 md:pb-20">
            <Container>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 md:mb-20 text-center"
                >
                    <h1 className="mb-3 md:mb-4 text-3xl font-serif tracking-tight text-foreground sm:text-4xl md:text-6xl">
                        Simple, Honest Pricing
                    </h1>
                    <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground">
                        One plan. Everything included. No setup fees, no hidden charges, no surprises.
                    </p>
                </motion.div>

                {/* Single Pricing Card */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-gold/50 via-gold/20 to-transparent">
                        {/* Best Value badge */}
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-semibold bg-gold text-black">
                                Everything Included
                            </span>
                        </div>

                        <div className="relative h-full rounded-2xl p-8 md:p-12 bg-card/90 backdrop-blur-sm">
                            {/* Price */}
                            <div className="text-center mb-10 pb-10 border-b border-border/40">
                                <div className="flex items-baseline justify-center gap-2 mb-2">
                                    <span className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
                                        ₹8,000
                                    </span>
                                    <span className="text-lg text-muted-foreground">/ month</span>
                                </div>
                                <p className="text-muted-foreground text-sm mt-3">
                                    Zero setup fee · Zero hidden charges · Cancel with 30 days notice
                                </p>
                            </div>

                            {/* What's included */}
                            <div className="mb-10">
                                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
                                    What you get
                                </p>
                                <ul className="space-y-4">
                                    {included.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                                            <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <div className="flex flex-col gap-3">
                                <RazorpayButton
                                    amount={8000}
                                    className="group flex items-center justify-center gap-2 w-full h-14 rounded-full bg-gold text-black font-semibold text-base hover:bg-gold/90 transition-all shadow-[0_0_30px_rgba(218,165,32,0.25)] hover:shadow-[0_0_50px_rgba(218,165,32,0.45)]"
                                >
                                    Subscribe for ₹8,000/month
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </RazorpayButton>
                                
                                <a
                                    href={`https://wa.me/918669483266?text=${whatsappMsg}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-center gap-2 w-full h-12 rounded-full border border-border bg-transparent text-foreground font-medium text-sm hover:bg-accent transition-all"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    Have questions? Message us
                                </a>
                            </div>

                            <p className="text-center text-xs text-muted-foreground/60 mt-4">
                                Secure payment via Razorpay · Cancel anytime
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Per-dish note + Outside Maharashtra */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="mt-10 md:mt-14 max-w-2xl mx-auto space-y-4"
                >
                    {/* Per-dish note */}
                    <div className="rounded-xl border border-border/40 bg-card/40 backdrop-blur-sm p-5 md:p-6 text-sm text-muted-foreground leading-relaxed">
                        <p>
                            <span className="text-foreground font-medium">Need more than 20 dishes?</span>{" "}
                            Each additional 3D model is a one-time fee of{" "}
                            <span className="text-foreground font-medium">₹200 per dish</span> — not per month, ever.
                            Your 20 base models are always included in the monthly plan.
                        </p>
                    </div>

                    {/* Outside Maharashtra */}
                    <div className="rounded-xl border border-border/40 bg-card/40 backdrop-blur-sm p-5 md:p-6 text-sm text-muted-foreground leading-relaxed flex items-start gap-3">
                        <MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                        <p>
                            <span className="text-foreground font-medium">Outside Maharashtra?</span>{" "}
                            The ₹8,000/month plan covers restaurants across Maharashtra. For other locations, pricing
                            varies based on travel and setup logistics.{" "}
                            <a
                                href={`https://wa.me/918669483266?text=${encodeURIComponent("Hi! I'm outside Maharashtra and interested in PlateSight. Can you share pricing for my location?")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gold underline underline-offset-2 hover:text-gold/80 transition-colors"
                            >
                                Message us and we'll work it out.
                            </a>
                        </p>
                    </div>

                    {/* Bottom soft CTA */}
                    <p className="text-center text-sm text-muted-foreground pt-2">
                        Not sure if this is right for you?{" "}
                        <a
                            href="/contact"
                            className="text-gold hover:text-gold/80 transition-colors underline underline-offset-2"
                        >
                            Let's talk first — no pressure.
                        </a>
                    </p>
                </motion.div>
            </Container>
        </Section>
    );
}
