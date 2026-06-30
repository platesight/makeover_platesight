import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

export const metadata: Metadata = {
    title: "Restaurant Web Development Delhi | 3D & AR Menus",
    description:
        "Leading restaurant web development in Delhi-NCR. PlateSight builds 3D AR menus for restaurants in Connaught Place, Hauz Khas, Saket, and Dwarka.",
    keywords: [
        "restaurant web development Delhi",
        "AR menu Delhi",
        "3D restaurant menu Delhi",
        "restaurant marketing Delhi",
        "digital menu Delhi",
    ],
};

export default function DelhiPage() {
    return (
        <>
            <WebPageJsonLd
                name="Restaurant Web Development Delhi"
                description="Leading restaurant web development in Delhi-NCR. PlateSight builds 3D AR menus for restaurants in Connaught Place, Hauz Khas, Saket, and Dwarka."
                path="/delhi"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Delhi Services", path: "/delhi" },
                ]}
            />
            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container>
                    <h1 className="text-4xl md:text-6xl font-serif mb-8 text-foreground">
                        Restaurant Web Development in <span className="text-gold">Delhi</span>
                    </h1>
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            Delhi's dining scene is as diverse as the city itself. From the historic elegance of <strong>Connaught Place</strong> to the trendy cafes of <strong>Hauz Khas</strong>, the upscale restaurants of <strong>Saket</strong> to the family-friendly eateries of <strong>Dwarka</strong>, every neighborhood has its own culinary identity.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            PlateSight brings cutting-edge <strong>3D menu visualization</strong> and <strong>Augmented Reality (AR)</strong> experiences to Delhi-NCR restaurants, helping them captivate diners and boost engagement in the capital's competitive food scene.
                        </p>
                        
                        <h2 className="text-2xl font-serif mt-12 mb-4">Our Delhi-Specific Digital Solutions</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">3D Menu Visualization</h3>
                                <p className="text-sm text-muted-foreground">Let your Delhi diners see every exquisite detail of your dishes before they order, from street food to fine dining.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Local SEO Mastery</h3>
                                <p className="text-sm text-muted-foreground">Rank #1 for "best restaurant in Hauz Khas" or "top cafe in Connaught Place" and dominate Delhi's local search.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Contactless QR Menus</h3>
                                <p className="text-sm text-muted-foreground">The most advanced digital menu solution available in Delhi-NCR, combining hygiene with stunning visuals.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Restaurant Branding</h3>
                                <p className="text-sm text-muted-foreground">From Saket to Dwarka, we create a cohesive digital identity that reflects your restaurant's unique character.</p>
                            </li>
                        </ul>
                    </div>
                </Container>
            </Section>
        </>
    );
}
