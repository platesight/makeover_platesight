"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeSvgProps {
    value: string;
    size?: number;
    className?: string;
}

export function QrCodeSvg({ value, size = 180, className = "" }: QrCodeSvgProps) {
    const [svgMarkup, setSvgMarkup] = useState<string>("");

    useEffect(() => {
        let active = true;
        QRCode.toString(value, {
            type: "svg",
            margin: 2,
            width: size,
            color: {
                dark: "#121714",
                light: "#F4EFE6",
            },
        })
            .then((svg) => {
                if (active) setSvgMarkup(svg);
            })
            .catch(() => {
                if (active) setSvgMarkup("");
            });
        return () => {
            active = false;
        };
    }, [value, size]);

    if (!svgMarkup) {
        return (
            <div
                style={{ width: size, height: size }}
                className={`rounded-xl bg-[#F4EFE6] flex items-center justify-center text-xs text-[#1B241E] ${className}`}
                aria-label="Generating QR code"
            >
                Generating QR…
            </div>
        );
    }

    return (
        <div
            className={`rounded-xl overflow-hidden bg-[#F4EFE6] p-1 ${className}`}
            style={{ width: size, height: size }}
            role="img"
            aria-label={`QR code linking to ${value}`}
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
    );
}
