"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const items = [
    { step: "01", title: "Scan", desc: "Customer points their phone camera at the menu. No app download." },
    { step: "02", title: "View", desc: "Dishes appear in real-scale 3D, right on their table." },
    { step: "03", title: "Order", desc: "They know what they want. Average ticket goes up." },
];

export function DemoBlock() {
    return (
        <Section className="py-16 md:py-24 border-t border-border/40">
            <Container className="max-w-4xl">
                <h2 className="text-2xl md:text-3xl font-serif tracking-tight mb-10 md:mb-16">
                    How AR Menus Work
                </h2>

                <div className="space-y-0">
                    {items.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="flex gap-5 md:gap-8 py-6 md:py-8 border-b border-border/40 last:border-0"
                        >
                            <span className="text-xs font-mono text-gold/70 mt-1 shrink-0">
                                {item.step}
                            </span>
                            <div>
                                <h3 className="text-lg font-medium mb-1">{item.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
