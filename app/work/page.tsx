import { Portfolio } from "@/components/sections/portfolio";
import { Cta } from "@/components/sections/cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Selected Work",
    description: "See how Platesight transforms restaurants with AR menus and high-performance websites. Real projects, real results.",
    openGraph: {
        title: "Selected Work | Platesight",
        description: "See how Platesight transforms restaurants with AR menus and high-performance websites. Real projects, real results.",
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
