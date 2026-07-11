"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative w-full min-h-[100svh] flex flex-col justify-center lg:justify-end pb-12 lg:pb-24 px-6 md:px-12 lg:px-24 overflow-hidden pt-24 lg:pt-0">

            {/* Typography & CTA */}
            <div className="z-10 w-full max-w-7xl mx-auto flex flex-col items-center text-center lg:items-start lg:text-left">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="overflow-hidden mb-4 lg:mb-6"
                >
                    <p className="text-xs md:text-sm lg:text-base tracking-[0.3em] uppercase opacity-60 font-medium">PlateSight</p>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="overflow-hidden w-full max-w-full"
                >
                    <h1 className="text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] font-bold font-heading uppercase tracking-tighter mb-6 lg:mb-8 text-brand-light">
                        The Future of <br className="hidden sm:block"/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600">
                            Restaurant Menus
                        </span>
                    </h1>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col lg:flex-row items-center lg:items-end justify-between w-full mt-4 lg:mt-12 gap-8 lg:gap-12"
                >
                    <p className="max-w-[280px] sm:max-w-md lg:max-w-lg text-[clamp(1rem,2vw,1.25rem)] font-light opacity-70 leading-relaxed text-balance">
                        Building immersive AR-powered experiences for hospitality and modern brands. No apps, just magic.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8">
                        <Link href="#work" className="hover-trigger group flex items-center gap-3 text-xs md:text-sm tracking-widest uppercase pb-2 border-b border-white/20 hover:border-white transition-colors">
                            <span>View Work</span>
                            <ArrowDownRight className="w-4 h-4 group-hover:-rotate-45 transition-transform duration-500" />
                        </Link>
                        <Link href="#contact" className="hover-trigger group flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border border-white/20 hover:bg-white hover:text-black transition-colors duration-500 shrink-0">
                            <span className="text-[10px] md:text-xs tracking-widest uppercase">Contact</span>
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden lg:flex"
            >
                <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-white to-transparent"></div>
                <span className="text-[8px] md:text-[10px] tracking-widest uppercase writing-vertical">Scroll</span>
            </motion.div>
        </section>
    );
}
