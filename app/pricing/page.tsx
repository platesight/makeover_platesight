import type { Metadata } from "next";
import { Pricing } from "@/components/sections/pricing";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
    title: "Pricing — AR Menu & 3D Website Plans | PlateSight",
    description:
        "Affordable AR menu plans starting at ₹999/mo. Get a custom 3D website, SEO optimization, and contactless ordering system. No hidden fees. Best restaurant website builder in India.",
    keywords: [
        "AR Menu Pricing",
        "Restaurant Website Cost",
        "3D Food Menu Price",
        "Affordable Restaurant Website",
        "Digital Menu Card Price",
        "QR Menu Pricing India",
    ],
    openGraph: {
        title: "Pricing — AR Menu & 3D Website Plans | PlateSight",
        description:
            "Plans start at ₹999/mo. Includes AR Menu, 3D Models, Hosting, and SEO. No hidden fees. Cancel anytime.",
        url: "/pricing",
    },
    alternates: {
        canonical: "/pricing",
    },
};

export default function PricingPage() {
    return (
        <>
            <Pricing />
            <Cta />
        </>
    );
}
