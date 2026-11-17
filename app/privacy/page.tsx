import { PrivacyContent } from "@/components/sections/privacy-content";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "Privacy Policy",
    description:
        "How PlateSight handles website analytics, inquiry messages, and privacy practices.",
    path: "/privacy",
});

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
