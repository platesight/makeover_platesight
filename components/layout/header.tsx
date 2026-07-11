"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed top-6 right-6 md:top-12 md:right-12 z-[100]">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="group relative w-12 h-12 rounded-full border border-white/20 glass flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-500 hover-trigger"
            >
                <span className="sr-only">Toggle Menu</span>
                <div className="flex flex-col gap-[4px] w-4">
                    <span className={cn("w-full h-[1px] bg-current block transition-transform", isOpen && "translate-y-[5px] rotate-45")}></span>
                    <span className={cn("w-full h-[1px] bg-current block transition-opacity", isOpen && "opacity-0")}></span>
                    <span className={cn("w-full h-[1px] bg-current block transition-transform", isOpen && "-translate-y-[5px] -rotate-45")}></span>
                </div>
            </button>
            
            {/* Minimal full screen menu - hidden by default */}
            <div className={cn(
                "fixed inset-0 bg-brand-black/95 backdrop-blur-xl z-[-1] transition-all duration-700 flex flex-col items-center justify-center gap-8",
                isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
                <nav className="flex flex-col items-center gap-6 text-2xl font-light uppercase tracking-widest">
                    <a href="/" onClick={() => setIsOpen(false)} className="hover:text-blue-400 transition-colors">Home</a>
                    <a href="/#work" onClick={() => setIsOpen(false)} className="hover:text-blue-400 transition-colors">Work</a>
                    <a href="/#contact" onClick={() => setIsOpen(false)} className="hover:text-blue-400 transition-colors">Contact</a>
                </nav>
            </div>
        </div>
    );
}
