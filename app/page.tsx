import dynamic from "next/dynamic";
import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SplitSection } from "@/components/sections/split-section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

const DemoBlock = dynamic(() => import("@/components/sections/demo-block").then((mod) => mod.DemoBlock));
const Portfolio = dynamic(() => import("@/components/sections/portfolio").then((mod) => mod.Portfolio));
const Pricing = dynamic(() => import("@/components/sections/pricing").then((mod) => mod.Pricing));
const Cta = dynamic(() => import("@/components/sections/cta").then((mod) => mod.Cta));

export const metadata: Metadata = {
    title: "AR & 3D Website Development for Restaurants & Cafes | PlateSight",
    description:
        "PlateSight builds affordable AR menus, 3D product visualization, and SEO-optimized websites for restaurants, cafes, and local businesses in Pune, Sambhaji Nagar & across India.",
    openGraph: {
        title: "AR & 3D Website Development for Restaurants & Cafes | PlateSight",
        description:
            "Affordable AR menus, 3D visualization, and high-performance websites for restaurants and local businesses.",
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
                description="AR and 3D website development services for restaurants and cafes in India."
                path="/"
                breadcrumbs={[{ name: "Home", path: "/" }]}
            />
            <Hero />
            <SplitSection />
            <DemoBlock />
            <Portfolio />
            <Pricing />
            <Cta />
        </>
    );
}
