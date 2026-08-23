import { Portfolio } from "@/components/sections/portfolio";
import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Live Demo & Case Studies — PlateSight 3D Restaurant Portfolio",
    description:
        "Explore real restaurant projects, interactive WebAR menu implementations, and 3D digital twins delivered by PlateSight across Pune, Mumbai, and India.",
    openGraph: {
        title: "Live Demo & Case Studies — PlateSight 3D & AR Restaurant Showcase",
        description:
            "Real restaurant projects and WebAR dining experiences built for high performance and revenue conversion.",
        url: "/work",
    },
    alternates: {
        canonical: "/work",
    },
};

export default function WorkPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Live Demo & Work" }]} />
            <WebPageJsonLd
                name="PlateSight Portfolio & Work"
                description="Showcase of 3D menus, WebAR restaurant implementations, and custom web development."
                path="/work"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Work", path: "/work" },
                ]}
            />
            <Portfolio />
            <Trust />
            <Cta />
        </div>
    );
}
