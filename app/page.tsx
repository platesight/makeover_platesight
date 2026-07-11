import dynamic from "next/dynamic";
import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { MarqueeScroller } from "@/components/sections/marquee-scroller";
import { CinematicInfo } from "@/components/sections/cinematic-info";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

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
            <MarqueeScroller />
            <CinematicInfo />
            <Portfolio />
            <Cta />
        </>
    );
}
