"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Smartphone, Sparkles, RotateCcw, AlertCircle, QrCode, Camera } from "lucide-react";
import { PlainThreeViewer } from "@/components/ui/plain-three-viewer";
import { R2_MODELS } from "@/lib/models";
import { isMobile, isARSupported } from "@/lib/device";

export interface ModelViewerModalProps {
    isOpen: boolean;
    onClose: () => void;
    modelUrl?: string;
    iosModelUrl?: string;
    title?: string;
    description?: string;
    price?: string;
}

export function ModelViewerModal({
    isOpen,
    onClose,
    modelUrl = R2_MODELS.pasta,
    iosModelUrl,
    title = "PlateSight 3D Food Experience",
    description = "Interactive photorealistic 3D food presentation with Augmented Reality view.",
    price,
}: ModelViewerModalProps) {
    const [mobileDevice, setMobileDevice] = useState(false);
    const [showQrCode, setShowQrCode] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        setMobileDevice(isMobile());
    }, []);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const handleTriggerAR = () => {
        if (typeof window === "undefined") return;
        const fullUrl = window.location.origin + (modelUrl.startsWith("/") ? modelUrl : `/${modelUrl}`);
        const intentUrl = `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(
            fullUrl
        )}&mode=ar_only#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;end;`;
        window.location.href = intentUrl;
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-md overflow-hidden"
            >
                {/* Modal Container */}
                <motion.div
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.96, opacity: 0 }}
                    className="relative w-full max-w-5xl h-[88vh] bg-studio-canvas border border-studio-copper/40 rounded-lg shadow-2xl flex flex-col overflow-hidden"
                >
                    {/* Header bar */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-studio-hairline bg-studio-stone font-mono text-xs">
                        <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded bg-studio-canvas border border-studio-copper/40 flex items-center justify-center text-studio-copper">
                                <Camera className="w-3.5 h-3.5" />
                            </div>
                            <div>
                                <h3 className="font-editorial text-lg text-studio-cream font-normal">{title}</h3>
                                <p className="text-[10px] text-studio-copper tracking-mono-code uppercase">PlateSight Optical Inspector</p>
                            </div>
                        </div>

                        {/* Price Tag & Close Button */}
                        <div className="flex items-center gap-3">
                            {price && (
                                <span className="px-2.5 py-1 text-xs rounded bg-studio-surface text-studio-copper border border-studio-copper/30 font-semibold">
                                    {price}
                                </span>
                            )}
                            <button
                                onClick={onClose}
                                className="p-2 rounded bg-studio-canvas hover:bg-studio-surface text-studio-oyster hover:text-studio-cream transition-colors border border-studio-hairline"
                                aria-label="Close modal"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center overflow-hidden bg-studio-canvas optical-grid">
                        {/* Plain Three.js Viewer */}
                        <PlainThreeViewer
                            modelUrl={modelUrl}
                            alt={title}
                            className="w-full h-full"
                        />

                        {/* Controls & Hints Overlay */}
                        <div className="absolute bottom-4 left-6 right-6 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-none z-10">
                            {/* Rotation hint */}
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-studio-stone/90 border border-studio-hairline text-studio-oyster text-xs font-mono backdrop-blur-md">
                                <RotateCcw className="w-3.5 h-3.5 text-studio-copper" />
                                <span>360° Drag rotate • Pinch zoom</span>
                            </div>

                            {/* Desktop vs Mobile AR Controls */}
                            <div className="pointer-events-auto flex items-center gap-3">
                                {!mobileDevice ? (
                                    <div className="flex items-center gap-3 font-mono text-xs">
                                        <button
                                            onClick={() => setShowQrCode(!showQrCode)}
                                            className="px-4 py-2 rounded bg-studio-copper text-studio-canvas font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all flex items-center gap-2"
                                        >
                                            <QrCode className="w-4 h-4" />
                                            <span>VIEW ON PHONE (QR)</span>
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleTriggerAR}
                                        className="px-5 py-2.5 rounded bg-studio-copper text-studio-canvas font-mono font-bold text-xs tracking-loose-spec hover:bg-studio-copper-light transition-all flex items-center gap-2"
                                    >
                                        <Smartphone className="w-4 h-4" />
                                        <span>PROJECT ON TABLE (AR)</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Desktop QR Code Overlay Modal */}
                        {showQrCode && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="absolute z-30 p-6 rounded-lg bg-studio-stone border border-studio-copper/40 shadow-2xl flex flex-col items-center gap-3 text-center max-w-xs font-mono"
                            >
                                <button
                                    onClick={() => setShowQrCode(false)}
                                    className="absolute top-2 right-2 p-1 text-studio-oyster hover:text-studio-cream"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <div className="w-44 h-44 bg-white p-3 rounded flex items-center justify-center border-2 border-studio-copper/30">
                                    <img
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                                            typeof window !== "undefined" ? window.location.href : "https://platesight.in"
                                        )}`}
                                        alt="Scan QR for AR View"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <p className="text-[11px] text-studio-cream">
                                    Scan with iPhone or Android camera to project this dish in AR on your table.
                                </p>
                            </motion.div>
                        )}
                    </div>

                    {/* Footer description */}
                    {description && (
                        <div className="px-6 py-3 border-t border-studio-hairline bg-studio-stone text-center font-mono text-xs text-studio-oyster">
                            <p>{description}</p>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
