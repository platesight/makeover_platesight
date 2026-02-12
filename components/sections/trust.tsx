"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";


const values = [
    {
        title: "Precision",
        description: "Every pixel, every polygon, every millisecond matters. We don't ship rough edges.",
    },
    {
        title: "Performance",
        description: "Speed is not optional. If it's slow, it's broken. We build for 95+ Lighthouse scores.",
    },
    {
        title: "Purpose",
        description: "We don't build for decoration. Every element exists to increase trust, engagement, or revenue.",
    },
];

export function Trust() {
    return (
        <Section className="pt-24 pb-12 md:pt-48 md:pb-20">
            <Container>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 md:mb-24 text-center"
                >
                    <h1 className="mb-3 md:mb-4 text-3xl font-serif tracking-tight text-foreground sm:text-4xl md:text-6xl">
                        About PlateSight
                        <br />
                        Studio
                    </h1>
                    <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
                        PlateSight is an AR-first digital studio based in Pune and Sambhaji Nagar, India. We design and build immersive
                        web experiences for restaurants, cafes, and local businesses.
                    </p>
                </motion.div>

                {/* Philosophy — simple blockquote */}
                <motion.blockquote
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="border-l-2 border-gold/40 pl-5 md:pl-8 mb-12 md:mb-24 max-w-2xl mx-auto"
                >
                    <p className="text-lg md:text-2xl font-serif text-foreground leading-relaxed">
                        &ldquo;Technology should feel invisible. The best digital experiences
                        don&apos;t ask customers to learn something new — they make the
                        familiar feel extraordinary.&rdquo;
                    </p>
                </motion.blockquote>

                {/* Values */}
                <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-10 text-center">
                        Core values
                    </p>
                    <div className="grid gap-0 md:grid-cols-3 border-t border-border/40">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.08 }}
                                viewport={{ once: true }}
                                className="py-6 md:py-8 md:pr-8 md:border-r border-b md:border-b-0 border-border/40 last:border-r-0 last:border-b-0"
                            >
                                <h3 className="font-medium text-foreground mb-2">{value.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
