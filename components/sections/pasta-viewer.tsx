"use client";

import Script from "next/script";
import { motion } from "framer-motion";

export function PastaViewer() {
    return (
        <div className="w-full h-full relative flex flex-col items-center justify-center p-4">
            <Script
                type="module"
                src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
                strategy="lazyOnload"
            />
            {/* Ambient glow */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[70%] h-24 bg-gold/15 blur-[60px] -z-10 rounded-full pointer-events-none" />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[50%] h-16 bg-purple-glow/25 blur-[40px] -z-10 rounded-full pointer-events-none" />

            <motion.div
                className="w-full flex justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                <model-viewer
                    src="/models/pasta8k.glb?v=3"
                    auto-rotate
                    camera-controls
                    disable-zoom
                    interaction-prompt="none"
                    shadow-intensity="1.5"
                    shadow-softness="0.8"
                    exposure="1.0"
                    environment-image="neutral"
                    camera-orbit="30deg 70deg 105%"
                    style={{ width: "100%", height: "340px" }}
                />
            </motion.div>

            {/* Drag hint */}
            <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground/60 tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-gold/60 animate-pulse" />
                <span>Drag to spin · 3D Interactive Preview</span>
            </div>
        </div>
    );
}
