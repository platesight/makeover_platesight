"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const interestOptions = ["AR Menus", "Website", "SEO", "3D Visuals", "Not Sure Yet"];

export function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [business, setBusiness] = useState("");
    const [interests, setInterests] = useState<string[]>([]);
    const [message, setMessage] = useState("");

    const toggleInterest = (option: string) => {
        setInterests((prev) =>
            prev.includes(option)
                ? prev.filter((i) => i !== option)
                : [...prev, option]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const lines = [
            `*New Inquiry*`,
            ``,
            `*Name:* ${name || "Not provided"}`,
            `*Email:* ${email || "Not provided"}`,
            `*Business:* ${business || "Not provided"}`,
            `*Interested in:* ${interests.length > 0 ? interests.join(", ") : "Not specified"}`,
            ``,
            `*Message:*`,
            message || "No additional details.",
        ];

        const text = encodeURIComponent(lines.join("\n"));
        const whatsappUrl = `https://wa.me/918669483266?text=${text}`;

        window.open(whatsappUrl, "_blank");
    };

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
                        Let&apos;s talk
                    </h1>
                    <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground">
                        Tell us about your restaurant. We&apos;ll come back with a clear plan — no sales pitch, no pressure, free demo included.
                    </p>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="rounded-xl border border-border bg-card p-5 sm:p-8 md:p-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                                        Your Name
                                    </label>
                                    <Input
                                        id="name"
                                        placeholder="Jane Smith"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                                        Email
                                    </label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="jane@restaurant.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="business" className="text-sm font-medium text-foreground">
                                    Business Name
                                </label>
                                <Input
                                    id="business"
                                    placeholder="Your Restaurant or Café"
                                    value={business}
                                    onChange={(e) => setBusiness(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">
                                    What are you interested in?
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {interestOptions.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => toggleInterest(option)}
                                            className={`rounded-full border px-4 py-2.5 text-sm min-h-[44px] transition-colors ${interests.includes(option)
                                                ? "border-gold/30 bg-gold/10 text-gold"
                                                : "border-border text-muted-foreground hover:border-foreground/20 hover:text-foreground active:bg-muted/50"
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-foreground">
                                    Tell us more
                                    <span className="text-muted-foreground font-normal ml-1">(optional)</span>
                                </label>
                                <Textarea
                                    id="message"
                                    placeholder="Any details about your project, timeline, or questions..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="min-h-[120px]"
                                />
                            </div>

                            <Button variant="default" size="lg" type="submit" className="w-full h-14 sm:h-12 text-base rounded-full">
                                Send via WhatsApp
                            </Button>

                            <div className="text-center space-y-1 pt-2">
                                <p className="text-xs text-muted-foreground/60">
                                    Opens WhatsApp with your message pre-filled — we reply same day.
                                </p>
                                <p className="text-xs text-muted-foreground/60">
                                    Prefer email? Write to{" "}
                                    <a href="mailto:platesight@gmail.com" className="underline underline-offset-2 hover:text-muted-foreground transition-colors">
                                        platesight@gmail.com
                                    </a>
                                </p>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
