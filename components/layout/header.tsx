"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

/* ─────────────────────────────────────────────
   Route definitions
   ───────────────────────────────────────────── */
const mainNav = [
    { name: "Home", href: "/" },
    { name: "3D Menus", href: "/3d-restaurant-menu" },
    { name: "AR Menus", href: "/ar-menu-for-restaurants" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Pricing", href: "/pricing" },
];

const ctaItem = { name: "Live Demo", href: "/demo" };

/* ─────────────────────────────────────────────
   Spring config for shared layout animations
   ───────────────────────────────────────────── */
const pillSpring = { type: "spring", stiffness: 400, damping: 32, mass: 0.8 } as const;

/* ─────────────────────────────────────────────
   Desktop Nav Link
   ───────────────────────────────────────────── */
function DesktopLink({ name, href, pathname }: { name: string; href: string; pathname: string }) {
    const isActive = pathname === href;
    return (
        <Link
            href={href}
            className={cn(
                "relative px-3 py-1.5 text-[13px] tracking-wide transition-colors duration-250",
                isActive ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
            )}
        >
            {/* Sliding active pill */}
            {isActive && (
                <motion.span
                    layoutId="desktop-pill"
                    className="absolute inset-0 rounded-lg"
                    style={{
                        background: "rgba(255, 255, 255, 0.06)",
                        boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.1), 0 1px 3px rgba(0,0,0,0.15)",
                    }}
                    transition={pillSpring}
                />
            )}
            <span className="relative z-10">{name}</span>
        </Link>
    );
}

/* ─────────────────────────────────────────────
   Mobile Nav Tab (segmented control style)
   ───────────────────────────────────────────── */
function MobileTab({ name, href, pathname }: { name: string; href: string; pathname: string }) {
    const isActive = pathname === href;
    return (
        <Link
            href={href}
            className={cn(
                "relative flex-1 flex items-center justify-center py-[7px] text-[11.5px] font-medium tracking-wide transition-colors duration-250 rounded-[9px] select-none",
                isActive ? "text-foreground" : "text-[#8a8a8e] active:text-foreground/70"
            )}
        >
            {/* Sliding glass pill — behind active tab */}
            {isActive && (
                <motion.span
                    layoutId="mobile-pill"
                    className="absolute inset-[2px] rounded-[7px]"
                    style={{
                        background: "rgba(255, 255, 255, 0.08)",
                        boxShadow:
                            "inset 0 0.5px 0 rgba(255,255,255,0.12), inset 0 -0.5px 0 rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.2)",
                    }}
                    transition={pillSpring}
                />
            )}

            {/* Active glow under pill */}
            {isActive && (
                <motion.span
                    layoutId="mobile-glow"
                    className="absolute inset-0 rounded-[9px] pointer-events-none"
                    style={{
                        boxShadow: "0 0 12px 1px rgba(168, 130, 255, 0.08)",
                    }}
                    transition={pillSpring}
                />
            )}

            <span className="relative z-10">{name}</span>
        </Link>
    );
}

/* ─────────────────────────────────────────────
   Header Component
   ───────────────────────────────────────────── */
