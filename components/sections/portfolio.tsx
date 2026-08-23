"use client";

import { useState } from "react";
import { ExternalLink, RefreshCw, Smartphone, ShieldCheck, Compass, Sparkles } from "lucide-react";

export function Portfolio() {
    const [iframeLoaded, setIframeLoaded] = useState(false);
    const [iframeKey, setIframeKey] = useState(0);

    const handleRefresh = () => {
        setIframeLoaded(false);
        setIframeKey((prev) => prev + 1);
    };

    return (
        <section id="work" className="relative bg-[#0A0B0E] text-[#F4F1EA] py-24 px-4 sm:px-8 md:px-12 border-b border-white/8 overflow-hidden">
            {/* Background subtle radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold/5 blur-[140px] pointer-events-none rounded-full" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold font-mono text-xs uppercase tracking-mono-code mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Live Production Deployment</span>
                        </div>
                        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F4F1EA] leading-tight">
                            Experience the live <em className="italic text-gold font-normal">WebAR menu.</em>
                        </h2>
                        <p className="font-sans text-[#9BA1AE] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
                            Interact with the live production deployment running on <strong className="text-[#F4F1EA] font-medium">demo.platesight.in</strong> directly inside the viewport below, or open it full-screen.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="https://demo.platesight.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-[#0A0B0E] font-sans text-xs font-semibold hover:bg-gold-light transition-all shadow-lg active:scale-95"
                        >
                            <span>Open Demo Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </div>
                </div>

                {/* Embedded Live Demo Site Viewport */}
                <div className="relative rounded-2xl bg-[#08090C] border border-white/12 shadow-2xl overflow-hidden backdrop-blur-xl">
                    {/* Browser Toolbar Header */}
                    <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#0F1117] border-b border-white/10 text-xs font-mono text-[#9BA1AE]">
                        <div className="flex items-center gap-2">
                            {/* Window dots */}
                            <div className="flex items-center gap-1.5 mr-3">
                                <span className="w-3 h-3 rounded-full bg-[#FF5F56]/80 border border-[#E0443E]/50" />
                                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/80 border border-[#DEA123]/50" />
                                <span className="w-3 h-3 rounded-full bg-[#27C93F]/80 border border-[#1AAB29]/50" />
                            </div>
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 hidden sm:block" />
                            <span className="text-[#F4F1EA] font-medium text-ellipsis overflow-hidden whitespace-nowrap">
                                https://demo.platesight.in
                            </span>
                        </div>

                        {/* Status badge & Toolbar Controls */}
                        <div className="flex items-center gap-3 shrink-0">
                            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px]">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span>LIVE DEPLOYMENT</span>
                            </div>

                            <button
                                onClick={handleRefresh}
                                title="Reload Demo"
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#9BA1AE] hover:text-[#F4F1EA] transition-colors border border-white/5"
                            >
                                <RefreshCw className={`w-3.5 h-3.5 ${!iframeLoaded ? "animate-spin" : ""}`} />
                            </button>

                            <a
                                href="https://demo.platesight.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[#F4F1EA] transition-colors border border-white/5 text-[11px]"
                            >
                                <span>Launch Fullscreen</span>
                                <ExternalLink className="w-3 h-3 text-gold" />
                            </a>
                        </div>
                    </div>

                    {/* Iframe Viewport Container */}
                    <div className="relative w-full h-[540px] sm:h-[640px] md:h-[720px] bg-[#0A0B0E]">
                        {/* Loading Spinner overlay while iframe loads */}
                        {!iframeLoaded && (
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#08090C] text-[#9BA1AE] gap-3">
                                <div className="w-8 h-8 rounded-full border-2 border-gold/20 border-t-gold animate-spin" />
                                <span className="font-mono text-xs text-gold uppercase tracking-wider">
                                    Connecting to demo.platesight.in...
                                </span>
                            </div>
                        )}

                        <iframe
                            key={iframeKey}
                            src="https://demo.platesight.in"
                            title="PlateSight Live Demo Site"
                            onLoad={() => setIframeLoaded(true)}
                            className="w-full h-full border-0"
                            allow="camera; accelerometer; gyroscope; magnetometer; vr; xr-spatial-tracking"
                            loading="lazy"
                        />
                    </div>

                    {/* Bottom Metadata Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-[#0F1117] border-t border-white/10 text-xs font-mono text-[#9BA1AE]">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1.5">
                                <Compass className="w-3.5 h-3.5 text-gold" />
                                <span>WebGL 2.0 & WebAR Active</span>
                            </span>
                            <span className="hidden sm:inline text-white/20">•</span>
                            <span className="hidden sm:inline">Sub-1.5MB 3D Digital Twins</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <span>Instant WebAR Table Activation</span>
                            <span className="text-white/20">•</span>
                            <span className="text-gold font-bold">100% Zero App Download</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
