import { Services } from "@/components/sections/services";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { QuickAnswer } from "@/components/seo/quick-answer";
import { Container } from "@/components/ui/container";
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
            <WebPageJsonLd
                name="Services"
                description="AR menus, 3D websites, SEO, and custom web development services by PlateSight."
                path="/services"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Services", path: "/services" },
                ]}
            />
            <Container className="pt-24 -mb-12 md:pt-44 md:-mb-24 relative z-10">
                <QuickAnswer
                    title="Quick Answer: What services does PlateSight provide?"
                    answer="PlateSight provides interactive 3D restaurant menu development, QR-code-based WebAR (augmented reality) menu design, local restaurant SEO optimization, and custom Next.js website development. Our solutions help dining establishments in Pune, Mumbai, and Sambhaji Nagar boost visual engagement and drive higher table order conversions."
                    highlights={[
                        "WebAR & 3D menus: Interactive, app-free dining experiences.",
                        "Custom web design: Fast-loading (95+ Lighthouse), responsive Next.js apps.",
                        "Local SEO targeting: Ranks restaurants on Google across Maharashtra.",
                        "Affordable plans: Starter setups with transparent pricing starting at ₹999."
                    ]}
                />
            </Container>
            <Services />
            <Cta />
        </>
    );
}
