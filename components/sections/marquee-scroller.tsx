"use client";

import { motion } from "framer-motion";

export function MarqueeScroller() {
    return (
        <section className="w-full bg-brand-black py-10 overflow-hidden">
            <div className="overflow-hidden flex whitespace-nowrap py-10 md:py-20 border-y border-white/5 bg-brand-dark">
                <motion.div 
                    className="flex flex-nowrap font-bold text-[clamp(2.5rem,8vw,9rem)] font-heading uppercase tracking-tighter"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                >
                    <span className="block px-4 md:px-8 text-transparent text-stroke shrink-0">
                        AR EXPERIENCES • IMMERSIVE WEB • 3D MENUS • INTERACTION DESIGN • FUTURE OF HOSPITALITY • 
                    </span>
                    <span className="block px-4 md:px-8 text-transparent text-stroke shrink-0">
                        AR EXPERIENCES • IMMERSIVE WEB • 3D MENUS • INTERACTION DESIGN • FUTURE OF HOSPITALITY • 
                    </span>
                    <span className="block px-4 md:px-8 text-transparent text-stroke shrink-0">
                        AR EXPERIENCES • IMMERSIVE WEB • 3D MENUS • INTERACTION DESIGN • FUTURE OF HOSPITALITY • 
                    </span>
                </motion.div>
            </div>
            <div className="overflow-hidden flex whitespace-nowrap py-10 md:py-20 border-b border-white/5 bg-brand-dark">
                <motion.div 
                    className="flex flex-nowrap font-bold text-[clamp(2.5rem,8vw,9rem)] font-heading uppercase tracking-tighter"
                    animate={{ x: ["-50%", "0%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                >
                    <span className="block px-4 md:px-8 text-transparent text-stroke shrink-0">
                        PREMIUM DIGITAL EXPERIENCES • CINEMATIC STORYTELLING • HIGH END BRANDS • 
                    </span>
                    <span className="block px-4 md:px-8 text-transparent text-stroke shrink-0">
                        PREMIUM DIGITAL EXPERIENCES • CINEMATIC STORYTELLING • HIGH END BRANDS • 
                    </span>
                    <span className="block px-4 md:px-8 text-transparent text-stroke shrink-0">
                        PREMIUM DIGITAL EXPERIENCES • CINEMATIC STORYTELLING • HIGH END BRANDS • 
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
