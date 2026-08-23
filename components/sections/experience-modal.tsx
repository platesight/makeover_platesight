"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Smartphone, CheckCircle2, Sparkles, ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface ExperienceModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ExperienceModal({ isOpen, onClose }: ExperienceModalProps) {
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

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="experience-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-hidden"
                >
                    <motion.div
                        key="experience-modal-content"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        className="relative w-full max-w-4xl max-h-[90vh] bg-[#12141A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col text-[#F4F1EA]"
                    >
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0A0B0E]">
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-terracotta font-semibold tracking-telemetry uppercase">
                                // THE DINING EXPERIENCE
                            </span>
                            <span className="text-[#9BA1AE] text-xs font-mono">•</span>
                            <span className="text-xs font-mono text-[#9BA1AE]">ZERO-APP WebAR</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-full hover:bg-white/10 text-[#9BA1AE] hover:text-[#F4F1EA] transition-colors"
                            aria-label="Close modal"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Modal Body */}
                    <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(90vh-140px)] flex flex-col gap-8">
                        {/* Video / Visual Simulation Frame */}
                        <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-[#0A0B0E] shadow-inner flex items-center justify-center group">
                            <Image
                                src="/images/platesight_phone.png"
                                alt="PlateSight AR Table Experience"
                                fill
                                sizes="(max-width: 768px) 100vw, 800px"
                                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-transparent" />
                            
                            <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
                                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-gold shadow-xl border border-white/20">
                                    <Play className="w-7 h-7 ml-1 fill-gold" />
                                </div>
                                <span className="font-editorial text-2xl text-[#F4F1EA]">
                                    Dine in Augmented Reality
                                </span>
                                <span className="font-mono text-xs text-gold tracking-wide">
                                    NFC TAP → INSTANT SAFARI / CHROME 3D VIEW
                                </span>
                            </div>
                        </div>

                        {/* 3 Step Breakdown */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="p-4 rounded-xl bg-[#0A0B0E] border border-white/6 flex flex-col gap-2">
                                <span className="font-mono text-xs text-gold font-bold">01 / TAP OR SCAN</span>
                                <h4 className="font-sans text-sm font-bold text-[#F4F1EA]">Zero App Friction</h4>
                                <p className="font-sans text-xs text-[#9BA1AE] leading-relaxed">
                                    Diner simply touches their phone to the table stand or scans with camera app.
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-[#0A0B0E] border border-white/6 flex flex-col gap-2">
                                <span className="font-mono text-xs text-gold font-bold">02 / 360° INSPECT</span>
                                <h4 className="font-sans text-sm font-bold text-[#F4F1EA]">Tactile Exploration</h4>
                                <p className="font-sans text-xs text-[#9BA1AE] leading-relaxed">
                                    Rotate the 3D twin, inspect ingredients, portion sizing, and garnishes in 4K detail.
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-[#0A0B0E] border border-white/6 flex flex-col gap-2">
                                <span className="font-mono text-xs text-gold font-bold">03 / PROJECT IN AR</span>
                                <h4 className="font-sans text-sm font-bold text-[#F4F1EA]">1:1 Scale Reality</h4>
                                <p className="font-sans text-xs text-[#9BA1AE] leading-relaxed">
                                    Project true-to-life dish right onto the table with accurate lighting and reflections.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="p-4 px-6 border-t border-white/10 bg-[#0A0B0E] flex items-center justify-between">
                        <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline-block">
                            Turnaround: 45 min kitchen scan · Live on tables next day
                        </span>
                        <a
                            href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20book%20an%20on-site%20demo."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-terracotta text-white font-sans text-xs font-semibold hover:bg-terracotta-dark transition-colors shadow-sm ml-auto"
                        >
                            <span>Book Kitchen Demo</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
);
}
