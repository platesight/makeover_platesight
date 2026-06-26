import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Smartphone, Zap, BarChart3 } from "lucide-react";

import { PastaViewer } from "@/components/sections/pasta-viewer";
import { QuickAnswer } from "@/components/seo/quick-answer";

export const metadata: Metadata = {
    title: "AR Menu for Restaurants | Augmented Reality Dining | PlateSight",
    description:
        "Experience the future of dining with AR menus. PlateSight builds augmented reality food previews that customers can view right on their table with no app download.",
    keywords: [
        "AR menu for restaurants",
        "augmented reality menu",
        "AR food preview",
        "restaurant AR experience",
        "interactive dining experience",
        "spatial restaurant experience",
    ],
};

export default function ARMenuPage() {
    return (
        <>
            <WebPageJsonLd
                name="AR Menus for Restaurants"
                description="Experience the future of dining with AR menus. PlateSight builds augmented reality food previews that customers can view right on their table with no app download."
                path="/ar-menu-for-restaurants"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AR Menus", path: "/ar-menu-for-restaurants" },
                ]}
            />
            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container>
                    <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-medium">
                            The Future of Dining
                        </div>
                        <h1 className="text-4xl md:text-7xl font-serif mb-6 text-foreground leading-tight">
                            Augmented Reality <span className="text-gold">Menus</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                            Bring your signature dishes to life. Let customers project 1:1 scale, photorealistic 3D models of your food onto their table using just their smartphone camera.
                        </p>
                    </div>

                    <QuickAnswer
                        title="Quick Answer: How do AR menus benefit restaurants?"
                        answer="Augmented Reality (AR) menus let customers project life-sized, 1:1 scale 3D models of restaurant dishes directly onto their physical dining tables. Accessible via a simple QR code scan without app downloads, WebAR menus drive 20% to 35% higher selection rates for premium and unfamiliar menu items."
                        highlights={[
                            "No app download: scans QR code to view live in browser.",
                            "Saves waitstaff time: answers portion size and appearance questions.",
                            "High performance: optimized to load under 3 seconds over 4G.",
                            "Social sharing: increases user-generated content and brand buzz."
                        ]}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-gold/30 transition-colors">
                            <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                                <Smartphone className="w-6 h-6 text-gold" />
                            </div>
                            <h3 className="text-xl font-medium mb-4">No Apps Needed</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Our WebAR technology runs directly in Safari or Chrome. No friction, no downloads, just a quick QR scan.
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-gold/30 transition-colors">
                            <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                                <Zap className="w-6 h-6 text-gold" />
                            </div>
                            <h3 className="text-xl font-medium mb-4">Instant Loading</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Optimized 3D assets ensure your menu loads in under 3 seconds, even on 4G connections.
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-gold/30 transition-colors">
                            <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                                <BarChart3 className="w-6 h-6 text-gold" />
                            </div>
                            <h3 className="text-xl font-medium mb-4">Higher Conversions</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Visual confidence leads to higher average order values and fewer order returns.
                            </p>
                        </div>
                    </div>

                    <div className="relative rounded-[40px] overflow-hidden border border-white/10 bg-black/50 p-8 md:p-20 mb-24">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-glow/20 via-transparent to-gold/10" />
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
                                    Turn your menu into an <span className="text-gold">experience.</span>
                                </h2>
                                <p className="text-muted-foreground mb-8 text-lg">
                                    AR menus are the ultimate tool for restaurant marketing. They encourage social sharing and create "wow" moments that keep customers coming back.
                                </p>
                                <Button asChild size="lg" className="rounded-full">
                                    <Link href="/contact">
                                        Start Your AR Journey
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                            <div className="aspect-[4/3] rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center min-h-[380px] overflow-hidden">
                                <PastaViewer />
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
