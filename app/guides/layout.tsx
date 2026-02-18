import type { Metadata } from "next";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

export const metadata: Metadata = {
    title: "Guides - AR Menu, 3D Website, and Restaurant SEO Insights",
    description:
        "Educational guides on AR menus, restaurant website SEO, 3D model pricing, and local search strategy.",
    openGraph: {
        title: "PlateSight Guides - AR, 3D and SEO Insights",
        description:
            "Read practical guides about AR menu implementation, SEO, 3D workflows, and restaurant growth strategy.",
        url: "/guides",
    },
    alternates: {
        canonical: "/guides",
        languages: {
            "en-IN": "/guides",
        },
    },
};

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <WebPageJsonLd
                name="Guides"
                description="Educational guides for AR menus, 3D website strategy, and restaurant SEO."
                path="/guides"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Guides", path: "/guides" },
                ]}
            />
            {children}
        </>
    );
}
