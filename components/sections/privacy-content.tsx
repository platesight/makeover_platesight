"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const lastUpdated = "13 February 2025";

const sections = [
    {
        title: "Introduction",
        content: [
            "Welcome to PlateSight.",
            "Your privacy is important to us. This Privacy Policy explains what information we collect and how it is used when you visit our website.",
        ],
    },
    {
        title: "Information We Collect",
        content: [
            "We do not collect personal information such as names, phone numbers, email addresses, or payment details through our website.",
            "We do not offer user accounts, login systems, or direct data submission forms that store personal data.",
        ],
    },
    {
        title: "Automatic Data Collection",
        content: [
            "We use Google Search Console and basic website analytics tools to monitor website performance and visibility in search results. These tools may automatically collect anonymous, non-personal data, including:",
            "• Search queries that lead users to our website\n• Device and browser type\n• General location (country or region level only)\n• Website performance metrics such as clicks and impressions",
            "This data is aggregated and anonymous and cannot be used to identify individual users.",
        ],
    },
    {
        title: "Cookies",
        content: [
            "Our website may use essential cookies required for proper functionality and basic analytics. These cookies do not store personal information and are only used to improve user experience and website performance.",
            "Users can disable cookies through their browser settings if they prefer.",
        ],
    },
    {
        title: "Third-Party Services",
        content: [
            "We may use third-party services such as website hosting providers, analytics tools, and search performance tools.",
            "These providers may collect limited technical information according to their own privacy policies. We do not control or access personal user data through these services.",
        ],
    },
    {
        title: "Data Security",
        content: [
            "Since we do not directly collect or store personal data, risks related to personal information storage are minimal.",
            "However, we take reasonable measures to maintain website security and reliability.",
        ],
    },
    {
        title: "External Links",
        content: [
            "Our website may contain links to external websites. We are not responsible for the privacy practices or content of those third-party websites.",
            "Users are encouraged to review their privacy policies separately.",
        ],
    },
    {
        title: "Changes to This Policy",
        content: [
            "We may update this Privacy Policy from time to time. Any updates will be reflected by revising the \"Last Updated\" date at the top of this page.",
            "Continued use of the website implies acceptance of the updated policy.",
        ],
    },
];

export function PrivacyContent() {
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
                        Privacy Policy
                    </h1>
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
                                            className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line"
                                        >
                                            {paragraph}
                                        </p>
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
                            Contact Information
                        </h3>
                        <p className="text-sm text-muted-foreground mb-1">
                            If you have any questions regarding this Privacy
                            Policy, you may contact:
                        </p>
                        <p className="text-sm text-muted-foreground mt-3">
                            <span className="text-foreground font-medium">
                                PlateSight
                            </span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Email:{" "}
                            <a
                                href="mailto:platesight@gmail.com"
                                className="text-gold hover:underline"
                            >
                                platesight@gmail.com
                            </a>
                        </p>
                        <p className="text-xs text-muted-foreground/50 mt-3">
                            Ch. Sambhaji Nagar, Maharashtra, India
                        </p>
                    </motion.div>
                </motion.div>
            </Container>
        </Section>
    );
}
