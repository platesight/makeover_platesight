import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

export const metadata: Metadata = {
    title: "Restaurant Website Design Pune | AR & 3D Menus | PlateSight",
    description:
        "The leading restaurant website design agency in Pune. We build AR menus and 3D food visualizations for cafes and restaurants in Baner, Koregaon Park, and Viman Nagar.",
    keywords: [
        "restaurant website design Pune",
        "restaurant marketing agency Pune",
        "restaurant digital solutions Pune",
        "restaurant branding agency Pune",
        "AR menu Pune",
        "3D restaurant menu Pune",
    ],
};

export default function PunePage() {
    return (
        <>
            <WebPageJsonLd
                name="Restaurant Website Design Pune"
                description="The leading restaurant website design agency in Pune. We build AR menus and 3D food visualizations for cafes and restaurants in Baner, Koregaon Park, and Viman Nagar."
                path="/pune"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Pune Services", path: "/pune" },
                ]}
            />
            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container>
                    <h1 className="text-4xl md:text-6xl font-serif mb-8 text-foreground">
                        Restaurant Website Design in <span className="text-gold">Pune</span>
                    </h1>
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            Pune is a hub of culinary innovation. From the trendy cafes of <strong>Koregaon Park</strong> to the bustling restaurant rows of <strong>Baner and Viman Nagar</strong>, PlateSight is helping local brands redefine the dining experience.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            We don't just build websites; we create <strong>immersive digital showrooms</strong> for your food. Our 3D and AR solutions are designed to increase order value and customer engagement.
                        </p>
                        
                        <h2 className="text-2xl font-serif mt-12 mb-4">Our Pune-Specific Digital Solutions</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">3D Menu Visualization</h3>
                                <p className="text-sm text-muted-foreground">Let your customers in Pune see every detail of your signature dishes before ordering.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Local SEO Mastery</h3>
                                <p className="text-sm text-muted-foreground">Rank #1 for "best cafe in Baner" or "top restaurant in Koregaon Park".</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Contactless QR Menus</h3>
                                <p className="text-sm text-muted-foreground">The most advanced digital menu solution available in Pune today.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Restaurant Branding</h3>
                                <p className="text-sm text-muted-foreground">Consistent digital identity that matches your restaurant's physical vibe.</p>
                            </li>
                        </ul>
                    </div>
                </Container>
            </Section>
        </>
    );
}
