"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { CheckCircle2 } from "lucide-react";

const features = [
    "See which 3D dishes get the most attention",
    "Change prices or dishes in under 2 minutes",
    "Print-ready QR codes for every table",
    "Know what's selling before it sells out",
    "Looks exactly like your brand — not ours",
    "Real-time view counts per dish",
];

export function ProductShowcase() {
    return (
        <Section className="relative py-24 md:py-40 overflow-hidden bg-background">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-purple-glow/20 blur-[120px] rounded-[100%] pointer-events-none" />

            <Container>
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left: Dashboard Mockup */}
                    <div className="w-full lg:w-3/5 relative">
                        <FadeIn duration={1.2}>
                            <div className="relative aspect-[4/3] rounded-2xl md:rounded-[40px] overflow-hidden border border-white/10 shadow-[0_20px_100px_rgba(138,43,226,0.15)] group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent z-10 pointer-events-none" />
                                <Image
                                    src="/images/dashboard-mockup.png"
                                    alt="PlateSight restaurant dashboard — track which dishes customers view in 3D"
                                    fill
                                    className="object-cover object-left-top transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>

                            {/* Floating Stats Card */}
                            <div className="absolute -bottom-8 -right-8 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl z-20 hidden md:block">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                                        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                                        <p className="text-2xl font-bold text-foreground">Goes up</p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right: Copy & Features */}
                    <div className="w-full lg:w-2/5 relative z-10">
                        <StaggerContainer>
                            <StaggerItem>
                                <h2 className="text-4xl md:text-5xl font-serif mb-6 text-foreground leading-tight">
                                    See exactly{" "}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-purple-accent">
                                        what&apos;s working.
                                    </span>
                                </h2>
                            </StaggerItem>

                            <StaggerItem>
                                <p className="text-lg text-muted-foreground mb-8">
                                    Track which dishes your customers are looking at in 3D, update your menu in real time, and watch your average order value grow — all from one simple dashboard.
                                </p>
                            </StaggerItem>

                            <StaggerItem>
                                <ul className="space-y-4">
                                    {features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-foreground/90">
                                            <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </StaggerItem>
                        </StaggerContainer>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
