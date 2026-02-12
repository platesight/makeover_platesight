import { Services } from "@/components/sections/services";
import { Cta } from "@/components/sections/cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services — AR Menus, 3D Websites, SEO & Web Development",
    description:
        "Interactive AR menu development, 3D website experiences, SEO optimization, and custom Next.js web development for restaurants and local businesses. Starting at ₹999.",
    openGraph: {
        title: "Services — AR Menus, 3D Websites, SEO & Web Development | PlateSight",
        description:
            "Interactive AR menu development, 3D website experiences, SEO optimization, and custom web development for restaurants. Starting at ₹999.",
        url: "/services",
    },
    alternates: {
        canonical: "/services",
    },
};

export default function ServicesPage() {
    return (
        <>
            <Services />
            <Cta />
        </>
    );
}
