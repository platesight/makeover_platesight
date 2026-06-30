"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "How do 3D menus increase restaurant orders?",
        answer:
            "Restaurants using 3D food visualization typically see a 20–30% increase in average order value. When customers can see photorealistic 3D models of dishes before ordering, they order premium items more confidently, add sides they would have skipped, and rarely send dishes back. The visual confidence eliminates the hesitation that costs restaurants revenue.",
    },
    {
        question: "Do customers need to download an app to view AR menus?",
        answer:
            "No. PlateSight WebAR runs directly in the mobile browser after a QR scan. Apple Safari supports AR Quick Look natively on iOS 12+, and Google Chrome supports Scene Viewer on most Android devices with Android 8.0 or later. No app store visit required — the entire experience loads in under 3 seconds on 4G.",
    },
    {
        question: "What does PlateSight pricing look like?",
        answer:
            "PlateSight offers a flat ₹8,000/month plan that includes 20 photorealistic 3D dish models, a custom restaurant website with AR menu integration, NFC and QR code setup, onboarding, hosting, and ongoing support. No setup fee, no hidden charges. Serving restaurants across Pune, Mumbai, Delhi, Bangalore, and all of India.",
    },
    {
        question: "How long does it take to set up an AR menu?",
        answer:
            "A standard 20-dish AR menu takes 2–3 weeks from start to deployment: dish photography and reference (2–3 days), 3D modeling and texturing (7–10 days), optimization and QA testing (3–4 days), and QR code integration with your website (1–2 days).",
    },
    {
        question: "Which restaurants benefit most from AR menus?",
        answer:
            "Any restaurant that wants to increase order value and reduce returns benefits from AR menus. Fine-dining restaurants use them to showcase premium dishes. Casual dining and QSRs use them to upsell combos and add-ons. Cloud kitchens use them to solve the no-physical-location problem. AR works across dine-in, takeaway, and delivery.",
    },
];

export function FaqHome() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <Section className="py-24 md:py-32">
            <Container className="max-w-4xl">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-foreground mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Everything you need to know about AR menus, 3D food visualization, and how PlateSight works for your restaurant.
                    </p>
                </FadeIn>

                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <FadeIn key={faq.question}>
                            <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden transition-all duration-300">
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
                                >
                                    <h3 className="text-base md:text-lg font-medium text-foreground pr-4">
                                        {faq.question}
                                    </h3>
                                    <ChevronDown
                                        className={`h-5 w-5 text-gold/70 shrink-0 transition-transform duration-300 ${
                                            openIndex === index ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>
                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${
                                        openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="px-5 md:px-6 pb-5 md:pb-6">
                                            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
