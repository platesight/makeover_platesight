"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles, Info } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const plans = [
    {
        name: "Starter",
        description:
            "Go digital for less than ₹34/day. AR menu, hosted website, and SSL included.",
        price: "₹999",
        period: "month",
        features: [
            "Full AR Menu & Interactive 3D Dining Experience",
            "Custom Website / Landing Page",
            "Mobile-First Responsive Design",
            "Managed Hosting & Maintenance",
            "Email & Contact Form Setup",
            "Dedicated Support Team",
            "SSL Security Certificate",
        ],
        cta: "Get Started",
        whatsappMsg:
            "Hi! I'm interested in the Starter Plan (₹999/month) for my restaurant.",
        highlight: false,
    },
    {
        name: "Growth",
        description:
            "9+ premium features in one plan. Best value for serious restaurants.",
        price: "₹1,999",
        period: "month",
        features: [
            "Everything in Starter, plus:",
            "Advanced AR Menu Optimization & Digital Food Models",
            "Multi-Page Professional Website",
            "HD Gallery & Visual Showcase",
            "Speed & Performance Optimization",
            "Priority Support (Faster Response)",
            "Real-Time Analytics Dashboard",
            "WhatsApp Chat Integration",
            "Google Maps Integration",
        ],
        cta: "Most Popular",
        whatsappMsg:
            "Hi! I'm interested in the Growth Plan (₹1,999/month) with extended AR optimization.",
        highlight: true,
    },
    {
        name: "Premium",
        description:
            "Complete digital transformation. Custom design, admin panel, and enterprise security.",
        price: "₹3,499",
        period: "month",
        features: [
            "Everything in Growth, plus:",
            "Bespoke UI/UX Design",
            "Enterprise Performance & Security",
            "1-on-1 Dedicated Support Manager",
            "Unlimited Feature Customization",
            "Reservation & Booking System",
            "Full Admin Dashboard & Controls",
        ],
        cta: "Go Premium",
        whatsappMsg:
            "Hi! I'm interested in the Premium Plan (₹3,499/month) with custom design and admin panel.",
        highlight: false,
    },
];

export function Pricing() {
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
                        Simple, Transparent Pricing
                    </h1>
                    <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground">
                        Monthly subscription plans with AR Menu and Spatial Menu Solutions
                        included. No hidden fees — cancel anytime with 30 days
                        notice.
                    </p>
                </motion.div>

                {/* Pricing Grid */}
                <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            viewport={{ once: true }}
                            className={`relative rounded-2xl p-[1px] group ${plan.highlight
                                ? "bg-gradient-to-b from-gold/50 via-gold/20 to-transparent"
                                : "bg-gradient-to-b from-border/60 via-border/20 to-transparent"
                                }`}
                        >
                            {/* Popular badge */}
                            {plan.highlight && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                                    <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-medium bg-gold text-primary-foreground">
                                        <Sparkles className="h-3 w-3" />
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div
                                className={`relative h-full rounded-2xl p-6 md:p-8 flex flex-col ${plan.highlight
                                    ? "bg-card/90 backdrop-blur-sm"
                                    : "bg-card/60 backdrop-blur-sm"
                                    }`}
                            >
                                {/* Plan name */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-medium text-foreground mb-2">
                                        {plan.name}
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {plan.description}
                                    </p>
                                </div>

                                {/* Price */}
                                <div className="mb-6 pb-6 border-b border-border/40">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                                            {plan.price}
                                        </span>
                                        <span className="text-sm text-muted-foreground ml-1">
                                            /{plan.period}
                                        </span>
                                    </div>

                                </div>

                                {/* Features */}
                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-3 text-sm text-muted-foreground"
                                        >
                                            <Check
                                                className={`h-4 w-4 mt-0.5 shrink-0 ${plan.highlight
                                                    ? "text-gold"
                                                    : "text-muted-foreground/50"
                                                    }`}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <Button
                                    variant={
                                        plan.highlight ? "default" : "outline"
                                    }
                                    size="lg"
                                    className="h-12 w-full rounded-full text-base"
                                    asChild
                                >
                                    <a
                                        href={`https://wa.me/918669483266?text=${encodeURIComponent(plan.whatsappMsg)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {plan.cta}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Setup Fee & Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-12 md:mt-20 max-w-3xl mx-auto"
                >
                    <div className="rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6 md:p-8">
                        <div className="flex items-start gap-3 mb-4">
                            <Info className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                            <h3 className="text-base font-medium text-foreground">
                                Setup &amp; AR Model Fees
                            </h3>
                        </div>
                        <div className="space-y-3 text-sm text-muted-foreground pl-8">
                            <p>
                                A one-time setup fee of{" "}
                                <span className="text-foreground font-medium">
                                    ₹169 per AR model
                                </span>{" "}
                                applies, covering 3D modeling, optimization, and
                                deployment into the AR system.
                            </p>
                            <p>
                                Billing is available Monthly, Quarterly, or
                                Annually via UPI, Bank Transfer, or Online
                                Payment Gateway.
                            </p>
                            <p>
                                All plans operate on a SaaS model — you own your
                                content and branding. The platform and
                                infrastructure remain with PlateSight. A buy-out
                                option is available for full independent
                                ownership.
                            </p>
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-8 text-center">
                        <p className="text-muted-foreground text-sm mb-2">
                            Not sure which plan fits? Every restaurant is
                            unique.
                        </p>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-gold hover:text-gold/80"
                            asChild
                        >
                            <Link href="/contact">
                                Talk to us about your needs
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
