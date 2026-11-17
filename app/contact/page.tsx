import { ContactForm } from "@/components/sections/contact-form";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "Contact Us",
    description:
        "Talk with PlateSight about 3D food previews, browser-based AR menus, table stands, or AI kitchen waste tracking.",
    path: "/contact",
});

export default function ContactPage() {
    return (
        <>
            <WebPageJsonLd
                name="Contact PlateSight"
                description="Contact PlateSight for 3D and AR menu demos and inquiries."
                path="/contact"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Contact", path: "/contact" },
                ]}
            />
            <ContactForm standalone />
        </>
    );
}
