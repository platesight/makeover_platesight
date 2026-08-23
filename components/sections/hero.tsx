"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, ArrowUpRight, RotateCcw, Smartphone, Compass, Sparkles, CheckCircle2 } from "lucide-react";
import { ExperienceModal } from "@/components/sections/experience-modal";
import { ModelViewerModal } from "@/components/menu/model-viewer-modal";
import { PlainThreeViewer } from "@/components/ui/plain-three-viewer";
import { R2_MODELS } from "@/lib/models";
import { isMobile } from "@/lib/device";

interface DishSpec {
    id: string;
    ticketNum: string;
    name: string;
    shortName: string;
    restaurant: string;
    cuisine: string;
    modelUrl: string;
    polyCount: string;
    textureRes: string;
    payloadSize: string;
    conversionLift: string;
    description: string;
}

const DISH_CATALOG: DishSpec[] = [
    {
        id: "pasta",
        ticketNum: "SPEC-084",
        name: "Truffle Tagliatelle",
        shortName: "Truffle Pasta",
        restaurant: "The Golden Truffle, Kothrud",
        cuisine: "Handmade Pasta & Truffle Emulsion",
        modelUrl: R2_MODELS.pasta,
        polyCount: "14,200 Tris",
        textureRes: "4K PBR Multi-Pass",
        payloadSize: "1.01 MB",
        conversionLift: "+34% Order Lift",
        description: "Reconstructed from 180 cross-polarized exposures under 5600K studio strobe lighting.",
    },
    {
        id: "samosa",
        ticketNum: "SPEC-102",
        name: "Artisanal Samosa Platter",
        shortName: "Punjabi Samosa",
        restaurant: "Saffron & Spice, Bandra",
        cuisine: "Spiced Potato, Green Chutney & Crisp Pastry",
        modelUrl: R2_MODELS.samosa,
        polyCount: "16,800 Tris",
        textureRes: "4K PBR Albedo",
        payloadSize: "3.82 MB",
        conversionLift: "+38% Add-On Rate",
        description: "Sub-millimeter photogrammetry of flaky pastry crust, tempered potato stuffing, and tamarind glaze.",
    },
    {
        id: "brew",
        ticketNum: "SPEC-057",
        name: "Artisanal Amber Draught",
        shortName: "Amber Draught",
        restaurant: "BrewBurg, Balewadi",
        cuisine: "Craft Brewery Foam & Refraction",
        modelUrl: R2_MODELS.coolburgBeer,
        polyCount: "9,600 Tris",
        textureRes: "2K Liquid Shaders",
        payloadSize: "1.9 MB",
        conversionLift: "+28% Reorder Rate",
        description: "Glass refraction and amber fluid depth calibrated for indoor dining ambient lighting.",
    },
];

