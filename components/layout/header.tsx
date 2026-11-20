"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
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
                                className={cn(
                                    "items-center gap-1.5 min-h-[40px] px-4 xl:px-5 rounded-full bg-[#1F3026] text-[#F6F2EB] text-[13px] xl:text-sm font-semibold hover:bg-[#2A3F32] transition-colors whitespace-nowrap",
                                    mobileOpen ? "hidden lg:inline-flex" : "hidden sm:inline-flex"
                                )}
                            >
                                <span>Contact us</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>

                            <button
                                type="button"
                                onClick={toggleMobile}
                                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                                aria-expanded={mobileOpen}
                                className="lg:hidden h-11 w-11 rounded-full bg-[#ECE5D8]/80 border border-[#1C241E]/15 flex items-center justify-center text-[#1C241E] hover:bg-[#ECE5D8] transition-colors"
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

            {/* Clean Solid Floating Mobile & Tablet Navigation Sheet */}
            {mobileOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40 lg:hidden bg-[#18201B]/35 backdrop-blur-[2px]"
                        aria-hidden="true"
                        onClick={closeMobile}
                    />
                    <div
                        className="fixed top-[4.75rem] sm:top-[5.25rem] inset-x-3 sm:left-auto sm:right-6 sm:w-[380px] max-h-[calc(100dvh-5.75rem)] z-50 lg:hidden rounded-[28px] bg-[#F6F2EB] border border-[#1C241E]/15 shadow-[0_28px_64px_-16px_rgba(24,32,27,0.28)] p-4 sm:p-5 flex flex-col gap-5 overflow-y-auto overscroll-contain"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"
                    >
                        <nav
                            aria-label="Mobile primary navigation"
                            className="rounded-2xl bg-[#ECE5D8]/70 border border-[#1C241E]/10 divide-y divide-[#1C241E]/10 overflow-hidden"
                        >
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
                                            "min-h-[48px] px-4 flex items-center justify-between text-[15px] font-medium transition-colors",
                                            isActive
                                                ? "bg-[#1F3026] text-[#F6F2EB]"
                                                : "text-[#1C241E] hover:bg-white/65"
                                        )}
                                    >
                                        <span>{item.name}</span>
                                        <ArrowRight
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

                        <div className="space-y-2.5 pt-1">
                            <a
                                href={DEMO_WEBSITE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMobile}
                                aria-label="Demo Website (opens in a new tab)"
                                className="w-full min-h-[46px] rounded-full border border-[#1C241E]/20 bg-white text-[#1C241E] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#ECE5D8]/50 transition-colors"
                            >
                                <span>Demo Website</span>
                                <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                            </a>
                            <Link
                                href="/contact"
                                onClick={closeMobile}
                                className="w-full min-h-[46px] rounded-full bg-[#1F3026] text-[#F6F2EB] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Contact us</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                        </div>

                        <p className="text-center text-xs text-[#4E564E] pt-1">
                            Pune, India · platesight@gmail.com
                        </p>
                    </div>
                </>
            )}
        </>
    );
}
