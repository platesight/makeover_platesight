"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const NAV_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Live Demo", href: "/work" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "Guides", href: "/guides" },
    { name: "Contact", href: "/contact" },
];

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change & unlock scroll
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    // Lock body scroll when mobile menu is open to prevent background bleed/scroll
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 px-4 sm:px-8 md:px-12 flex items-center justify-between",
                scrolled || mobileMenuOpen
                    ? "bg-[#0A0B0E] border-b border-white/10 shadow-lg shadow-black/60"
                    : "bg-[#0A0B0E]/80 backdrop-blur-md border-b border-white/5"
            )}
        >
            {/* Brand / Logo (Always returns to Home /) */}
            <Link href="/" className="flex items-center group">
                <Logo variant="gold" size="md" showTagline={false} />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-7">
                {NAV_LINKS.map((link) => {
                    const isActive =
                        link.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(link.href);

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-sans transition-colors duration-200 py-1 font-medium tracking-tight relative",
                                isActive
                                    ? "text-gold font-semibold"
                                    : "text-[#9BA1AE] hover:text-[#F4F1EA]"
                            )}
                        >
                            {link.name}
                            {isActive && (
                                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Action CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
                <a
                    href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20book%20a%20demo%20for%20my%20restaurant."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta text-white text-xs font-sans font-semibold tracking-wide hover:bg-terracotta-dark transition-all duration-200 shadow-sm active:scale-[0.98]"
                >
                    <span>Book a Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                </a>

                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#F4F1EA] hover:text-gold hover:border-gold/30 transition-all focus:outline-none"
                    aria-label="Toggle navigation menu"
                >
                    {mobileMenuOpen ? <X className="w-5 h-5 text-gold" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Drawer (100% Solid Background & Full Screen Overlay) */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed top-[72px] left-0 right-0 bottom-0 bg-[#0A0B0E] border-t border-white/10 px-6 py-6 flex flex-col justify-between shadow-2xl z-[100] overflow-y-auto">
                    <div className="flex flex-col gap-1">
                        <Link
                            href="/"
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                                "text-base font-sans font-medium py-3.5 border-b border-white/8 flex items-center justify-between transition-colors",
                                pathname === "/" ? "text-gold font-bold" : "text-[#F4F1EA] hover:text-gold"
                            )}
                        >
                            <span>Home Overview</span>
                            <ChevronRight className="w-4 h-4 text-gold/60" />
                        </Link>

                        {NAV_LINKS.map((link) => {
                            const isActive = pathname.startsWith(link.href);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={cn(
                                        "text-base font-sans font-medium py-3.5 border-b border-white/8 flex items-center justify-between transition-colors",
                                        isActive
                                            ? "text-gold font-bold"
                                            : "text-[#F4F1EA] hover:text-gold"
                                    )}
                                >
                                    <span>{link.name}</span>
                                    <ChevronRight className="w-4 h-4 text-gold/60" />
                                </Link>
                            );
                        })}
                    </div>

                    <div className="pt-6 pb-4 flex flex-col gap-3">
                        <a
                            href="https://wa.me/918669483266?text=Hi%20PlateSight!%20I'd%20like%20to%20book%20a%20demo%20for%20my%20restaurant."
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full py-4 rounded-full bg-terracotta text-white font-sans text-sm font-semibold text-center tracking-wide hover:bg-terracotta-dark transition-colors shadow-lg flex items-center justify-center gap-2"
                        >
                            <span>Book a Demo (+91 8669483266)</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                        <p className="text-center font-mono text-[11px] text-[#646A78]">
                            18.5074° N, 73.8077° E · Kothrud, Pune
                        </p>
                    </div>
                </div>
            )}
        </header>
    );
}
