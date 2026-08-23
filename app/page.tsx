import { Hero } from "@/components/sections/hero";
import { BeforeAfter } from "@/components/sections/before-after";
import { ExperienceFlow } from "@/components/sections/experience-flow";
import { BusinessValue } from "@/components/sections/business-value";
import { Portfolio } from "@/components/sections/portfolio";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Pricing } from "@/components/sections/pricing";
import { EditorialQuote } from "@/components/sections/editorial-quote";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "PlateSight — Culinary 3D Photogrammetry & WebAR Menus for Restaurants",
    description:
        "On-site culinary 3D food scanning, sub-1.5MB WebGL digital twins, and frictionless WebAR menus for restaurants across Pune, Mumbai, Bangalore & Delhi. Boost check sizes by 34% without an app.",
    openGraph: {
        title: "PlateSight — Culinary 3D Photogrammetry & WebAR Menus",
        description:
            "On-site 3D food scanning, sub-1.5MB WebGL digital twins, and frictionless WebAR menus for restaurants. 100% zero app download.",
        url: "/",
    },
    alternates: {
        canonical: "/",
    },
};

export default function Home() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight Culinary 3D Photogrammetry Studio"
                description="Photorealistic 3D food digital twins, table-activated WebAR menus, and local search dominance for restaurants."
                path="/"
                breadcrumbs={[{ name: "Home", path: "/" }]}
            />
            
            {/* 1. Hero (Cinematic background, Telemetry, "Book a Demo" & "Watch the Experience", 3D Model) */}
            <Hero />

            {/* 2. The Problem (Ballena editorial comparison: Text menu vs Spatial reality) */}
            <BeforeAfter />

            {/* 3. The Experience (Numbered sequence: Scan → Explore → Visualize → Decide) */}
            <ExperienceFlow />

            {/* 4. Business Value (4 editorial statements & standout pull-quote) */}
            <BusinessValue />

            {/* 5. Case Studies (Horizontal gallery with hover ingredient reveals & live 3D demos) */}
            <Portfolio />

            {/* 7. How Implementation Works (1–5 onboarding sequence removing buyer friction) */}
            <HowItWorks />

            {/* 8. Pricing Tiers (Essential / Immersive / Signature itinerary cards) */}
            <Pricing />

            {/* 9. Founder/Client Pull-Quote (Large editorial quote block) */}
            <EditorialQuote />

            {/* 10. Final CTA (Invitation to schedule on-site kitchen scan) */}
            <Cta />
        </>
    );
}