export function Header() {
    const pathname = usePathname();

    return (
        <MotionConfig transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}>
            <motion.header
                className="sticky top-0 z-50 w-full"
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
                {/* ══════════ Glass Surface ══════════ */}
                <div className="glass-surface relative overflow-hidden">

                    {/* Layer: frosted glass background */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background: "rgba(8, 6, 11, 0.65)",
                            backdropFilter: "blur(32px) saturate(180%)",
                            WebkitBackdropFilter: "blur(32px) saturate(180%)",
                        }}
                    />

                    {/* Layer: top highlight reflection */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 35%)",
                        }}
                    />

                    {/* Layer: shimmer sweep */}
                    <div
                        className="absolute inset-0 pointer-events-none glass-shimmer"
                        style={{
                            background:
                                "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.025) 45%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.025) 55%, transparent 60%)",
                            backgroundSize: "200% 100%",
                        }}
                    />

                    {/* Layer: rim glow (animated) */}
                    <div
                        className="absolute top-0 left-0 right-0 h-px pointer-events-none glass-rim-glow"
                        style={{
                            background:
                                "linear-gradient(90deg, transparent 5%, rgba(168,130,255,0.25) 30%, rgba(218,165,32,0.12) 50%, rgba(168,130,255,0.25) 70%, transparent 95%)",
                            backgroundSize: "200% 100%",
                        }}
                    />

                    {/* Layer: bottom edge */}
                    <div
                        className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
                        style={{
                            background: "linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.06) 50%, transparent 95%)",
                        }}
                    />

                    {/* ═══════════════════════════════════════
                       DESKTOP — Single row
                       ═══════════════════════════════════════ */}
                    <div className="hidden md:flex container h-[56px] items-center justify-between relative z-10">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 shrink-0 group">
                            <motion.span
                                className="text-[15px] font-semibold tracking-tight text-foreground"
                                whileHover={{ opacity: 0.8 }}
                            >
                                Platesight
                            </motion.span>
                        </Link>

                        {/* Center nav — segmented glass bar */}
                        <nav
                            className="flex items-center gap-0.5 p-1 rounded-xl"
                            style={{
                                background: "rgba(255, 255, 255, 0.03)",
                                border: "1px solid rgba(255, 255, 255, 0.05)",
                            }}
                        >
                            {mainNav.map((item) => (
                                <DesktopLink key={item.name} {...item} pathname={pathname} />
                            ))}
                        </nav>

                        {/* CTA button */}
                        <Link
                            href={ctaItem.href}
                            className={cn(
                                "group relative flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300",
                                "border text-gold",
                                pathname === ctaItem.href
                                    ? "border-gold/50 bg-gold/15 shadow-[0_0_16px_rgba(218,165,32,0.12)]"
                                    : "border-gold/25 bg-gold/8 hover:border-gold/40 hover:bg-gold/12 hover:shadow-[0_0_16px_rgba(218,165,32,0.08)]"
                            )}
                        >
                            <Sparkles className="h-3 w-3 transition-transform duration-300 group-hover:rotate-12" />
                            <span>{ctaItem.name}</span>
                        </Link>
                    </div>

                    {/* ═══════════════════════════════════════
                       MOBILE — Two-tier layout
                       ═══════════════════════════════════════ */}
                    <div className="md:hidden relative z-10">

                        {/* Tier 1: Brand bar — logo + CTA */}
                        <div className="flex items-center justify-between h-12 px-4">
                            {/* Logo */}
                            <Link href="/" className="flex items-center">
                                <span className="text-[14px] font-semibold tracking-tight text-foreground">
                                    Platesight
                                </span>
                            </Link>

                            {/* Demo CTA — compact gold pill */}
                            <Link
                                href={ctaItem.href}
                                className={cn(
                                    "group flex items-center gap-1 px-2.5 py-[5px] text-[10.5px] font-semibold rounded-full transition-all duration-300 uppercase tracking-wider",
                                    "border text-gold",
                                    pathname === ctaItem.href
                                        ? "border-gold/50 bg-gold/15"
                                        : "border-gold/25 bg-gold/8 active:bg-gold/15"
                                )}
                            >
                                <Sparkles className="h-2.5 w-2.5" />
                                <span>Demo</span>
                                <ArrowUpRight className="h-2.5 w-2.5 opacity-50 -ml-0.5" />
                            </Link>
                        </div>

                        {/* Tier 2: Segmented navigation bar — horizontally scrollable */}
                        <div className="px-3 pb-2.5 overflow-x-auto hide-scrollbar" style={{ WebkitOverflowScrolling: "touch" }}>
                            <nav
                                className="flex items-center gap-0 p-[3px] rounded-[11px] w-max min-w-full"
                                style={{
                                    background: "rgba(255, 255, 255, 0.035)",
                                    border: "1px solid rgba(255, 255, 255, 0.05)",
                                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03), 0 2px 8px rgba(0,0,0,0.2)",
                                }}
                            >
                                {mainNav.map((item) => (
                                    <MobileTab key={item.name} {...item} pathname={pathname} />
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
            </motion.header>
        </MotionConfig>
    );
}
