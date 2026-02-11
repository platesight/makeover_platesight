import { Services } from "@/components/sections/services";
import { Cta } from "@/components/sections/cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services | Platesight",
    description: "AR menus, high-performance websites, SEO optimization, and 3D product visualization for restaurants and food brands.",
};

export default function ServicesPage() {
    return (
        <>
            <Services />
            <Cta />
        </>
    );
}
