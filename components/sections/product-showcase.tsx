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

                    {/* Left: CSS Minimalist Dashboard Mockup */}
                    <div className="w-full lg:w-3/5 relative">
                        <FadeIn duration={1.2}>
                            <div className="relative aspect-[4/3] rounded-2xl md:rounded-[40px] overflow-hidden border border-white/5 bg-black p-6 md:p-8 shadow-[0_30px_100px_rgba(212,175,55,0.03)] flex flex-col justify-between group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-gold/[0.02] via-transparent to-transparent pointer-events-none" />
                                
                                {/* Header of Mockup */}
                                <div className="flex items-center justify-between border-b border-white/5 pb-4 relative z-10">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                                        <span className="text-[10px] tracking-[0.25em] uppercase font-ui-button text-muted-foreground">Analytics Suite</span>
                                    </div>
                                    <div className="h-1.5 w-16 rounded-full bg-white/10" />
                                </div>
                                
                                {/* Chart Area */}
                                <div className="my-8 flex-1 flex flex-col justify-end relative z-10">
                                    <div className="flex items-end justify-between gap-2.5 h-32 md:h-44 px-2">
                                        {[40, 25, 60, 45, 80, 55, 95, 70, 85].map((height, i) => (
                                            <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar cursor-pointer">
                                                <div 
                                                    className="w-full bg-white/5 group-hover/bar:bg-gold/30 rounded-t-sm transition-all duration-300 relative overflow-hidden" 
                                                    style={{ height: `${height}%` }}
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-t from-gold/0 via-gold/5 to-gold/10 opacity-0 group-hover/bar:opacity-100 transition-opacity duration-300" />
                                                </div>
                                                <span className="text-[8px] font-mono text-muted-foreground/35">{['M','T','W','T','F','S','S','M','T'][i]}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Summary metric */}
                                <div className="flex items-center justify-between border-t border-white/5 pt-4 relative z-10">
                                    <div>
                                        <span className="text-[8px] uppercase tracking-widest text-muted-foreground font-ui-button">Conversion Rate</span>
                                        <h4 className="text-xl md:text-2xl font-serif text-gold mt-1">+24.8%</h4>
                                    </div>
                                    <div className="h-6 px-2.5 rounded bg-gold/5 border border-gold/10 flex items-center">
                                        <span className="text-[8px] font-mono text-gold tracking-widest uppercase font-semibold">Live</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats Card */}
                            <div className="absolute -bottom-8 -right-8 bg-black border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl z-20 hidden md:block">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                                        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground font-ui-button">Avg. Order Value</p>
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
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gold">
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
