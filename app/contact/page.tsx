import { ContactFormSection } from "@/components/sections/contact-form";
import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us — Book 3D & AR Menu Consultation",
    description:
        "Contact PlateSight to book a 3D food scanning demo or custom restaurant website consultation. WhatsApp: +91 8669483266, Email: platesight@gmail.com, Kothrud, Pune.",
    openGraph: {
        title: "Contact PlateSight — 3D & AR Restaurant Studio",
        description:
            "Book a 3D food menu consultation. WhatsApp: +91 8669483266, Email: platesight@gmail.com. Studios in Pune & Sambhaji Nagar.",
        url: "/contact",
    },
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Contact & Book Consultation" }]} />
            <WebPageJsonLd
                name="Contact PlateSight"
                description="Book a 3D food menu demo and restaurant web development consultation with PlateSight."
                path="/contact"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Contact", path: "/contact" },
                ]}
            />
            <ContactFormSection />
            <Trust />
            <Cta />
        </div>
    );
}
