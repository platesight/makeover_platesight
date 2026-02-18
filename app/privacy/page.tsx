import { PrivacyContent } from "@/components/sections/privacy-content";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy — PlateSight",
    description:
        "Learn how PlateSight collects, uses, and protects your personal information. Read our Privacy Policy for details on data security and your rights.",
    openGraph: {
        title: "Privacy Policy | PlateSight",
        description:
            "How PlateSight collects, uses, and safeguards your personal information.",
        url: "/privacy",
    },
    alternates: {
        canonical: "/privacy",
    },
};

export default function PrivacyPage() {
    return (
        <>
            <WebPageJsonLd
                name="Privacy Policy"
                description="Privacy policy for PlateSight website and services."
                path="/privacy"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Privacy Policy", path: "/privacy" },
                ]}
            />
            <PrivacyContent />
        </>
    );
}
