import { DemoModels } from "@/components/sections/demo-models";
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
            <DemoModels />
        </>
    );
}
