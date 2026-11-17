import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    href?: string;
    tone?: "light" | "dark" | "photo";
    showWordmark?: boolean;
}

interface BrandMarkProps {
    className?: string;
    tone?: "light" | "dark" | "photo";
}

/**
 * Official PlateSight Spatial AR Visor Emblem.
 * 100% transparent geometric SVG derived directly from app/favicon.ico & 512px mark,
 * adapted across Warm Mineral Linen (dark), Deep Cinema (light), and photography (photo).
 */
export function BrandMark({
    className = "h-[24px] w-[32px] sm:h-[26px] sm:w-[35px]",
    tone = "dark",
}: BrandMarkProps) {
    const palette =
        tone === "light" || tone === "photo"
            ? {
                  primary: "#DFC295",
                  accent: "#EFE0C4",
                  facetHi: "#EFE0C4",
                  facetLo: "#8A612B",
                  legFold: "rgba(239, 224, 196, 0.35)",
              }
            : {
                  primary: "#1C241E",
                  accent: "#8A612B",
                  facetHi: "#A87939",
                  facetLo: "#5C401B",
                  legFold: "#2E3E33",
              };

    return (
        <svg
            viewBox="0 0 180 136"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            {/* Brow triangles & center bridge bar */}
            <polygon points="25.5,20.5 56.5,3 56.5,20.5" fill={palette.accent} />
            <rect x="63" y="14.5" width="54" height="6" rx="1" fill={palette.primary} />
            <polygon points="123.5,3 154.5,20.5 123.5,20.5" fill={palette.accent} />

            {/* Spatial temple tabs */}
            <polygon
                points="10.5,34.5 6.5,34.5 2.5,42 2.5,62.5 6.5,67.5 10.5,67.5"
                fill={palette.primary}
            />
            <polygon
                points="169.5,34.5 173.5,34.5 177.5,42 177.5,62.5 173.5,67.5 169.5,67.5"
                fill={palette.primary}
            />

            {/* Main rounded visor frame + nose bridge cutout */}
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                fill={palette.primary}
                d="M 32.5 25.5 H 147.5 A 17 17 0 0 1 164.5 42.5 V 70.5 A 17 17 0 0 1 147.5 87.5 H 115.5 C 108.5 87.5 106 84 102.5 78.5 C 99 73 95.5 71.5 90 71.5 C 84.5 71.5 81 73 77.5 78.5 C 74 84 71.5 87.5 64.5 87.5 H 32.5 A 17 17 0 0 1 15.5 70.5 V 42.5 A 17 17 0 0 1 32.5 25.5 Z M 32.5 32.5 A 10 10 0 0 0 22.5 42.5 V 70.5 A 10 10 0 0 0 32.5 80.5 H 64.5 C 68.5 80.5 70 78.5 72.5 74.5 C 76.5 68 81.5 64.5 90 64.5 C 98.5 64.5 103.5 68 107.5 74.5 C 110 78.5 111.5 80.5 115.5 80.5 H 147.5 A 10 10 0 0 0 157.5 70.5 V 42.5 A 10 10 0 0 0 147.5 32.5 Z"
            />

            {/* Right inner visor reflection bar */}
            <rect x="138.5" y="32.5" width="6" height="48" fill={palette.accent} />

            {/* Left folded ribbon leg */}
            <polygon
                points="31.5,92.5 49.5,105.5 49.5,115.5 64.5,127.5 64.5,98.5 69.5,94.5 69.5,132.5 31.5,132.5"
                fill={palette.primary}
            />
            <polygon points="31.5,132.5 49.5,115.5 69.5,132.5" fill={palette.legFold} />

            {/* Right faceted diamond anchor */}
            <polygon points="130,91.5 151,112.5 130,133.5 109,112.5" fill={palette.accent} />
            <polygon points="130,91.5 151,112.5 130,112.5" fill={palette.facetHi} />
            <polygon points="109,112.5 130,112.5 130,133.5" fill={palette.facetLo} />
        </svg>
    );
}

export function Logo({
    className,
    href = "/",
    tone = "dark",
    showWordmark = true,
}: LogoProps) {
    const textColor =
        tone === "light" || tone === "photo" ? "text-[#F6F2EB]" : "text-[#1C241E]";

    return (
        <Link
            href={href}
            translate="no"
            aria-label={showWordmark ? undefined : "PlateSight home"}
            className={cn(
                "inline-flex items-center gap-2.5 min-h-[44px] rounded-full transition-opacity hover:opacity-85",
                showWordmark ? "pr-2" : "px-1.5",
                className
            )}
        >
            <BrandMark tone={tone} className="h-[22px] w-[29px] sm:h-[26px] sm:w-[35px] shrink-0" />
            {showWordmark && (
                <span className={cn("text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-none", textColor)}>
                    PlateSight
                </span>
            )}
        </Link>
    );
}