export function Hero() {
    const [selectedDish, setSelectedDish] = useState<DishSpec>(DISH_CATALOG[0]);
    const [experienceModalOpen, setExperienceModalOpen] = useState(false);
    const [arModalOpen, setArModalOpen] = useState(false);
    const [mobile, setMobile] = useState(false);

    useEffect(() => {
        setMobile(isMobile());
    }, []);

    const handleSelectDish = (dish: DishSpec) => {
        if (dish.id === selectedDish.id) return;
        setSelectedDish(dish);
    };

    return (
        <section className="relative min-h-[92vh] bg-[#0A0B0E] text-[#F4F1EA] pt-28 pb-20 md:pt-36 md:pb-28 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-between border-b border-white/8">
            {/* Cinematic Hero Background */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.webp"
                    alt="PlateSight Cinematic Restaurant Dining"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center opacity-25 mix-blend-luminosity scale-105 transition-transform duration-1000"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0E]/90 via-[#0A0B0E]/80 to-[#0A0B0E]" />
                <div className="absolute inset-0 paper-grain-dark opacity-30 pointer-events-none" />
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10 my-auto flex flex-col gap-12 lg:gap-16">
                
                {/* Top Coordinates & Precision Micro-Copy */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 text-xs font-mono">
                    <div className="flex items-center gap-2.5 text-gold">
                        <Compass className="w-3.5 h-3.5" />
                        <span className="tracking-telemetry uppercase font-semibold">
                            18.5602° N, 73.7806° E // ATELIER PUNE & MUMBAI
                        </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 text-[#9BA1AE]">
                        <span>CALIBRATION: 5600K RAW</span>
                        <span>•</span>
                        <span>LATENCY: &lt; 0.18s</span>
                        <span>•</span>
                        <span className="text-gold">ZERO APP REQUIRED</span>
                    </div>
                </div>

                {/* Main Hero Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    
                    {/* Left: Editorial Headline & Actions (7 Cols) */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#F4F1EA] leading-[1.06] tracking-tight">
                            Your menu should be something customers <span className="italic text-gold font-normal">experience.</span>
                        </h1>

                        <p className="text-base sm:text-lg text-[#9BA1AE] font-sans leading-relaxed max-w-2xl">
                            PlateSight transforms signature kitchen creations into tactile, sub-millimeter 3D digital twins and table-activated augmented reality for India’s finest dining rooms.
                        </p>

                        {/* CTA Group: Primary "Book a Demo" + Secondary "Watch the Experience" */}
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            {/* Primary CTA */}
                            <a
                                href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I%20would%20like%20to%20book%20a%20demo%20for%20my%20restaurant."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-terracotta text-white font-sans text-sm font-semibold tracking-wide hover:bg-terracotta-dark transition-all duration-200 shadow-md active:scale-[0.98]"
                            >
                                <span>Book a Demo</span>
                                <ArrowUpRight className="w-4 h-4 opacity-90" />
                            </a>

                            {/* Secondary CTA: Explore Live Demo */}
                            <a
                                href="https://demo.platesight.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-[#F4F1EA] border border-white/15 hover:border-gold/50 font-sans text-sm font-medium transition-all duration-200"
                            >
                                <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-[#0A0B0E] transition-colors">
                                    <Compass className="w-3.5 h-3.5" />
                                </div>
                                <span>Explore Live Demo</span>
                            </a>
                        </div>

                        {/* Bottom Metric Badges */}
                        <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-mono text-[#9BA1AE] border-t border-white/10 mt-2">
                            <div>
                                <span className="text-gold font-bold">+34%</span>
                                <span className="ml-1.5">Avg Signature Lift</span>
                            </div>
                            <div>
                                <span className="text-gold font-bold">100%</span>
                                <span className="ml-1.5">Zero App Download</span>
                            </div>
                            <div>
                                <span className="text-gold font-bold">45 min</span>
                                <span className="ml-1.5">Kitchen Setup</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Interactive 3D Turntable Pedestal (5 Cols) */}
                    <div className="lg:col-span-5 relative flex flex-col rounded-2xl bg-[#12141A] border border-white/10 p-5 sm:p-6 shadow-2xl backdrop-blur-md">
                        
                        {/* Dish Selector Tabs */}
                        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-xs">
                            <span className="text-gold font-bold tracking-wide flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                                3D DIGITAL TWIN
                            </span>
                            <span className="text-[#9BA1AE] text-[11px]">{selectedDish.ticketNum}</span>
                        </div>

                        {/* Dish buttons */}
                        <div className="grid grid-cols-3 gap-1.5 my-3">
                            {DISH_CATALOG.map((dish) => {
                                const isActive = dish.id === selectedDish.id;
                                return (
                                    <button
                                        key={dish.id}
                                        onClick={() => handleSelectDish(dish)}
                                        className={`py-1.5 px-2 rounded-lg text-left transition-all font-mono text-[11px] truncate ${
                                            isActive
                                                ? "bg-gold text-[#0A0B0E] font-bold"
                                                : "bg-white/5 text-[#9BA1AE] hover:bg-white/10 hover:text-[#F4F1EA] border border-white/5"
                                        }`}
                                    >
                                        {dish.shortName}
                                    </button>
                                );
                            })}
                        </div>

                        {/* 3D Model Display */}
                        <div className="relative w-full h-[260px] sm:h-[290px] flex items-center justify-center my-auto rounded-xl bg-[#08090C] border border-white/5 overflow-hidden">
                            <PlainThreeViewer
                                key={selectedDish.id}
                                modelUrl={selectedDish.modelUrl}
                                alt={selectedDish.name}
                                className="w-full h-full"
                            />
                        </div>

                        {/* Selected Dish Micro-Data & AR Action */}
                        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-2.5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-editorial text-lg text-[#F4F1EA] leading-tight">
                                        {selectedDish.name}
                                    </h4>
                                    <span className="font-sans text-xs text-[#9BA1AE]">
                                        {selectedDish.restaurant}
                                    </span>
                                </div>
                                <span className="px-2 py-0.5 rounded-full bg-gold/15 text-gold border border-gold/30 font-mono text-[11px] font-bold">
                                    {selectedDish.conversionLift}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1 font-mono text-[10px] text-[#9BA1AE]">
                                <span>TRIS: {selectedDish.polyCount}</span>
                                <span>•</span>
                                <span>MAP: {selectedDish.textureRes}</span>
                                <span>•</span>
                                <span className="text-gold">4G: &lt; 0.2s</span>
                            </div>

                            <button
                                onClick={() => setArModalOpen(true)}
                                className="w-full mt-1 py-2.5 rounded-full bg-white/5 hover:bg-gold text-[#F4F1EA] hover:text-[#0A0B0E] border border-white/15 hover:border-gold font-mono text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-2"
                            >
                                <Smartphone className="w-3.5 h-3.5" />
                                <span>{mobile ? "PROJECT IN AR ON TABLE" : "PROJECT ON PHONE (QR)"}</span>
                            </button>
                        </div>
                    </div>

                </div>

            </div>

            {/* Modals */}
            <ExperienceModal
                isOpen={experienceModalOpen}
                onClose={() => setExperienceModalOpen(false)}
            />

            <ModelViewerModal
                isOpen={arModalOpen}
                onClose={() => setArModalOpen(false)}
                modelUrl={selectedDish.modelUrl}
                title={selectedDish.name}
                description={selectedDish.description}
                price={selectedDish.conversionLift}
            />
        </section>
    );
}
