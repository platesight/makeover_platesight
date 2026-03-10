"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const lastUpdated = "13 February 2025";

const sections = [
    {
        title: "1. Service Overview",
        content: [
            "This document outlines the service tiers, pricing structure, ownership terms, and legal conditions for providing AR Menu and Digital Presence Services on a Software-as-a-Service (SaaS) / Subscription basis.",
            "All plans include AR Menu Integration and ongoing hosted service access.",
            "Services are provided on a best-effort basis and subject to reasonable technical limitations.",
        ],
    },
    {
        title: "2. Payment Terms",
        content: [
            "Billing Cycle: Monthly / Quarterly / Annually.",
            "Payment is due before service activation each cycle.",
            "Accepted Methods: UPI / Bank Transfer / Online Payment Gateway.",
            "Failure to pay within 14 days may result in service suspension. Services may be permanently terminated after 30 days of non-payment.",
        ],
    },
    {
        title: "3. SaaS Nature of Service",
        content: [
            "This service operates on a Software-as-a-Service (SaaS) model.",
            "The client owns the content and branding rights they provide (logos, menu data, etc.).",
            "The platform, infrastructure, and service delivery system remain the property of PlateSight.",
            "Access to the service is conditional upon active subscription payments.",
            "If subscription payments stop, service access, hosting, and AR functionality will be discontinued.",
        ],
    },
    {
        title: "4. Buy-Out Option",
        content: [
            "If the client chooses to permanently discontinue the subscription but wishes to retain full independent ownership and hosting rights, a one-time buy-out fee is applicable.",
            "Upon buy-out completion, all transferable assets (including files, AR models, and website data) will be handed over in industry-standard formats.",
            "Ongoing support, hosting, updates, and infrastructure services will no longer be included after buy-out.",
            "Buy-out fees are non-refundable.",
        ],
    },
    {
        title: "5. Client Responsibilities",
        content: [
            "Provide accurate menu data, images, and branding assets.",
            "Ensure timely approvals and feedback.",
            "Maintain lawful use of the service.",
        ],
    },
    {
        title: "6. Limitation of Liability",
        content: [
            "The service provider shall not be liable for indirect damages, revenue loss, or third-party misuse once assets are transferred or buy-out is completed.",
            "Total liability, if any, shall not exceed the total fees paid by the client in the preceding 3 months.",
        ],
    },
    {
        title: "7. Jurisdiction & Compliance",
        content: [
            "This agreement is intended to comply with Indian commercial and digital service standards and aligns with general international SaaS contractual norms.",
            "Any disputes shall be subject to jurisdiction in Ch. Sambhaji Nagar, Maharashtra unless otherwise mutually agreed.",
        ],
    },
    {
        title: "8. Termination",
        content: [
            "Either party may terminate with written notice of 30 days.",
            "Outstanding payments must be cleared before termination.",
            "PlateSight reserves the right to terminate services immediately in cases of misuse, illegal activity, or breach of agreement.",
        ],
    },
    {
        title: "9. Force Majeure",
        content: [
            "PlateSight shall not be held liable for any delay, interruption, or failure in performance of services arising from events beyond reasonable control, including but not limited to natural disasters, acts of government, war, civil unrest, strikes, power failures, internet or telecommunications outages, server or infrastructure failures, pandemics, or other unforeseen circumstances.",
            "During such events, service obligations may be suspended for the duration of the disruption without penalty or liability. PlateSight shall make reasonable efforts to restore services as soon as practicable once normal conditions resume.",
        ],
    },
];

export function TermsContent() {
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
                        Terms &amp; Conditions
                    </h1>
                    <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground">
                        Digital AR Menu &amp; Website Services Agreement
                    </p>
                    <p className="text-sm text-muted-foreground/60 mt-2">
                        Last updated: {lastUpdated}
                    </p>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="space-y-10 md:space-y-14">
                        {sections.map((section, index) => (
                            <div
                                key={section.title}
                                className={
                                    index < sections.length - 1
                                        ? "border-b border-border/40 pb-8 md:pb-10"
                                        : ""
                                }
                            >
                                <h2 className="text-lg md:text-xl font-medium text-foreground mb-4">
                                    {section.title}
                                </h2>
                                <div className="space-y-3">
                                    {section.content.map((paragraph, pIdx) => (
                                        <p
                                            key={pIdx}
                                            className="text-sm md:text-base text-muted-foreground leading-relaxed"
                                            dangerouslySetInnerHTML={{
                                                __html: paragraph
                                                    .replace(
                                                        /\*\*(.*?)\*\*/g,
                                                        '<strong class="text-foreground">$1</strong>'
                                                    ),
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="mt-12 md:mt-16 rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6 md:p-8 text-center"
                    >
                        <h3 className="text-base font-medium text-foreground mb-2">
                            Questions about these terms?
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Contact us at{" "}
                            <a
                                href="mailto:platesight@gmail.com"
                                className="text-gold hover:underline"
                            >
                                platesight@gmail.com
                            </a>{" "}
                            or reach out via{" "}
                            <a
                                href="https://wa.me/918669483266"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gold hover:underline"
                            >
                                WhatsApp
                            </a>
                            .
                        </p>
                        <p className="text-xs text-muted-foreground/50">
                            Location: Ch. Sambhaji Nagar, Maharashtra, India
                        </p>
                    </motion.div>
                </motion.div>
            </Container>
        </Section>
    );
}
