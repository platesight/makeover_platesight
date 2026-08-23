import { PricingSection } from "@/components/sections/pricing";
import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing & Plans — 3D & AR Menu Platform for Restaurants",
    description:
        "Transparent pricing for PlateSight 3D food models, WebAR spatial menu, and bespoke restaurant web development. Plans starting at ₹3,500/month & ₹5,000/month.",
    openGraph: {
        title: "Pricing & Plans — PlateSight 3D & AR Menu Platform",
        description:
            "Transparent pricing for 3D food models, WebAR menus, and restaurant websites. Essential plan at ₹3,500/mo and Immersive custom website plan at ₹5,000/mo.",
        url: "/pricing",
    },
    alternates: {
        canonical: "/pricing",
    },
};

export default function PricingPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Pricing & Plans" }]} />
            <WebPageJsonLd
                name="PlateSight Pricing & Plans"
                description="Transparent pricing for 3D food scanning, AR menus, and bespoke restaurant web development."
                path="/pricing"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Pricing", path: "/pricing" },
                ]}
            />
            <PricingSection />
            <Trust />
            <Cta />
        </div>
    );
}
