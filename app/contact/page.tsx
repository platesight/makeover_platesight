import { ContactForm } from "@/components/sections/contact-form";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact PlateSight — Get a Free AR Website Consultation",
    description:
        "Get in touch with PlateSight for affordable AR menus, 3D websites, and SEO services for your restaurant or business. Free consultation, no commitment.",
    openGraph: {
        title: "Contact PlateSight — Get a Free AR Website Consultation",
        description:
            "Get in touch for affordable AR menus, 3D websites, and SEO services for your restaurant or business. Free consultation.",
        url: "/contact",
    },
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <>
            <WebPageJsonLd
                name="Contact PlateSight"
                description="Contact PlateSight for AR menus, 3D websites, and SEO consultation."
                path="/contact"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Contact", path: "/contact" },
                ]}
            />
            <ContactForm />
        </>
    );
}
