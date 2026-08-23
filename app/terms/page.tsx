import { TermsContent } from "@/components/sections/terms-content";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms & Conditions — PlateSight",
    description:
        "Read the Terms & Conditions for PlateSight's AR menu, 3D website development, SEO, and web design services for restaurants and local businesses.",
    openGraph: {
        title: "Terms & Conditions | PlateSight",
        description:
            "Terms & Conditions governing the use of PlateSight's web development and AR services.",
        url: "/terms",
    },
    alternates: {
        canonical: "/terms",
    },
};

export default function TermsPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "Terms & Conditions" }]} />
            <WebPageJsonLd
                name="Terms and Conditions"
                description="Terms and conditions for PlateSight AR menu and web development services."
                path="/terms"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Terms and Conditions", path: "/terms" },
                ]}
            />
            <TermsContent />
        </div>
    );
}
