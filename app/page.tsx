import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Platesight | AR Menus & Premium Websites for Restaurants",
    description:
        "Platesight builds augmented reality menus and high-performance websites for restaurants and food brands. 3D dish previews. Lightning-fast pages. Real results.",
};

import { Hero } from "@/components/sections/hero";
import { SplitSection } from "@/components/sections/split-section";
import { DemoBlock } from "@/components/sections/demo-block";
import { Portfolio } from "@/components/sections/portfolio";
import { Cta } from "@/components/sections/cta";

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
