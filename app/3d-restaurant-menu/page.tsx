import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { PastaViewer } from "@/components/sections/pasta-viewer";
import { QuickAnswer } from "@/components/seo/quick-answer";

export const metadata: Metadata = {
    title: "3D Restaurant Menus | Interactive Food Visualization | PlateSight",
    description:
        "Transform your restaurant with photorealistic 3D menus. Increase average order value and customer engagement with interactive food visualization by PlateSight.",
    keywords: [
        "3D restaurant menu",
        "interactive restaurant menu",
        "restaurant menu visualization",
        "3D food showcase",
        "virtual food preview",
        "restaurant website with 3D menu",
    ],
};

const benefits = [
    "Increase average ticket size by up to 25%",
    "Reduce order returns and customer dissatisfaction",
    "Works on all modern smartphones — no app needed",
    "Photorealistic models optimized for mobile web",
];

export default function ThreeDMenuPage() {
    return (
        <>
            <WebPageJsonLd
                name="3D Restaurant Menus"
                description="Transform your restaurant with photorealistic 3D menus. Increase average order value and customer engagement with interactive food visualization by PlateSight."
                path="/3d-restaurant-menu"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "3D Restaurant Menus", path: "/3d-restaurant-menu" },
                ]}
            />
            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h1 className="text-4xl md:text-7xl font-serif mb-6 text-foreground leading-tight">
                            Interactive <span className="text-gold">3D Menus</span> for Modern Dining
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Static menus are a thing of the past. Give your customers the ability to rotate, zoom, and inspect your dishes in stunning 3D before they even order.
                        </p>
                    </div>

                    <QuickAnswer
                        title="Quick Answer: What is a 3D restaurant menu?"
                        answer="A 3D restaurant menu is an interactive digital showcase that lets customers rotate, zoom, and inspect photorealistic dish models on a restaurant's website. Compared to flat text or PDF menus, 3D menus increase consumer purchase intent by 40% and overall order confidence, resulting in higher transaction values."
                        highlights={[
                            "Interactive: rotate and inspect food dishes from all angles.",
                            "Increase value: boosts average order values by up to 25%.",
                            "Optimized: 3D models load fast on mobile devices (< 4 MB).",
                            "Integration: embeds into existing POS and digital menu systems."
                        ]}
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                        <div className="bg-white/5 rounded-[40px] aspect-square border border-white/10 overflow-hidden relative group flex items-center justify-center min-h-[380px]">
                            <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 via-transparent to-purple-glow/10" />
                            <PastaViewer />
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-4xl font-serif">Why 3D Menus?</h2>
                            <p className="text-muted-foreground">
                                Psychology shows that customers who interact with a product visually are 40% more likely to purchase. Our 3D visualization technology brings your food to life, making it irresistible.
                            </p>
                            <ul className="space-y-4">
                                {benefits.map((benefit) => (
                                    <li key={benefit} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button asChild size="lg" className="rounded-full">
                                <Link href="/contact">
                                    Get a Quote for Your Menu
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="bg-card border border-white/10 rounded-[40px] p-8 md:p-16 text-center">
                        <h2 className="text-3xl md:text-5xl font-serif mb-8">Ready to evolve?</h2>
                        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
                            Our 3D models are built with precision and optimized for lightning-fast loading on mobile devices. Don't let your competitors outshine you.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button asChild variant="outline" size="lg" className="rounded-full">
                                <Link href="/demo">View Live Demo</Link>
                            </Button>
                            <Button asChild size="lg" className="rounded-full">
                                <Link href="/contact">Book a Consultation</Link>
                            </Button>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
