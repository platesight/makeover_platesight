"use client";

import { motion } from "framer-motion";
import { Zap, Layers, Smartphone, Globe } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const services = [
    {
        icon: Zap,
        title: "High Performance",
        description: "Optimized for speed and efficiency.",
    },
    {
        icon: Layers,
        title: "Scalable Architecture",
        description: "Built to grow with your business.",
    },
    {
        icon: Smartphone,
        title: "Mobile First",
        description: "Perfect experience on every device.",
    },
    {
        icon: Globe,
        title: "Global Reach",
        description: "Connect with audiences worldwide.",
    },
];

export function ServicesModern() {
    return (
        <Section className="py-24">
            <Container>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-2xl border bg-background p-8 transition-all hover:shadow-lg hover:shadow-primary/5"
                        >
                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold tracking-tight">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
