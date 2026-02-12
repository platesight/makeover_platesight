import { Portfolio } from "@/components/sections/portfolio";
import { Cta } from "@/components/sections/cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Portfolio — AR Menu & 3D Website Projects",
    description:
        "Explore PlateSight's portfolio of AR menu integrations, 3D website experiences, and high-performance restaurant websites. Real projects with measurable results.",
    openGraph: {
        title: "Portfolio — AR Menu & 3D Website Projects | PlateSight",
        description:
            "AR menu integrations, 3D website experiences, and high-performance restaurant websites. Real projects, real results.",
        url: "/work",
    },
    alternates: {
        canonical: "/work",
    },
};

export default function WorkPage() {
    return (
        <>
            <Portfolio />
            <Cta />
        </>
    );
}
