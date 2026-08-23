import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { Smartphone, Eye, ShieldCheck, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "AR Menu for Restaurants — Zero-Install WebAR Dining | PlateSight",
    description:
        "PlateSight provides frictionless WebAR menus for restaurants. Guests scan table QR codes to project life-sized 3D food directly onto their table in mobile browsers.",
    openGraph: {
        title: "AR Menu for Restaurants — WebAR Spatial Dining by PlateSight",
        description:
            "Zero-install Augmented Reality dining menus for restaurants. Project true 1:1 scale 3D food on table via iOS & Android mobile web browsers.",
        url: "/ar-menu-for-restaurants",
    },
    alternates: {
        canonical: "/ar-menu-for-restaurants",
    },
};

export default function ArMenuForRestaurantsPage() {
    const arFeatures = [
        {
            title: "100% Zero-App-Download WebAR",
            desc: "Powered by native iOS QuickLook (ARKit) and Android Scene Viewer (ARCore). Guests scan a QR code or tap an NFC tag and immediately see 3D food on their physical table."
        },
        {
            title: "True 1:1 Life-Size Spatial Scale",
            desc: "Dishes project in exact physical size relative to plates, utensils, and table space, allowing guests to judge portion sizes accurately."
        },
        {
            title: "Sub-200ms Edge Delivery",
            desc: "Decimated 3D meshes (< 1.5MB) stream instantly over standard 4G mobile networks with zero buffering."
        },
        {
            title: "Social Media Shareability Engine",
            desc: "Diners capture photos and videos of life-sized 3D dishes projecting on their table, generating organic Instagram and TikTok social virality."
        }
    ];

    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "WebAR Menu Engine" }]} />
            <WebPageJsonLd
                name="AR Menus for Restaurants"
                description="Zero-install Augmented Reality restaurant menu platform."
                path="/ar-menu-for-restaurants"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AR Menu for Restaurants", path: "/ar-menu-for-restaurants" },
                ]}
            />

            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas optical-grid">
                <div className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper">
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>WEBAR DINING ENGINE</span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream leading-tight">
                        Frictionless WebAR menus for <span className="italic text-studio-copper">modern dining rooms.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed max-w-3xl">
                        Eliminate the friction of app downloads. Guests project life-sized 3D dishes right onto their table directly in Safari and Chrome.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                        <Link
                            href="/pricing"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-copper text-studio-canvas font-mono text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all shadow-[0_0_20px_rgba(217,121,56,0.25)]"
                        >
                            <span>VIEW RATE CARD (FROM ₹3,500/MO)</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-studio-stone border border-studio-hairline text-studio-cream font-mono text-xs tracking-loose-spec hover:border-studio-copper hover:bg-studio-surface transition-all"
                        >
                            <span>BOOK ON-SITE SCAN DEMO</span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-stone">
                <div className="max-w-5xl mx-auto flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // WEBAR ADVANTAGES
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            Why browser-native WebAR converts 4x higher than apps.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {arFeatures.map((f, i) => (
                            <div key={i} className="p-6 rounded border border-studio-hairline bg-studio-canvas flex flex-col gap-2">
                                <h3 className="font-mono text-base font-bold text-studio-cream">
                                    {f.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-studio-oyster font-sans leading-relaxed">
                                    {f.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Trust />
            <Cta />
        </div>
    );
}
