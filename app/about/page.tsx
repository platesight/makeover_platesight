import { Trust } from "@/components/sections/trust";
import { Cta } from "@/components/sections/cta";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { BackBreadcrumb } from "@/components/ui/back-breadcrumb";
import { Camera, MapPin, Code2, Compass, Layers, ShieldCheck, Zap, Phone, Mail, ArrowUpRight, Cpu } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Atelier & Founders — PlateSight 3D Photogrammetry Studio",
    description:
        "Meet PlateSight founders Aditya Raj and Gandhaar Joshi. Discover our on-site culinary photogrammetry process, optical hardware, and Kothrud, Pune studio.",
    openGraph: {
        title: "The Atelier & Founders — PlateSight Studio",
        description:
            "On-site culinary 3D photogrammetry and WebAR spatial dining systems founded by Aditya Raj & Gandhaar Joshi. Studios in Pune & Sambhaji Nagar.",
        url: "/about",
    },
    alternates: {
        canonical: "/about",
    },
};

export default function AboutPage() {
    return (
        <div className="pt-20 md:pt-24 min-h-screen bg-[#0A0B0E] text-[#F4F1EA]">
            <BackBreadcrumb items={[{ name: "About The Atelier" }]} />
            <WebPageJsonLd
                name="About PlateSight Culinary Studio"
                description="PlateSight is a culinary 3D photogrammetry and WebAR studio founded by Aditya Raj and Gandhaar Joshi in Kothrud, Pune."
                path="/about"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "About", path: "/about" },
                ]}
            />

            {/* Hero */}
            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
                <div className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper">
                        <Camera className="w-3.5 h-3.5" />
                        <span>EST. 2024 // KOTHRUD, PUNE</span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream leading-tight">
                        We believe dining is visual, tactile, and <span className="italic text-studio-copper">too good for flat PDF menus.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed max-w-3xl">
                        PlateSight was founded with a singular conviction: when an executive chef pours 14 hours into perfecting a plate, presenting it as a blurry 2D PDF on a diner’s phone is a disservice. We built a portable optical photogrammetry laboratory that turns physical dishes into lightweight, photorealistic 3D digital twins for dining tables.
                    </p>
                </div>
            </section>

            {/* The Founders */}
            <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-stone">
                <div className="max-w-5xl mx-auto flex flex-col gap-12">
                    
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // STUDIO LEADERSHIP
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            The engineers behind the <span className="italic text-studio-copper">optical rig.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {/* Aditya Raj */}
                        <div className="p-8 rounded-lg border border-studio-hairline bg-studio-canvas flex flex-col justify-between hover:border-studio-copper/40 transition-colors">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between font-mono text-xs border-b border-studio-hairline pb-3">
                                    <span className="text-studio-copper font-bold tracking-loose-spec">FOUNDER // TECH LEAD</span>
                                    <span className="text-studio-oyster">Pune, India</span>
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="font-editorial text-2xl text-studio-cream">
                                        Aditya Raj
                                    </h3>
                                    <span className="font-mono text-xs text-studio-copper">
                                        Co-Founder & Technical Lead
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-studio-oyster leading-relaxed font-sans">
                                    Spearheads PlateSight's 3D photogrammetry pipelines, custom WebGL / Three.js shader architectures, mesh decimation engines, and Indian edge CDN deployment. Engineered the sub-1.5MB compression algorithm that loads 8K PBR food models in under 200ms.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-studio-hairline font-mono text-xs text-studio-copper">
                                Focus: Optical Calibration & WebGL 2.0 Engine
                            </div>
                        </div>

                        {/* Gandhaar Joshi */}
                        <div className="p-8 rounded-lg border border-studio-hairline bg-studio-canvas flex flex-col justify-between hover:border-studio-copper/40 transition-colors">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between font-mono text-xs border-b border-studio-hairline pb-3">
                                    <span className="text-studio-copper font-bold tracking-loose-spec">FOUNDER // PRODUCT LEAD</span>
                                    <span className="text-studio-oyster">Pune, India</span>
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="font-editorial text-2xl text-studio-cream">
                                        Gandhaar Joshi
                                    </h3>
                                    <span className="font-mono text-xs text-studio-copper">
                                        Co-Founder & Product Lead
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-studio-oyster leading-relaxed font-sans">
                                    Drives spatial dining UX, table hardware engineering, restaurant brand strategy, and 3D web graphics pipelines. Works on-site with restaurant operators and chefs to ensure zero friction on dining room floors.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-studio-hairline font-mono text-xs text-studio-copper">
                                Focus: Spatial UX & Hospitality Ecosystems
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Studio Locations & Field Contacts */}
            <section className="py-20 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
                <div className="max-w-5xl mx-auto flex flex-col gap-10">
                    
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                            // WORKSHOPS & ON-SITE SERVICE
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-studio-cream">
                            Where we build & where we deploy.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs">
                        <div className="p-6 rounded-lg border border-studio-hairline bg-studio-stone flex flex-col gap-3">
                            <div className="flex items-center gap-2 text-studio-copper font-bold text-sm">
                                <MapPin className="w-4 h-4" />
                                <span>PUNE HEADQUARTERS & RIG LAB</span>
                            </div>
                            <p className="text-studio-cream leading-relaxed">
                                Kothrud, Pune, Maharashtra 411038, India.
                            </p>
                            <span className="text-studio-oyster text-[11px]">
                                On-site scanning across Baner, Balewadi, Koregaon Park, Viman Nagar, Kalyani Nagar, FC Road.
                            </span>
                        </div>

                        <div className="p-6 rounded-lg border border-studio-hairline bg-studio-stone flex flex-col gap-3">
                            <div className="flex items-center gap-2 text-studio-copper font-bold text-sm">
                                <MapPin className="w-4 h-4" />
                                <span>SAMBHAJI NAGAR ATELIER</span>
                            </div>
                            <p className="text-studio-cream leading-relaxed">
                                Chhatrapati Sambhaji Nagar, Maharashtra 431001, India.
                            </p>
                            <span className="text-studio-oyster text-[11px]">
                                Regional studio covering Marathwada & Western Maharashtra hospitality clients.
                            </span>
                        </div>
                    </div>

                </div>
            </section>

            <Trust />
            <Cta />
        </div>
    );
}
