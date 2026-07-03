import type { Metadata } from "next";
import { Pricing } from "@/components/sections/pricing";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

export const metadata: Metadata = {
    title: "Pricing — ₹8,000/month Flat | PlateSight",
    description:
        "One simple plan. ₹8,000/month includes 20 3D dish models, custom website, NFC setup, onboarding, hosting, and support. No setup fee. No hidden charges. Maharashtra-wide.",
    openGraph: {
        title: "Pricing — ₹8,000/month Flat | PlateSight",
        description:
            "One simple plan. ₹8,000/month includes 20 3D dish models, custom website, NFC setup, onboarding, hosting, and support. No hidden charges.",
        url: "/pricing",
    },
    alternates: {
        canonical: "/pricing",
    },
};

export default function PricingPage() {
    return (
        <>
            <WebPageJsonLd
                name="Pricing"
                description="PlateSight pricing — ₹8,000/month flat plan includes 20 3D dish models, custom restaurant website, NFC setup, onboarding, hosting, and support across Maharashtra."
                path="/pricing"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Pricing", path: "/pricing" },
                ]}
            />
            <Pricing />
            <Cta />
        </>
    );
}
