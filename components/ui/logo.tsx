import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
    variant?: "dark" | "gold" | "light";
    className?: string;
    showTagline?: boolean;
    size?: "sm" | "md" | "lg";
}

export function Logo({
    variant = "gold",
    className,
    showTagline = false,
    size = "md",
}: LogoProps) {
    const isGold = variant === "gold";
    const isLight = variant === "light";

    const iconColor = isGold ? "#D4A72C" : "#F4F1EA";
    const textColor = "text-[#F4F1EA]";
    const taglineColor = "text-[#9BA1AE]";

    const iconSizes = {
        sm: "w-5 h-5",
        md: "w-6 h-6",
        lg: "w-8 h-8",
    };

    const textSizes = {
        sm: "text-xs tracking-[0.16em]",
        md: "text-sm tracking-[0.18em]",
        lg: "text-base tracking-[0.2em]",
    };

    return (
        <div className={cn("inline-flex items-center gap-2.5 group select-none", className)}>
            {/* Minimal Geometric VR-Goggle Spatial Mark */}
            <div
                className={cn(
                    "flex items-center justify-center transition-transform duration-300 group-hover:scale-105",
                    iconSizes[size]
                )}
            >
                <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                >
                    {/* Outer rounded goggle body */}
                    <rect
                        x="2"
                        y="8"
                        width="28"
                        height="16"
                        rx="5"
                        stroke={iconColor}
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Left lens aperture */}
                    <circle
                        cx="10.5"
                        cy="16"
                        r="4"
                        stroke={iconColor}
                        strokeWidth="1.5"
                    />
                    <circle
                        cx="10.5"
                        cy="16"
                        r="1.25"
                        fill={iconColor}
                    />
                    {/* Right lens aperture */}
                    <circle
                        cx="21.5"
                        cy="16"
                        r="4"
                        stroke={iconColor}
                        strokeWidth="1.5"
                    />
                    <circle
                        cx="21.5"
                        cy="16"
                        r="1.25"
                        fill={iconColor}
                    />
                    {/* Bridge notch */}
                    <path
                        d="M13.5 20C14.5 18.5 17.5 18.5 18.5 20"
                        stroke={iconColor}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    {/* Top center sensor / optical mark */}
                    <line
                        x1="16"
                        y1="8"
                        x2="16"
                        y2="10"
                        stroke={iconColor}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>
            </div>

            {/* Wordmark */}
            <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                    <span
                        className={cn(
                            "font-sans font-bold uppercase transition-colors",
                            textSizes[size],
                            textColor
                        )}
                    >
                        PlateSight
                    </span>
                    {isGold && (
                        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                    )}
                </div>
                {showTagline && (
                    <span
                        className={cn(
                            "font-mono text-[9px] tracking-loose-spec uppercase -mt-0.5",
                            taglineColor
                        )}
                    >
                        Culinary 3D Studio
                    </span>
                )}
            </div>
        </div>
    );
}
