import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SplitSection } from "@/components/sections/split-section";
import { DemoBlock } from "@/components/sections/demo-block";
import { Portfolio } from "@/components/sections/portfolio";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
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
