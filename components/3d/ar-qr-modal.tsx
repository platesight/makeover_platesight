"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy, Smartphone, X } from "lucide-react";
import type { DishSpec } from "@/lib/dishes";
import { QrCodeSvg } from "@/components/3d/qr-code-svg";
import { SITE_URL } from "@/lib/seo/site";

interface ArQrModalProps {
    dish: DishSpec | null;
    isOpen: boolean;
    onClose: () => void;
    mode?: "desktop-qr" | "in-app-browser";
    targetPath?: string;
}

const subscribeNoop = () => () => {};

export function ArQrModal({
    dish,
    isOpen,
    onClose,
    mode = "desktop-qr",
    targetPath = "/product",
}: ArQrModalProps) {
    const [copied, setCopied] = useState(false);
    const origin = useSyncExternalStore(
        subscribeNoop,
        () => window.location.origin,
        () => SITE_URL
    );
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeBtnRef = useRef<HTMLButtonElement>(null);

    const handleClose = useCallback(() => {
        setCopied(false);
        onClose();
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) return;
        const previousFocus = document.activeElement as HTMLElement | null;
        document.body.style.overflow = "hidden";
        closeBtnRef.current?.focus();

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                handleClose();
                return;
            }
            if (e.key === "Tab" && dialogRef.current) {
                const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
            previousFocus?.focus?.();
        };
    }, [isOpen, handleClose]);

    if (!isOpen || !dish) return null;

    const handoffUrl = `${origin}${targetPath}?dish=${encodeURIComponent(dish.slug)}&ar=1`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(handoffUrl);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#18201B]/65 backdrop-blur-sm overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ar-modal-title"
            onClick={handleClose}
        >
            <div
                ref={dialogRef}
                className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl bg-[#F6F2EB] border border-[#1C241E]/15 p-6 sm:p-8 text-[#1C241E] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={handleClose}
                    aria-label="Close AR phone handoff dialog"
                    className="absolute top-4 right-4 h-11 w-11 rounded-full bg-[#ECE5D8] hover:bg-[#E2D9C8] flex items-center justify-center text-[#1C241E] transition-colors"
                >
                    <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className="h-11 w-11 rounded-full bg-[#1F3026] flex items-center justify-center text-[#F6F2EB] mb-4">
                        <Smartphone className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h2
                        id="ar-modal-title"
                        className="font-serif text-2xl sm:text-3xl font-medium text-[#1C241E] mb-2"
                    >
                        {mode === "in-app-browser"
                            ? "Open in Safari or Chrome"
                            : `Place ${dish.shortName} in AR`}
                    </h2>

                    <p className="text-sm text-[#4E564E] leading-relaxed mb-6 max-w-sm">
                        {mode === "in-app-browser"
                            ? "In-app browsers restrict camera AR placement. Open this link in Safari on iPhone or Chrome on Android to place the dish on your table."
                            : "Point your phone camera at this code to open the dish directly in mobile AR without installing an app."}
                    </p>

                    {mode === "desktop-qr" ? (
                        <div className="p-3.5 rounded-2xl bg-white border border-[#1C241E]/10 shadow-sm mb-5">
                            <QrCodeSvg value={handoffUrl} size={184} />
                        </div>
                    ) : (
                        <div className="w-full mb-4">
                            <input
                                type="text"
                                readOnly
                                aria-label="Direct mobile AR link"
                                value={handoffUrl}
                                onFocus={(e) => e.currentTarget.select()}
                                className="w-full rounded-xl bg-white border border-[#1C241E]/15 px-3 py-2 text-xs text-[#1C241E] select-all"
                            />
                        </div>
                    )}

                    <p className="text-xs text-[#4E564E] mb-4">
                        {dish.name} · {dish.portionNote}
                    </p>

                    <button
                        type="button"
                        onClick={handleCopy}
                        className="w-full min-h-[46px] px-5 py-2.5 rounded-full bg-[#1F3026] hover:bg-[#293E32] text-sm font-medium text-[#F6F2EB] flex items-center justify-center gap-2 transition-colors"
                    >
                        {copied ? (
                            <>
                                <Check className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                <span>Link copied</span>
                            </>
                        ) : (
                            <>
                                <Copy className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                <span>Copy mobile AR link</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
