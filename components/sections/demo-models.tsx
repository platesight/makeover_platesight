"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Smartphone, QrCode, RotateCcw, X, Check, Eye } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PlainThreeViewer } from "@/components/ui/plain-three-viewer";
import { R2_MODELS } from "@/lib/models";
import { isMobile } from "@/lib/device";

interface DishModel {
    id: string;
    name: string;
    category: string;
    price: string;
    modelUrl: string;
    imageUrl: string;
    description: string;
    tag: string;
    arSupported: boolean;
}

const DEMO_DISHES: DishModel[] = [
    {
        id: "pasta",
        name: "Truffle Tagliatelle",
        category: "Fine Dining Italian",
        price: "₹590",
        modelUrl: R2_MODELS.pasta,
        imageUrl: "/images/dishes/pasta.webp",
        description: "Handcrafted egg pasta tossed in black truffle cream sauce, aged Parmigiano Reggiano, and fresh herbs.",
        tag: "Photorealistic Digital Twin",
        arSupported: true,
    },
    {
        id: "samosa",
        name: "Artisanal Punjabi Samosa",
        category: "Gourmet Streetfood",
        price: "₹340",
        modelUrl: R2_MODELS.samosa,
        imageUrl: "/images/dishes/pasta.webp",
        description: "Golden flaky pastry filled with spiced potatoes, crushed coriander seeds, and tangy tamarind dip.",
        tag: "Crisp PBR Texture",
        arSupported: true,
    },
    {
        id: "coolburg-beer",
        name: "Coolburg Amber Draught",
        category: "Craft Brewery",
        price: "₹320",
        modelUrl: R2_MODELS.coolburgBeer,
        imageUrl: "/images/dishes/pinkmonster.jpg",
        description: "Signature cold-filtered amber brew in custom frost-embossed glassware with liquid refraction.",
        tag: "Liquid Shader Engine",
        arSupported: true,
    },
    {
        id: "pink-monster",
        name: "Pink Monster Craft Brew",
        category: "Artisanal Beverage",
        price: "₹280",
        modelUrl: R2_MODELS.pinkMonster,
        imageUrl: "/images/dishes/pinkmonster.jpg",
        description: "Refreshing berry craft brew served in custom-calibrated glassware with vibrant natural illumination.",
        tag: "Craft Beverage",
        arSupported: true,
    },
    {
        id: "white-monster",
        name: "White Monster Ultra",
        category: "Specialty Draught",
        price: "₹290",
        modelUrl: R2_MODELS.whiteMonster,
        imageUrl: "/images/dishes/pinkmonster.jpg",
        description: "Zero sugar citrus brew calibrated with sub-millimeter label photogrammetry.",
        tag: "Precision Capture",
        arSupported: true,
    },
];

