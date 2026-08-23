import { Cpu, ShieldCheck, Zap, Layers, Smartphone, CheckCircle2 } from "lucide-react";

export function Trust() {
    const specs = [
        {
            title: "Custom NFC & QR Hardware",
            desc: "Laser-engraved weighted acrylic and brushed brass table stands for instant smartphone tap-to-view.",
            badge: "TABLE HARDWARE",
        },
        {
            title: "Zero-App WebAR Architecture",
            desc: "100% browser-native WebGL 2.0. Runs on native iOS ARKit and Android ARCore without App Store downloads.",
            badge: "ZERO FRICTION",
        },
        {
            title: "Sub-200ms Edge Delivery",
            desc: "Sub-1.5 MB compressed GLB/USDZ assets served across high-speed Indian edge CDNs for instantaneous 4G load.",
            badge: "SUB-1.5MB",
        },
        {
            title: "Google 3D Search Indexing",
            desc: "Schema.org 3DModel and Knowledge Graph integration for direct Google Maps and Google Search rich dish previews.",
            badge: "GOOGLE 3D",
        },
    ];

    return (
        <section className="py-16 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-stone">
            <div className="max-w-7xl mx-auto flex flex-col gap-10">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-studio-hairline font-mono text-xs">
                    <div className="flex items-center gap-2 text-studio-copper font-semibold">
                        <Cpu className="w-4 h-4" />
                        <span>HARDWARE & INFRASTRUCTURE STANDARDS</span>
                    </div>
                    <div className="text-studio-oyster">
                        TESTED ON 10,000+ SIMULTANEOUS DINER SESSIONS
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {specs.map((item, i) => (
                        <div
                            key={i}
                            className="p-5 rounded border border-studio-hairline bg-studio-canvas flex flex-col justify-between"
                        >
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between font-mono text-[10px]">
                                    <span className="px-2 py-0.5 rounded bg-studio-surface text-studio-copper border border-studio-hairline font-bold">
                                        {item.badge}
                                    </span>
                                </div>
                                <h3 className="font-mono text-sm font-bold text-studio-cream">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-studio-oyster font-[#9BA1AE] font-sans leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-studio-hairline flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                                <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                                <span>Verified Pipeline</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
