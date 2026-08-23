"use client";

import { Camera, Smartphone, Layers, Search, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const SERVICES = [
    {
        id: "photogrammetry",
        code: "SVC-01",
        icon: Camera,
        name: "On-Site Culinary Photogrammetry",
        tagline: "180 RAW cross-polarized macro exposures per signature plate.",
        description:
            "Our field engineers bring a compact optical turntable rig directly into your restaurant kitchen prep area. Using 5600K cross-polarized strobe illumination, we cancel harsh culinary glazes to capture true subsurface albedo, micro-garnishes, and grill marks in sub-millimeter precision.",
        specs: [
            "180–240 RAW photographs per dish",
            "4K PBR Albedo, Normal, Roughness, and Metallic maps",
            "Decimated to 12,000–16,000 WebGL-optimized triangles",
            "Sub-24 hour turnaround from capture to web deployment",
        ],
    },
    {
        id: "webar-engine",
        code: "SVC-02",
        icon: Smartphone,
        name: "Zero-App WebAR Spatial Menu Engine",
        tagline: "Browser-native 3D projection directly onto diner tables.",
        description:
            "Eliminate app download friction completely. Diners scan a table QR code or tap an NFC acrylic stand with their phone to project life-sized 1:1 scale dishes right onto their table in mobile Safari or Chrome.",
        specs: [
            "100% Zero App Store / Play Store download",
            "Native Apple ARKit (USDZ) & Android Scene Viewer (GLB)",
            "Sub-200ms model streaming via Indian edge CDNs",
            "Interactive 360° rotation, pinch-to-zoom, and portion inspection",
        ],
    },
    {
        id: "tabletop-hardware",
        code: "SVC-03",
        icon: Layers,
        name: "Physical Acrylic & Brushed Brass Table Stands",
        tagline: "Weighted, wipeable restaurant tabletop hardware with embedded NFC.",
        description:
            "We engineer custom tabletop hardware matching your dining room interior aesthetic. Each stand is laser-engraved with your brand mark, high-contrast QR code, and embedded with NTAG213 contactless NFC microchips.",
        specs: [
            "Weighted matte acrylic or brushed brass bases",
            "Water-resistant, wipeable, and restaurant-durable",
            "Integrated NTAG213 NFC microchips for instant tap-to-view",
            "Custom table number indexing for server routing",
        ],
    },
    {
        id: "google-3d-seo",
        code: "SVC-04",
        icon: Search,
        name: "Google 3D Search & Maps Local Dominance",
        tagline: "Appear in Google 3D search results before guests visit.",
        description:
            "We inject Schema.org `3DModel`, `Restaurant`, `Menu`, and `LocalBusiness` structured data into your web infrastructure. Diners searching for top restaurants or signature dishes in Pune, Mumbai, Delhi, or Bangalore discover your food in interactive 3D directly inside Google Search results.",
        specs: [
            "Schema.org 3DModel & Knowledge Graph metadata",
            "Google Maps Local 3-Pack optimization",
            "Hyperlocal neighborhood targeting (Baner, KP, Bandra, Indiranagar)",
            "Direct table reservation & WhatsApp call-to-actions",
        ],
    },
    {
        id: "table-hardware",
        code: "SVC-05",
        icon: Smartphone,
        name: "Laser-Engraved Acrylic & NFC Tabletop Hardware",
        tagline: "Custom tactile stands built to elevate luxury dining rooms.",
        description:
            "We design, manufacture, and program durable acrylic and brushed brass tabletop stands embedded with NTAG213 NFC chips and laser-etched QR codes for instant, friction-free diner engagement.",
        specs: [
            "Weighted water-resistant acrylic & brushed brass finishes",
            "NTAG213 microchips compatible with all iOS & Android phones",
            "Custom laser-engraved restaurant logo branding",
            "Direct 1-tap & 1-scan instant WebAR activation",
        ],
    },
];

export function ServicesModern() {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
            <div className="max-w-7xl mx-auto flex flex-col gap-16">
                
                {/* Header */}
                <div className="max-w-3xl flex flex-col gap-4">
                    <span className="font-mono text-xs text-studio-copper tracking-mono-code uppercase font-semibold">
                        // STUDIO SERVICES & PIPELINE
                    </span>
                    <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-studio-cream">
                        The physical & digital engineering behind <span className="italic text-studio-copper">spatial dining.</span>
                    </h1>
                    <p className="text-sm sm:text-base text-studio-oyster font-sans leading-relaxed">
                        We are not a generic web agency. We are a specialized culinary photogrammetry laboratory that designs, digitizes, decodes, and deploys 3D dining experiences for forward-thinking hospitality brands.
                    </p>
                </div>

                {/* Services List */}
                <div className="flex flex-col gap-8">
                    {SERVICES.map((svc) => {
                        const Icon = svc.icon;
                        return (
                            <div
                                key={svc.id}
                                className="p-8 sm:p-10 rounded-lg border border-studio-hairline bg-studio-stone flex flex-col lg:flex-row justify-between gap-8 hover:border-studio-copper/40 transition-colors group"
                            >
                                <div className="flex flex-col gap-4 max-w-2xl">
                                    <div className="flex items-center gap-3 font-mono text-xs">
                                        <span className="px-2.5 py-1 rounded bg-studio-canvas border border-studio-copper/30 text-studio-copper font-bold">
                                            {svc.code}
                                        </span>
                                        <div className="w-8 h-8 rounded border border-studio-hairline bg-studio-canvas flex items-center justify-center text-studio-copper">
                                            <Icon className="w-4 h-4" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-studio-cream group-hover:text-studio-copper transition-colors">
                                            {svc.name}
                                        </h2>
                                        <p className="font-mono text-xs text-studio-copper">
                                            {svc.tagline}
                                        </p>
                                    </div>

                                    <p className="text-xs sm:text-sm text-studio-oyster leading-relaxed font-sans">
                                        {svc.description}
                                    </p>
                                </div>

                                <div className="lg:w-80 flex flex-col justify-between p-5 rounded bg-studio-canvas border border-studio-hairline font-mono text-xs">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[11px] text-studio-copper uppercase font-semibold">
                                            // TECHNICAL SPECS:
                                        </span>
                                        {svc.specs.map((spec, i) => (
                                            <div key={i} className="flex items-start gap-2 text-studio-cream">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-studio-copper flex-shrink-0 mt-0.5" />
                                                <span className="text-[11px]">{spec}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-4 mt-4 border-t border-studio-hairline">
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center gap-1.5 text-studio-copper hover:text-studio-copper-light transition-colors font-bold text-xs"
                                        >
                                            <span>REQUEST SERVICE DEPLOYMENT</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
