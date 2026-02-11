import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About the Studio",
    description: "Platesight is an AR-first digital studio. We design immersive web experiences for restaurants, cafés, and food brands.",
    openGraph: {
        title: "About the Studio | Platesight",
        description: "Platesight is an AR-first digital studio. We design immersive web experiences for restaurants, cafés, and food brands.",
        url: "/about",
    },
    alternates: {
        canonical: "/about",
    },
};

export default function AboutPage() {
    return (
        <>
            <Trust />
            <Cta />
        </>
    );
}
