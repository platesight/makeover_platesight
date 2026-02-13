import { PrivacyContent } from "@/components/sections/privacy-content";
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
            <PrivacyContent />
        </>
    );
}
