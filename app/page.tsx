import dynamic from "next/dynamic";
import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { BeforeAfter } from "@/components/sections/before-after";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

const DemoBlock = dynamic(() => import("@/components/sections/demo-block").then((mod) => mod.DemoBlock));
const Portfolio = dynamic(() => import("@/components/sections/portfolio").then((mod) => mod.Portfolio));
const Cta = dynamic(() => import("@/components/sections/cta").then((mod) => mod.Cta));

export const metadata: Metadata = {
    title: "PlateSight | Next-Gen WebAR & Contactless Digital Menus",
    description:
        "PlateSight builds affordable AR menus, 3D product visualization, and SEO-optimized websites for restaurants, cafes, and local businesses in Pune, Sambhaji Nagar & across India.",
    openGraph: {
        title: "PlateSight | Next-Gen WebAR & Contactless Digital Menus",
        description:
            "Elevate dining with photorealistic 3D AR menus and QR code ordering. Boost revenue and engagement with PlateSight's interactive WebAR restaurant tech. No app download required.",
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
            <HowItWorks />
            <BeforeAfter />
            <ProductShowcase />
            <DemoBlock />
            <Portfolio />
            <Cta />
        </>
    );
}
