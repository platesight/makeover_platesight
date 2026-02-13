"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
    { name: "Home", href: "/", highlight: false },
    { name: "Services", href: "/services", highlight: false },
    { name: "Work", href: "/work", highlight: false },
    { name: "Pricing", href: "/pricing", highlight: false },
    { name: "About", href: "/about", highlight: false },
    { name: "Contact", href: "/contact", highlight: false },
    { name: "Live Demo", href: "/demo", highlight: true },
];

export function Header() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/50 backdrop-blur-lg transition-colors">
            <div className="container flex h-14 md:h-16 items-center justify-between">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <span className="text-lg font-bold tracking-tight text-foreground">
                        Platesight
                    </span>
                </Link>
                <div className="hidden md:flex md:gap-x-8">
                    {navigation.map((item) =>
                        item.highlight ? (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "relative text-sm font-medium transition-all duration-200 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold hover:bg-gold/20 hover:border-gold/50 flex items-center gap-1.5",
                                    pathname === item.href && "bg-gold/20 border-gold/50"
                                )}
                            >
                                <Sparkles className="h-3 w-3" />
                                {item.name}
                            </Link>
                        ) : (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "relative text-sm transition-colors duration-200 hover:text-foreground",
                                    pathname === item.href
                                        ? "text-gold font-medium"
                                        : "text-muted-foreground"
                                )}
                            >
                                {item.name}
                            </Link>
                        )
                    )}
                </div>
                <div className="flex items-center gap-2 md:gap-3">
                    <ThemeToggle />
                    <div className="flex md:hidden">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-md p-3 min-h-[44px] min-w-[44px] text-muted-foreground hover:text-foreground active:bg-muted/50 transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" aria-hidden="true" />
                            ) : (
                                <Menu className="h-6 w-6" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-b border-border/40 bg-background"
                    >
                        <div className="space-y-1 px-4 pb-4 pt-3">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "block px-4 py-3 min-h-[44px] text-base rounded-lg transition-colors flex items-center",
                                        item.highlight
                                            ? "text-gold font-medium border border-gold/30 bg-gold/10 gap-2.5"
                                            : pathname === item.href
                                                ? "bg-gold/10 text-gold font-medium"
                                                : "text-muted-foreground hover:bg-muted active:bg-muted/70 hover:text-foreground"
                                    )}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.highlight && <Sparkles className="h-4 w-4" />}
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
