import { TermsContent } from "@/components/sections/terms-content";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "Terms & Conditions",
    description:
        "Terms & Conditions governing PlateSight's 3D menu, WebAR, and digital hospitality services.",
    path: "/terms",
});

export default function TermsPage() {
    return (
        <>
            <WebPageJsonLd
                name="Terms and Conditions"
                description="Terms and conditions for PlateSight 3D and AR menu services."
                path="/terms"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Terms and Conditions", path: "/terms" },
                ]}
            />
            <TermsContent />
        </>
    );
}
