import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";

export const metadata: Metadata = {
    title: "Restaurant Web Development Bangalore | 3D & AR Menus",
    description:
        "Top restaurant web development in Bangalore. PlateSight builds 3D AR menus for restaurants in Indiranagar, Koramangala, Whitefield, and MG Road.",
    keywords: [
        "restaurant web development Bangalore",
        "AR menu Bangalore",
        "3D restaurant menu Bangalore",
        "restaurant marketing Bangalore",
        "digital menu Bangalore",
    ],
};

export default function BangalorePage() {
    return (
        <>
            <WebPageJsonLd
                name="Restaurant Web Development Bangalore"
                description="Top restaurant web development in Bangalore. PlateSight builds 3D AR menus for restaurants in Indiranagar, Koramangala, Whitefield, and MG Road."
                path="/bangalore"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Bangalore Services", path: "/bangalore" },
                ]}
            />
            <Section className="pt-24 pb-12 md:pt-44 md:pb-20">
                <Container>
                    <h1 className="text-4xl md:text-6xl font-serif mb-8 text-foreground">
                        Restaurant Web Development in <span className="text-gold">Bangalore</span>
                    </h1>
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            Bangalore's dining culture is driven by innovation and technology. From the bustling food streets of <strong>Koramangala</strong> to the upscale breweries of <strong>Indiranagar</strong>, the corporate dining hubs of <strong>Whitefield</strong> to the iconic restaurants along <strong>MG Road</strong>, the city craves modern, seamless experiences.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            PlateSight delivers <strong>interactive 3D menus</strong> and <strong>Augmented Reality (AR)</strong> experiences that speak Bangalore's language — fast, visual, and tech-forward. We help restaurants stand out in India's most discerning food market.
                        </p>
                        
                        <h2 className="text-2xl font-serif mt-12 mb-4">Why Bangalore Restaurants Choose PlateSight</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">3D Menu Visualization</h3>
                                <p className="text-sm text-muted-foreground">Bring your dishes to life in 3D — perfect for Bangalore's visually-driven diners who love to share their food online.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Local SEO Mastery</h3>
                                <p className="text-sm text-muted-foreground">Rank #1 for "best brewery in Indiranagar" or "top cafe in Koramangala" and capture Bangalore's foodie traffic.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Contactless QR Menus</h3>
                                <p className="text-sm text-muted-foreground">Tech-savvy Bangalore diners expect more than PDFs — deliver immersive, SEO-optimized digital menus.</p>
                            </li>
                            <li className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-gold font-medium mb-2">Restaurant Branding</h3>
                                <p className="text-sm text-muted-foreground">From Whitefield to MG Road, we craft a digital presence as bold and innovative as Bangalore itself.</p>
                            </li>
                        </ul>
                    </div>
                </Container>
            </Section>
        </>
    );
}
