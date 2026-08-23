import { ServicesModern } from "@/components/sections/services-modern";
import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services — 3D Food Scanning, WebAR Menus & Restaurant Web Development",
    description:
        "Explore PlateSight's core services: 3D food photogrammetry, frictionless WebAR menu systems, luxury restaurant web development, and Google Maps local SEO dominance.",
    openGraph: {
        title: "Services — PlateSight 3D & AR Restaurant Agency",
        description:
            "Photorealistic 3D food scanning, zero-install WebAR menus, bespoke restaurant web development, and local search dominance.",
        url: "/services",
    },
    alternates: {
        canonical: "/services",
    },
};

export default function ServicesPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Services" }]} />
            <WebPageJsonLd
                name="PlateSight Services"
                description="3D food photogrammetry, WebAR menu systems, custom restaurant websites, and local SEO."
                path="/services"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Services", path: "/services" },
                ]}
            />
            <ServicesModern />
            <Trust />
            <Cta />
        </div>
    );
}
