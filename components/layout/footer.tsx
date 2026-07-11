import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Footer() {
    return (
        <footer id="contact" className="w-full relative bg-brand-black pt-32 pb-10 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="absolute inset-0 w-full h-full opacity-10 pointer-events-none mix-blend-screen">
                <div className="absolute inset-0 bg-blue-500/20 blur-[120px]"></div>
            </div>
            
            <div className="max-w-7xl mx-auto flex flex-col relative z-10">
                <div className="mb-24">
                    <h2 className="text-[clamp(3rem,9vw,9rem)] leading-[0.85] font-bold font-heading uppercase tracking-tighter hover-trigger cursor-none text-brand-light">
                        Let&#39;s Build <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-700">
                            Something
                        </span><br/>
                        <span className="italic font-light">Immersive.</span>
                    </h2>
                </div>
                
                <div className="border-t border-white/10 pt-16 mt-16 md:mt-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
                        
                        {/* WhatsApp / Contact Card */}
                        <a 
                            href="https://wa.me/918669483266" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="glass p-8 rounded-3xl relative group overflow-hidden cursor-none hover-trigger flex flex-col justify-between h-[240px] md:h-[280px]"
                        >
                            <div className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 transition-colors duration-500"></div>
                            <div className="absolute -inset-[100%] bg-gradient-to-t from-green-400/20 to-transparent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>
                            <div className="relative z-10 flex justify-between items-start">
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight group-hover:text-green-300 transition-colors">WhatsApp</h3>
                                <ArrowUpRight className="w-6 h-6 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                            </div>
                            <p className="relative z-10 text-sm md:text-base font-light opacity-70 group-hover:opacity-100 transition-opacity max-w-[200px]">
                                Instant messaging for sales and inquiries.
                            </p>
                        </a>
                        
                        {/* Instagram Card */}
                        <a 
                            href="https://www.instagram.com/platesight_" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="glass p-8 rounded-3xl relative group overflow-hidden cursor-none hover-trigger flex flex-col justify-between h-[240px] md:h-[280px]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-pink-500/0 to-orange-500/0 group-hover:from-purple-500/20 group-hover:via-pink-500/20 group-hover:to-orange-500/20 transition-colors duration-700"></div>
                            <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/15 to-transparent -rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none blur-sm"></div>
                            <div className="relative z-10 flex justify-between items-start">
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-orange-400 transition-all duration-300">Instagram</h3>
                                <ArrowUpRight className="w-6 h-6 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                            </div>
                            <p className="relative z-10 text-sm md:text-base font-light opacity-70 group-hover:opacity-100 transition-opacity max-w-[220px]">
                                Creative visuals, cinematic edits, and digital identity.
                            </p>
                        </a>
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-[10px] md:text-xs tracking-[0.2em] uppercase font-light">
                        <p className="max-w-xs md:text-left">Built with creativity, interaction, and obsession for detail.</p>
                        <p className="text-sm font-bold tracking-widest uppercase mt-4 md:text-right">
                            PlateSight <span className="opacity-50 font-light">• &copy; {new Date().getFullYear()}</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
