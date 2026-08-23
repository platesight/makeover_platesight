"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
    name: string;
    href?: string;
}

interface BackBreadcrumbProps {
    items: BreadcrumbItem[];
    backHref?: string;
    backLabel?: string;
}

export function BackBreadcrumb({
    items,
    backHref = "/",
    backLabel = "Back to Home",
}: BackBreadcrumbProps) {
    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pt-6 pb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/8 text-xs font-mono text-[#9BA1AE]">
            {/* Breadcrumb Hierarchy */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 flex-wrap">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 hover:text-gold transition-colors text-[#F4F1EA]"
                >
                    <Home className="w-3.5 h-3.5 text-gold" />
                    <span>Home</span>
                </Link>

                {items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-white/30" />
                        {item.href ? (
                            <Link
                                href={item.href}
                                className="hover:text-gold transition-colors"
                            >
                                {item.name}
                            </Link>
                        ) : (
                            <span className="text-gold font-semibold">{item.name}</span>
                        )}
                    </div>
                ))}
            </nav>

            {/* Direct Back Return Button */}
            <Link
                href={backHref}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-[#F4F1EA] hover:text-gold border border-white/10 hover:border-gold/30 transition-all font-sans text-xs"
            >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{backLabel}</span>
            </Link>
        </div>
    );
}
