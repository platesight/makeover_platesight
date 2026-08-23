import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight, Compass } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export function Footer() {
    return (
        <footer className="bg-[#08090C] text-[#F4F1EA] border-t border-white/10 py-16 sm:py-20 px-4 sm:px-8 md:px-12 relative overflow-hidden">
            {/* Subtle background texture */}
            <div className="absolute inset-0 paper-grain-dark opacity-30 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Main 4-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-14 border-b border-white/10">
                    
                    {/* Col 1: Brand & Atelier Telemetry (2 cols) */}
                    <div className="lg:col-span-2 flex flex-col gap-5">
                        <Link href="/" className="flex items-center">
                            <Logo variant="gold" size="lg" showTagline={true} />
                        </Link>
                        
                        <p className="text-sm text-[#9BA1AE] leading-relaxed font-sans max-w-sm">
                            On-site culinary 3D photogrammetry and table-activated augmented reality for premium restaurants. We transform physical dishes into tactile digital twins with zero app download friction.
                        </p>

                        <div className="mt-2 flex flex-col gap-2.5 font-mono text-xs text-[#9BA1AE]">
                            <div className="flex items-center gap-2">
                                <Compass className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                                <span className="tracking-wide text-[#F4F1EA]">18.5074° N, 73.8077° E · KOTHRUD RIG LAB</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                                <span>Kothrud, Pune, MH 411038</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                                <a
                                    href="https://wa.me/918669483266"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-gold transition-colors"
                                >
                                    +91 8669483266 (Direct WhatsApp)
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                                <a href="mailto:platesight@gmail.com" className="hover:text-gold transition-colors">
                                    platesight@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Col 2: Pipeline & Systems */}
                    <div className="flex flex-col gap-3.5">
                        <span className="font-mono text-[11px] text-gold tracking-telemetry uppercase font-semibold">
                            // Pipeline
                        </span>
                        <ul className="flex flex-col gap-2 text-xs font-sans text-[#9BA1AE]">
                            <li>
                                <Link href="/services" className="hover:text-[#F4F1EA] transition-colors">
                                    3D Food Photogrammetry
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-[#F4F1EA] transition-colors">
                                    Zero-Install WebAR Engine
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-[#F4F1EA] transition-colors">
                                    NFC & QR Table Hardware
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-[#F4F1EA] transition-colors">
                                    Google Maps 3D SEO
                                </Link>
                            </li>
                            <li>
                                <Link href="/3d-restaurant-menu" className="hover:text-[#F4F1EA] transition-colors">
                                    3D Restaurant Menu Guide
                                </Link>
                            </li>
                            <li>
                                <Link href="/ar-menu-for-restaurants" className="hover:text-[#F4F1EA] transition-colors">
                                    AR Menus Architecture
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 3: Field Coverage (Cities) */}
                    <div className="flex flex-col gap-3.5">
                        <span className="font-mono text-[11px] text-gold tracking-telemetry uppercase font-semibold">
                            // Coverage
                        </span>
                        <ul className="flex flex-col gap-2 text-xs font-sans text-[#9BA1AE]">
                            <li>
                                <Link href="/pune" className="hover:text-[#F4F1EA] transition-colors">
                                    Pune (Baner, KP, Viman Nagar)
                                </Link>
                            </li>
                            <li>
                                <Link href="/mumbai" className="hover:text-[#F4F1EA] transition-colors">
                                    Mumbai (Bandra, Juhu, BKC)
                                </Link>
                            </li>
                            <li>
                                <Link href="/delhi" className="hover:text-[#F4F1EA] transition-colors">
                                    Delhi NCR (CP, Gurgaon, HKV)
                                </Link>
                            </li>
                            <li>
                                <Link href="/bangalore" className="hover:text-[#F4F1EA] transition-colors">
                                    Bangalore (Indiranagar, KRM)
                                </Link>
                            </li>
                            <li>
                                <Link href="/work" className="hover:text-[#F4F1EA] transition-colors">
                                    Selected Spec Archive
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="hover:text-[#F4F1EA] transition-colors">
                                    Rate Card (From ₹3,500/mo)
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 4: Atelier & Legal */}
                    <div className="flex flex-col gap-3.5">
                        <span className="font-mono text-[11px] text-gold tracking-telemetry uppercase font-semibold">
                            // Atelier
                        </span>
                        <ul className="flex flex-col gap-2 text-xs font-sans text-[#9BA1AE]">
                            <li>
                                <Link href="/about" className="hover:text-[#F4F1EA] transition-colors">
                                    The Atelier Story
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-[#F4F1EA] transition-colors">
                                    Request Kitchen Scan
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="hover:text-[#F4F1EA] transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="hover:text-[#F4F1EA] transition-colors">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <a href="/llms.txt" className="hover:text-gold transition-colors inline-flex items-center gap-1">
                                    <span>llms.txt</span>
                                    <ArrowUpRight className="w-3 h-3 text-gold" />
                                </a>
                            </li>
                            <li>
                                <a href="/llms-full.txt" className="hover:text-gold transition-colors inline-flex items-center gap-1">
                                    <span>llms-full.txt</span>
                                    <ArrowUpRight className="w-3 h-3 text-gold" />
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Telemetry Bar */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#9BA1AE]">
                    <div>
                        © {new Date().getFullYear()} PlateSight Studio. Founders: Aditya Raj & Gandhaar Joshi.
                    </div>
                    <div className="flex items-center gap-4 text-[11px]">
                        <span className="text-gold flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                            CAPTURE RIG ONLINE
                        </span>
                        <span className="hidden md:inline-block">•</span>
                        <span className="hidden md:inline-block">PBR 4K / WebGL 2.0 / WebAR QuickLook</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
