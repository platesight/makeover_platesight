"use client";

import { Mail, Phone, MapPin, ShieldCheck, Camera } from "lucide-react";

const lastUpdated = "20 August 2026";

const sections = [
    {
        title: "1. Studio Overview & Intent",
        content: [
            "Welcome to PlateSight (PlateSight Web Studio), an on-site culinary 3D photogrammetry and WebAR studio based in Baner, Pune, Maharashtra.",
            "This Privacy Policy describes how PlateSight collects, handles, and safeguards data when you visit https://platesight.in, interact with our 3D model turntables, or schedule kitchen scanning sessions.",
        ],
    },
    {
        title: "2. Information Collected",
        content: [
            "• Kitchen Intake & Contact Records: When you submit an on-site scan booking or contact us, we receive your name, restaurant brand, city, phone number, email address, and menu specifications.",
            "• Culinary 3D Assets: Raw photogrammetry photographs, GLB/USDZ digital twins, and logos provided during restaurant onboarding are securely archived exclusively for your project.",
            "• No Sensitive Credentials: We never store consumer payment passwords or unencrypted banking credentials on our web servers.",
        ],
    },
    {
        title: "3. Device Telemetry & WebGL Optimization",
        content: [
            "To ensure sub-200ms WebGL rendering across mobile devices, we evaluate non-identifiable hardware telemetry:",
            "• GPU & WebGL Capabilities: Screen resolution, viewport scale, and mobile OS (iOS ARKit / Android ARCore support).",
            "• Session Cookies: Used strictly to remember theme choices and 3D turntable interaction states without tracking third-party browsing.",
        ],
    },
    {
        title: "4. Infrastructure & CDN Partners",
        content: [
            "• Indian Edge CDN Delivery: High-speed asset caching for sub-1.5MB 3D food models.",
            "• Google Model-Viewer Library: Official Google CDN script for standard WebXR and QuickLook AR execution.",
        ],
    },
    {
        title: "5. 3D Model Ownership Rights",
        content: [
            "Custom 3D photogrammetry models (GLB/USDZ format) digitized for client restaurants become the exclusive intellectual property of the respective restaurant client upon settlement of invoice fees.",
        ],
    },
];

export function PrivacyContent() {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
            <div className="max-w-4xl mx-auto flex flex-col gap-10">
                
                <div className="flex flex-col gap-3 pb-6 border-b border-studio-hairline">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper w-fit">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>LEGAL ARCHIVE // DATA PRIVACY COMPLIANCE</span>
                    </div>
                    <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-studio-cream">
                        Privacy Policy
                    </h1>
                    <span className="font-mono text-xs text-studio-oyster">
                        Last Updated: {lastUpdated} • Kothrud, Pune, Maharashtra 411038
                    </span>
                </div>

                <div className="flex flex-col gap-8">
                    {sections.map((section, idx) => (
                        <div key={idx} className="p-6 rounded-lg border border-studio-hairline bg-studio-stone flex flex-col gap-3">
                            <h2 className="font-mono text-sm font-bold text-studio-copper uppercase tracking-loose-spec">
                                {section.title}
                            </h2>
                            <div className="flex flex-col gap-2 font-sans text-xs sm:text-sm text-studio-oyster leading-relaxed">
                                {section.content.map((p, pIdx) => (
                                    <p key={pIdx}>{p}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 rounded-lg border border-studio-copper/30 bg-studio-stone font-mono text-xs text-studio-oyster flex flex-col gap-2">
                    <strong className="text-studio-cream">Direct Privacy Inquiries:</strong>
                    <span>Email: platesight@gmail.com • WhatsApp: +91 8669483266</span>
                    <span>Studio HQ: Kothrud, Pune, Maharashtra 411038, India</span>
                </div>

            </div>
        </section>
    );
}