export function DemoModels() {
    const [selectedDish, setSelectedDish] = useState<DishModel>(DEMO_DISHES[0]);
    const [showQrModal, setShowQrModal] = useState(false);
    const [isMobileDevice, setIsMobileDevice] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        setIsMobileDevice(isMobile());
    }, []);

    const handleSelectDish = (dish: DishModel) => {
        if (dish.id === selectedDish.id) return;
        setSelectedDish(dish);
    };

    const handleTriggerAR = () => {
        if (isMobileDevice) {
            const fullUrl = window.location.origin + (selectedDish.modelUrl.startsWith("/") ? selectedDish.modelUrl : `/${selectedDish.modelUrl}`);
            const intentUrl = `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(
                fullUrl
            )}&mode=ar_only#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;end;`;
            window.location.href = intentUrl;
        } else {
            setShowQrModal(true);
        }
    };

    return (
        <section className="relative py-24 md:py-36 bg-brand-black border-b border-white/10 overflow-hidden" id="demo">
            {/* Background Lighting */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-purple-900/20 via-AGVILLA-gold/15 to-transparent blur-[130px] rounded-full pointer-events-none -z-10" />

            <Container>
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-AGVILLA-gold/10 border border-AGVILLA-gold/30 text-AGVILLA-gold text-xs font-semibold uppercase tracking-widest">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Interactive 3D Menu Showcase</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight">
                        Experience Food in <span className="text-[#E5C158]">Photorealistic WebAR</span>
                    </h2>
                    <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed">
                        Rotate in 360°, inspect high-resolution textures, and place photorealistic dishes onto your dining table with zero app downloads.
                    </p>
                </div>

                {/* Dish Selector Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                    {DEMO_DISHES.map((dish) => {
                        const active = dish.id === selectedDish.id;
                        return (
                            <button
                                key={dish.id}
                                onClick={() => handleSelectDish(dish)}
                                className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 border ${
                                    active
                                        ? "bg-AGVILLA-gold text-black border-AGVILLA-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                                        : "bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:text-white"
                                }`}
                            >
                                <span>{dish.name}</span>
                                {active && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                            </button>
                        );
                    })}
                </div>

                {/* Main 3D Model Viewer Canvas Container */}
                <div className="relative max-w-5xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-neutral-900/90 via-neutral-950 to-black p-4 md:p-8 shadow-[0_25px_100px_rgba(0,0,0,0.9)] overflow-hidden">
                    
                    {/* Top Info Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                        <div>
                            <span className="text-[11px] font-bold text-AGVILLA-gold uppercase tracking-widest">
                                {selectedDish.category} • {selectedDish.tag}
                            </span>
                            <h3 className="text-2xl md:text-3xl font-serif text-white mt-1">
                                {selectedDish.name}
                            </h3>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-2xl font-bold font-serif text-AGVILLA-gold px-4 py-1.5 rounded-full bg-AGVILLA-gold/10 border border-AGVILLA-gold/30">
                                {selectedDish.price}
                            </span>
                        </div>
                    </div>

                    {/* 3D Canvas / Model-Viewer Box */}
                    <div className="relative w-full h-[400px] sm:h-[500px] my-6 rounded-2xl bg-neutral-950/80 border border-white/10 overflow-hidden flex items-center justify-center">
                        <PlainThreeViewer
                            key={selectedDish.id}
                            modelUrl={selectedDish.modelUrl}
                            alt={selectedDish.name}
                            className="w-full h-full"
                        />

                        {/* Interactive Hints Overlay */}
                        <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-white/10 text-gray-300 text-xs backdrop-blur-md pointer-events-none">
                            <RotateCcw className="w-3.5 h-3.5 text-AGVILLA-gold" />
                            <span>360° Drag to rotate • Pinch to zoom</span>
                        </div>
                    </div>

                    {/* Bottom Controls & Description */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
                        <p className="text-sm text-gray-300 font-light max-w-xl leading-relaxed">
                            {selectedDish.description}
                        </p>

                        <button
                            onClick={handleTriggerAR}
                            className="w-full md:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-AGVILLA-gold to-amber-500 text-black font-bold text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all flex items-center justify-center gap-3 shrink-0"
                        >
                            {isMobileDevice ? <Smartphone className="w-5 h-5" /> : <QrCode className="w-5 h-5" />}
                            <span>{isMobileDevice ? "View in AR on Table" : "View in AR (Scan QR)"}</span>
                        </button>
                    </div>
                </div>
            </Container>

            {/* Desktop QR Modal Popup */}
            <AnimatePresence>
                {showQrModal && (
                    <motion.div
                        key="demo-qr-modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                        onClick={() => setShowQrModal(false)}
                    >
                        <motion.div
                            key="demo-qr-modal-content"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-sm p-6 rounded-3xl bg-neutral-900 border border-AGVILLA-gold/40 shadow-2xl flex flex-col items-center text-center space-y-4"
                        >
                            <button
                                onClick={() => setShowQrModal(false)}
                                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 text-gray-400 hover:text-white"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="w-10 h-10 rounded-full bg-AGVILLA-gold/20 flex items-center justify-center text-AGVILLA-gold">
                                <QrCode className="w-5 h-5" />
                            </div>

                            <div>
                                <h4 className="text-lg font-serif text-white">Scan to View in WebAR</h4>
                                <p className="text-xs text-gray-400 mt-1">
                                    Open your iOS or Android camera and point at this code to preview <span className="text-AGVILLA-gold font-semibold">{selectedDish.name}</span> on your table.
                                </p>
                            </div>

                            <div className="p-3 bg-white rounded-2xl border-4 border-AGVILLA-gold/30">
                                <img
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                                        typeof window !== "undefined" ? window.location.href : "https://platesight.in"
                                    )}`}
                                    alt="Scan for AR"
                                    className="w-48 h-48 object-contain"
                                />
                            </div>

                            <p className="text-[11px] text-gray-500">
                                Powered by PlateSight WebXR Engine • No App Required
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
