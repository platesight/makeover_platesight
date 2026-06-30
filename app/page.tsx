import dynamic from "next/dynamic";
import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { BeforeAfter } from "@/components/sections/before-after";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { FaqHome } from "@/components/sections/faq-home";

const DemoBlock = dynamic(() => import("@/components/sections/demo-block").then((mod) => mod.DemoBlock));
const Portfolio = dynamic(() => import("@/components/sections/portfolio").then((mod) => mod.Portfolio));
const Cta = dynamic(() => import("@/components/sections/cta").then((mod) => mod.Cta));

export const metadata: Metadata = {
    title: "3D & AR Restaurant Menus That Increase Orders",
    description:
        "PlateSight is India's WebAR menu platform for restaurants that increases average order value by 20–30%. Photorealistic 3D food visualization — no app download. Trusted by Better Times Hospitality, Brewburg & Terra Cafe.",
    openGraph: {
        title: "3D & AR Restaurant Menus That Increase Orders | PlateSight",
        description:
            "PlateSight is India's WebAR menu platform for restaurants that increases average order value by 20–30%. Photorealistic 3D food visualization — no app download.",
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
                description="PlateSight is India's WebAR menu platform for restaurants — photorealistic 3D food visualization that increases order value by 20-30% with no app download. Trusted by Better Times Hospitality, Brewburg & Terra Cafe."
                path="/"
                breadcrumbs={[{ name: "Home", path: "/" }]}
            />
            <Hero />
            <HowItWorks />
            <BeforeAfter />
            <ProductShowcase />
            <DemoBlock />
            <Portfolio />
            <FaqHome />
            <Cta />
        </>
    );
}
