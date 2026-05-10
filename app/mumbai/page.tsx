import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

export const metadata: Metadata = {
    title: "Restaurant Web Development Mumbai | 3D & AR Menus | PlateSight",
    description:
        "Top-tier restaurant web development in Mumbai. PlateSight builds immersive 3D menus and AR experiences for fine dining and rooftop bars in Bandra, Juhu, and South Bombay.",
    keywords: [
        "restaurant web development Mumbai",
        "AR menu Mumbai",
        "3D restaurant menu Mumbai",
        "restaurant marketing Mumbai",
        "digital menu Mumbai",
    ],
};

export default function MumbaiPage() {
    return (
        <>
            <WebPageJsonLd
                name="Restaurant Web Development Mumbai"
                description="Top-tier restaurant web development in Mumbai. PlateSight builds immersive 3D menus and AR experiences for fine dining and rooftop bars in Bandra, Juhu, and South Bombay."
                path="/mumbai"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Mumbai Services", path: "/mumbai" },
                ]}
            />
            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container>
                    <h1 className="text-4xl md:text-6xl font-serif mb-8 text-foreground">
                        Restaurant Web Development in <span className="text-gold">Mumbai</span>
                    </h1>
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            Mumbai's dining scene is the most competitive in India. From the high-end fine dining establishments of <strong>South Bombay</strong> to the experimental kitchens of <strong>Bandra and Juhu</strong>, restaurants are constantly looking for ways to stand out.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            PlateSight provides the ultimate edge with <strong>interactive 3D menus</strong> and <strong>Augmented Reality (AR)</strong> experiences that turn a simple menu scan into a cinematic event.
                        </p>
                        
                        <h2 className="text-2xl font-serif mt-12 mb-4">Why Mumbai Restaurants Choose PlateSight</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Fine Dining Elevation</h3>
                                <p className="text-sm text-muted-foreground">Perfect for Mumbai's luxury spots where visual presentation is everything.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">High-Speed Performance</h3>
                                <p className="text-sm text-muted-foreground">Optimized for 5G, ensuring your 3D models load instantly for busy Mumbaikars.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Contactless Luxury</h3>
                                <p className="text-sm text-muted-foreground">Replaces boring PDF menus with immersive, SEO-powered web experiences.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Local SEO Dominance</h3>
                                <p className="text-sm text-muted-foreground">We help your restaurant rank for local Mumbai searches like "best rooftop bar Juhu".</p>
                            </li>
                        </ul>
                    </div>
                </Container>
            </Section>
        </>
    );
}
