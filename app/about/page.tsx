import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About PlateSight — AR & 3D Web Development Studio",
    description:
        "PlateSight is an AR-first web development studio based in Pune, India. We design immersive 3D and AR-powered websites for restaurants, cafés, and local businesses.",
    openGraph: {
        title: "About PlateSight — AR & 3D Web Development Studio",
        description:
            "AR-first web development studio based in Pune, India. Immersive 3D and AR-powered websites for restaurants and local businesses.",
        url: "/about",
    },
    alternates: {
        canonical: "/about",
    },
};

export default function AboutPage() {
    return (
        <>
            <WebPageJsonLd
                name="About PlateSight"
                description="About PlateSight AR and 3D web development studio in Pune."
                path="/about"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "About", path: "/about" },
                ]}
            />
            <Trust />
            <Cta />
        </>
    );
}
