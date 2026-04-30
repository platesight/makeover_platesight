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
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl md:text-4xl font-playfair font-bold text-foreground mb-12">
                        Meet the Founders
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full bg-accent/20 mb-6 flex items-center justify-center border-2 border-primary/20">
                                <span className="text-4xl font-bold text-primary">AR</span>
                            </div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">Aditya Raj</h3>
                            <p className="text-primary font-medium mb-4 uppercase tracking-wider">Founder</p>
                            <p className="text-muted-foreground">
                                Leading the vision for Interactive 3D Dining and Augmented Reality Hospitality in India, bridging the gap between technology and culinary arts.
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full bg-accent/20 mb-6 flex items-center justify-center border-2 border-primary/20">
                                <span className="text-4xl font-bold text-primary">GJ</span>
                            </div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">Gandhaar Joshi</h3>
                            <p className="text-primary font-medium mb-4 uppercase tracking-wider">Founder</p>
                            <p className="text-muted-foreground">
                                Spearheading the technical architecture and digital transformation strategies to build spatial menu solutions for the modern food brand.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <Cta />
        </>
    );
}
