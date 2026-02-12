import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SplitSection } from "@/components/sections/split-section";
import { DemoBlock } from "@/components/sections/demo-block";
import { Portfolio } from "@/components/sections/portfolio";
import { Cta } from "@/components/sections/cta";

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
            <Hero />
            <SplitSection />
            <DemoBlock />
            <Portfolio />
            <Cta />
        </>
    );
}
