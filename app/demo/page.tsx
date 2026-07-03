import { DemoModels } from "@/components/sections/demo-models";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Live Demo — AR Menus & 3D Website Experiences",
    description:
        "Experience PlateSight's interactive AR menus and 3D website demos live. See how augmented reality transforms the restaurant experience.",
    openGraph: {
        title: "Live Demo — AR Menus & 3D Website Experiences | PlateSight",
        description:
            "Experience interactive AR menus and 3D website demos live. See augmented reality in action.",
        url: "/demo",
    },
    alternates: {
        canonical: "/demo",
    },
};

export default function DemoPage() {
    return (
        <>
            <WebPageJsonLd
                name="Live Demo"
                description="Interactive AR menus and 3D website demos by PlateSight."
                path="/demo"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Live Demo", path: "/demo" },
                ]}
            />
            <DemoModels />
        </>
    );
}
