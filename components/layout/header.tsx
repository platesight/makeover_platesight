"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

export const DEMO_WEBSITE_URL = "https://demo.platesight.in/";

export const NAV_ITEMS = [
    {
        name: "Product",
        href: "/product",
        matchPaths: ["/product", "/demo", "/3d-restaurant-menu", "/ar-menu-for-restaurants"],
    },
    {
        name: "How it works",
        href: "/how-it-works",
        matchPaths: ["/how-it-works"],
    },
    {
        name: "For restaurants",
        href: "/for-restaurants",
        matchPaths: ["/for-restaurants", "/services", "/work", "/pune", "/mumbai"],
    },
    {
        name: "Waste AI",
        href: "/ai-waste-management",
        matchPaths: ["/ai-waste-management"],
    },
    {
        name: "About",
        href: "/about",
        matchPaths: ["/about", "/guides"],
    },
];

export function Header() {
    const pathname = usePathname();
    const [openForPath, setOpenForPath] = useState<string | null>(null);
    const mobileOpen = openForPath === pathname;

    useEffect(() => {
        if (!mobileOpen) return;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpenForPath(null);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [mobileOpen]);

    const toggleMobile = () => {
        setOpenForPath((prev) => (prev === pathname ? null : pathname));
    };
    const closeMobile = () => setOpenForPath(null);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
                <div className="max-w-[1400px] mx-auto pointer-events-auto">
                    <div className="atelier-glass-nav rounded-full px-4 sm:px-5 xl:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 xl:gap-4">
                        <Logo href="/" tone="dark" />

                        <nav
                            aria-label="Primary navigation"
                            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
                        >
                            {NAV_ITEMS.map((item) => {
                                const isActive =
                                    pathname === item.href ||
                                    item.matchPaths.some((p) => pathname.startsWith(p));
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        aria-current={isActive ? "page" : undefined}
                                        className={cn(
                                            "px-2.5 xl:px-3.5 min-h-[40px] inline-flex items-center rounded-full text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap",
                                            isActive
                                                ? "bg-[#1F3026] text-[#F6F2EB]"
                                                : "text-[#4E564E] hover:text-[#1C241E] hover:bg-[#1C241E]/[0.06]"
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2 shrink-0">
                            <a
                                href={DEMO_WEBSITE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Demo Website (opens in a new tab)"
                                className="hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 xl:px-4 rounded-full border border-[#1C241E]/20 bg-[#F6F2EB]/80 text-[#1C241E] text-[13px] xl:text-sm font-medium hover:bg-white hover:border-[#8A612B]/45 transition-colors whitespace-nowrap"
                            >
                                <span>Demo Website</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                            </a>

                            <Link
                                href="/contact"
                                aria-current={pathname === "/contact" ? "page" : undefined}
                                className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-4 xl:px-5 rounded-full bg-[#1F3026] text-[#F6F2EB] text-[13px] xl:text-sm font-semibold hover:bg-[#2A3F32] transition-colors whitespace-nowrap"
                            >
                                <span>Contact us</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>

                            <button
                                type="button"
                                onClick={toggleMobile}
                                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                                aria-expanded={mobileOpen}
                                className="lg:hidden h-11 w-11 rounded-full bg-[#ECE5D8]/80 border border-[#1C241E]/12 flex items-center justify-center text-[#1C241E] hover:bg-[#ECE5D8] transition-colors"
                            >
                                {mobileOpen ? (
                                    <X className="h-5 w-5" aria-hidden="true" />
                                ) : (
                                    <Menu className="h-5 w-5" aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Clean Light Mobile Drawer */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 lg:hidden bg-[#F6F2EB]/98 backdrop-blur-xl pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto overscroll-contain"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                >
                    <nav aria-label="Mobile primary navigation" className="flex flex-col gap-2">
                        {NAV_ITEMS.map((item) => {
                            const isActive =
                                pathname === item.href ||
                                item.matchPaths.some((p) => pathname.startsWith(p));
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={closeMobile}
                                    className={cn(
                                        "min-h-[52px] px-4 rounded-2xl border flex items-center justify-between text-base font-medium transition-colors",
                                        isActive
                                            ? "bg-[#1F3026] border-[#1F3026] text-[#F6F2EB]"
                                            : "border-[#1C241E]/12 bg-white/70 text-[#1C241E] hover:bg-white"
                                    )}
                                >
                                    <span>{item.name}</span>
                                    <ArrowUpRight
                                        className={cn(
                                            "h-4 w-4",
                                            isActive ? "text-[#DFC295]" : "text-[#8A612B]"
                                        )}
                                        aria-hidden="true"
                                    />
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="pt-6 space-y-3 border-t border-[#1C241E]/12">
                        <a
                            href={DEMO_WEBSITE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMobile}
                            aria-label="Demo Website (opens in a new tab)"
                            className="w-full min-h-[48px] rounded-full border border-[#1C241E]/22 bg-white/85 text-[#1C241E] font-medium text-base flex items-center justify-center gap-2 hover:bg-white transition-colors"
                        >
                            <span>Demo Website</span>
                            <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                        </a>
                        <Link
                            href="/contact"
                            onClick={closeMobile}
                            className="w-full min-h-[48px] rounded-full bg-[#1F3026] text-[#F6F2EB] font-semibold text-base flex items-center justify-center gap-2"
                        >
                            <span>Contact us</span>
                            <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                        </Link>
                        <p className="text-center text-xs text-[#4E564E]">
                            Pune, India · platesight@gmail.com
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
