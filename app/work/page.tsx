import { Portfolio } from "@/components/sections/portfolio";
import { Cta } from "@/components/sections/cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Selected Work | Platesight",
    description: "See how Platesight transforms restaurants with AR menus and high-performance websites. Live demos included.",
};

export default function WorkPage() {
    return (
        <>
            <Portfolio />
            <Cta />
        </>
    );
}
