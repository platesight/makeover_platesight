import dynamic from "next/dynamic";
import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { BeforeAfter } from "@/components/sections/before-after";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { QuickAnswer } from "@/components/seo/quick-answer";
import { Container } from "@/components/ui/container";

const DemoBlock = dynamic(() => import("@/components/sections/demo-block").then((mod) => mod.DemoBlock));
const Portfolio = dynamic(() => import("@/components/sections/portfolio").then((mod) => mod.Portfolio));
const Cta = dynamic(() => import("@/components/sections/cta").then((mod) => mod.Cta));

export const metadata: Metadata = {
    title: "3D & AR Restaurant Menus That Increase Orders | PlateSight",
    description:
        "PlateSight builds interactive 3D and AR restaurant menu experiences that help restaurants increase engagement, improve ordering, and boost revenue.",
    openGraph: {
        title: "3D & AR Restaurant Menus That Increase Orders | PlateSight",
        description:
            "PlateSight builds interactive 3D and AR restaurant menu experiences that help restaurants increase engagement, improve ordering, and boost revenue.",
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
                name="Home"
                description="Elevate dining with photorealistic 3D AR menus and QR code ordering. Boost revenue and engagement with PlateSight's interactive WebAR restaurant tech. No app download required."
                path="/"
                breadcrumbs={[{ name: "Home", path: "/" }]}
            />
            <Hero />
            <Container className="pt-12 md:pt-20">
                <QuickAnswer
                    title="Quick Answer: What is PlateSight?"
                    answer="PlateSight is an augmented reality (AR) and 3D web development studio that helps restaurants increase average order values by 15% to 25% and reduce order return rates by 25% to 35%. We design custom, app-free WebAR menus and 3D interactive food visualization tools accessible via QR code scans in Pune, Mumbai, and Sambhaji Nagar, India."
                    highlights={[
                        "App-free: works in mobile Chrome/Safari in under 3 seconds.",
                        "Visual ordering: elevates average ticket size by up to 25%.",
                        "Local targeting: serves restaurants in Pune, Mumbai, and Sambhaji Nagar.",
                        "Tech stack: built on Next.js, WebGL, and optimized 3D models (< 4 MB)."
                    ]}
                />
            </Container>
            <HowItWorks />
            <BeforeAfter />
            <ProductShowcase />
            <DemoBlock />
            <Portfolio />
            <Cta />
        </>
    );
}
