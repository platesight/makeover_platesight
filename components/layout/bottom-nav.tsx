"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Layers, Compass, Tag, MessageSquare } from "lucide-react";

const NAV_ITEMS = [
    { name: "Home", href: "/", icon: Home },
    { name: "Services", href: "/services", icon: Layers },
    { name: "Demo", href: "/work", icon: Compass },
    { name: "Pricing", href: "/pricing", icon: Tag },
    { name: "Contact", href: "/contact", icon: MessageSquare },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md">
            <nav className="bg-[#0A0B0E]/95 backdrop-blur-xl border border-white/12 rounded-2xl p-1.5 flex items-center justify-around shadow-2xl shadow-black/80">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                        item.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all font-mono text-[10px] tracking-tight",
                                isActive
                                    ? "bg-gold/15 text-gold border border-gold/30 font-bold shadow-sm"
                                    : "text-[#9BA1AE] hover:text-[#F4F1EA]"
                            )}
                        >
                            <Icon className={cn("w-4 h-4 mb-0.5", isActive ? "text-gold" : "text-[#9BA1AE]")} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
