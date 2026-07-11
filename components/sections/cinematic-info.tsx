"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ModelShowcase = dynamic(
    () => import("@/components/sections/model-showcase").then((mod) => mod.ModelShowcase),
    { ssr: false }
);

export function CinematicInfo() {
    return (
        <>
            {/* Cinematic Text Reveal Section */}
            <section className="relative w-full bg-brand-black text-brand-light py-20 md:py-48 px-6 md:px-12 lg:px-24 overflow-hidden">
                <div className="absolute inset-0 w-full h-full pointer-events-none opacity-20 mix-blend-screen">
                    <div className="w-full h-[150%] -top-[25%] relative">
                        <div className="absolute inset-0 bg-blue-500/10 blur-[100px]"></div>
                    </div>
                </div>
                
                <div className="relative z-10 max-w-6xl mx-auto flex flex-col">
                    <motion.div 
                        initial={{ opacity: 0.1, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="mb-12 md:mb-24"
                    >
                        <h2 className="text-[clamp(2rem,6vw,5rem)] font-medium tracking-tight">Technology should feel immersive.</h2>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0.1, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="mb-12 md:mb-24"
                    >
                        <h2 className="text-[clamp(2rem,6vw,5rem)] font-medium tracking-tight">Not static.</h2>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0.1, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="mb-12 md:mb-24"
                    >
                        <h2 className="text-[clamp(2rem,6vw,5rem)] font-medium tracking-tight">Not forgettable.</h2>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0.1, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="mb-12 md:mb-24"
                    >
                        <h2 className="text-[clamp(2rem,6vw,5rem)] font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gold to-white drop-shadow-[0_2px_15px_rgba(218,165,32,0.15)] py-1">
                            That&#39;s why PlateSight exists.
                        </h2>
                    </motion.div>
                </div>
                
                <div className="absolute top-1/2 right-12 md:right-24 w-32 h-32 bg-blue-500/30 rounded-full blur-[80px] pointer-events-none"></div>
            </section>

            {/* Bento Box / The Founder Layout Section */}
            <section className="relative w-full min-h-screen bg-brand-black flex items-center justify-center py-24 px-6 md:px-12 lg:px-24">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] overflow-hidden rounded-sm"
                    >
                        {/* Blue overlay glow */}
                        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay z-10 pointer-events-none" />
                        {/* 3D Model fills the full column */}
                        <ModelShowcase fill />
                        {/* Bottom gradient fade */}
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-70 z-20 pointer-events-none" />
                    </motion.div>
                    
                    <div className="flex flex-col justify-center text-center lg:text-left items-center lg:items-start">
                        <motion.h3 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 0.5 }}
                            viewport={{ once: true }}
                            className="text-xs md:text-sm tracking-[0.3em] uppercase mb-6 md:mb-8"
                        >
                            The Product
                        </motion.h3>
                        
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-[clamp(1.75rem,5vw,3rem)] font-light leading-tight mb-6 md:mb-8"
                        >
                            Bridging the gap between <span className="font-bold">physical menus</span> and <span className="font-bold italic">digital immersion</span>.
                        </motion.h2>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 0.7 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-[clamp(1rem,2vw,1.25rem)] font-light mb-10 md:mb-12 leading-relaxed max-w-2xl"
                        >
                            We specialize in transforming traditional hospitality into premium interactive experiences. No downloads, no friction—just seamless AR interaction right from the browser.
                        </motion.p>
                        
                        <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-lg">
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="glass p-4 md:p-6 rounded-lg transition-transform duration-500 hover:scale-105"
                            >
                                <div className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">10+</div>
                                <div className="text-[10px] md:text-sm font-light opacity-60 uppercase tracking-widest leading-tight whitespace-pre-line">Immersive<br/>Experiences</div>
                            </motion.div>
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="glass p-4 md:p-6 rounded-lg transition-transform duration-500 hover:scale-105"
                            >
                                <div className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">3D</div>
                                <div className="text-[10px] md:text-sm font-light opacity-60 uppercase tracking-widest leading-tight whitespace-pre-line">Interactive<br/>Concepts</div>
                            </motion.div>
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="glass p-4 md:p-6 rounded-lg transition-transform duration-500 hover:scale-105"
                            >
                                <div className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">AR</div>
                                <div className="text-[10px] md:text-sm font-light opacity-60 uppercase tracking-widest leading-tight whitespace-pre-line">Premium<br/>Interfaces</div>
                            </motion.div>
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="glass p-4 md:p-6 rounded-lg transition-transform duration-500 hover:scale-105"
                            >
                                <div className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">0s</div>
                                <div className="text-[10px] md:text-sm font-light opacity-60 uppercase tracking-widest leading-tight whitespace-pre-line">App Download<br/>Required</div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
