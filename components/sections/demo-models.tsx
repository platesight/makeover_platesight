"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Smartphone, X, Sparkles } from "lucide-react";
import Script from "next/script";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const dishes = [
    {
        name: "Truffle Tagliatelle",
        description: "Hand-cut pasta, truffle cream, aged parmesan.",
        model: "/models/pasta8k.glb?v=3",
        image: "/images/dishes/pasta.webp",
        scale: "1 1 1",
        exposure: "0.8",
        shadow: "0.3"
    },
    {
        name: "Omakase Boat",
        description: "Chef's selection of premium nigiri and sashimi.",
        model: "/models/sushi_boat_nigiri.glb?v=2",
        image: "/images/dishes/sushi_boat_nigiri.webp",
        scale: "1 1 1",
        exposure: "0.7",
        shadow: "0.2"
    },
    {
        name: "Pink Edition Energy Drink",
        description: "Vitalizes body and mind with the taste of wild berries.",
        model: "/models/pinkmonstermodel_opt.glb",
        image: "/images/dishes/pinkmonster.jpg",
        scale: "1 1 1",
        exposure: "0.8",
        shadow: "0.3"
    },
];

type CardState = "preview" | "loading" | "viewer";

/* ------------------------------------------------------------------ */
/*  Sparkle SVG Icon (gradient-filled, matches the reference)          */
/* ------------------------------------------------------------------ */
function SparkleIcon({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
            </defs>
            <path
                d="M12 2L14.09 8.26L20 9.27L15.55 13.97L16.91 20L12 16.9L7.09 20L8.45 13.97L4 9.27L9.91 8.26L12 2Z"
                fill="url(#sparkleGrad)"
            />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/*  Loading Overlay — animated gradient blobs + sparkle focus box      */
/* ------------------------------------------------------------------ */
function LoadingOverlay() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-20 flex items-center justify-center overflow-hidden rounded-t-2xl"
            style={{ background: "linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 50%, #0d0d0d 100%)" }}
        >
            {/* ---- Floating gradient orbs ---- */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Orb 1 — coral/pink */}
                <motion.div
                    className="absolute w-48 h-48 rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(236,72,153,0.55) 0%, transparent 70%)",
                        filter: "blur(40px)",
                    }}
                    animate={{
                        x: [60, -40, 80, 20, 60],
                        y: [-30, 50, -20, 60, -30],
                        scale: [1, 1.3, 0.9, 1.15, 1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Orb 2 — purple/violet */}
                <motion.div
                    className="absolute w-40 h-40 rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)",
                        filter: "blur(35px)",
                        right: "10%",
                        top: "20%",
                    }}
                    animate={{
                        x: [-30, 50, -60, 30, -30],
                        y: [40, -30, 20, -50, 40],
                        scale: [1.1, 0.85, 1.2, 1, 1.1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Orb 3 — green/teal */}
                <motion.div
                    className="absolute w-36 h-36 rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(52,211,153,0.4) 0%, transparent 70%)",
                        filter: "blur(35px)",
                        left: "15%",
                        bottom: "15%",
                    }}
                    animate={{
                        x: [20, -50, 40, -20, 20],
                        y: [-20, 30, -40, 25, -20],
                        scale: [0.9, 1.2, 1, 1.3, 0.9],
                    }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Orb 4 — gold/amber */}
                <motion.div
                    className="absolute w-32 h-32 rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(251,191,36,0.35) 0%, transparent 70%)",
                        filter: "blur(30px)",
                        right: "25%",
                        bottom: "25%",
                    }}
                    animate={{
                        x: [-40, 30, -20, 50, -40],
                        y: [30, -40, 50, -20, 30],
                        scale: [1, 1.15, 0.9, 1.25, 1],
                    }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* ---- Center focus box with corner brackets ---- */}
            <div className="relative z-10 flex flex-col items-center gap-4">
                {/* The frosted glass square */}
                <motion.div
                    className="relative w-24 h-24 md:w-28 md:h-28"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Corner brackets */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none">
                        <motion.path
                            d="M5 25 L5 5 L25 5"
                            stroke="url(#bracketGrad)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        />
                        <motion.path
                            d="M75 5 L95 5 L95 25"
                            stroke="url(#bracketGrad)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: 0.35 }}
                        />
                        <motion.path
                            d="M95 75 L95 95 L75 95"
                            stroke="url(#bracketGrad)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                        />
                        <motion.path
                            d="M25 95 L5 95 L5 75"
                            stroke="url(#bracketGrad)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: 0.65 }}
                        />
                        <defs>
                            <linearGradient id="bracketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#a855f7" />
                                <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Inner frosted panel */}
                    <div className="absolute inset-[10%] rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center">
                        {/* Sparkle icons */}
                        <motion.div
                            className="relative"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <SparkleIcon className="w-8 h-8 md:w-10 md:h-10" />
                        </motion.div>
                        <motion.div
                            className="absolute top-3 right-3"
                            animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <SparkleIcon className="w-3 h-3" />
                        </motion.div>
                        <motion.div
                            className="absolute bottom-4 left-3"
                            animate={{ scale: [1, 0.5, 1], opacity: [0.6, 0.2, 0.6] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        >
                            <SparkleIcon className="w-2.5 h-2.5" />
                        </motion.div>
                    </div>
                </motion.div>

                {/* Loading text */}
                <motion.div
                    className="flex items-center gap-2 text-sm text-white/60"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    </motion.div>
                    <span>Loading 3D model</span>
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        ...
                    </motion.span>
                </motion.div>
            </div>
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
export function DemoModels() {
    const [cardStates, setCardStates] = useState<CardState[]>(
        dishes.map(() => "preview")
    );
    const [activeModel, setActiveModel] = useState<string | null>(null);
    const [modalLoaded, setModalLoaded] = useState(false);
    const modelRefs = useRef<(HTMLElement | null)[]>([]);
    const modalViewerRef = useRef<HTMLElement | null>(null);
    const activeDish = dishes.find((d) => d.model === activeModel);

    const setCardState = useCallback((index: number, state: CardState) => {
        setCardStates((prev) => {
            const next = [...prev];
            next[index] = state;
            return next;
        });
    }, []);

    /* Listen for model-viewer 'load' events on inline viewers */
    useEffect(() => {
        const handlers: { el: HTMLElement; handler: () => void }[] = [];

        modelRefs.current.forEach((el, i) => {
            if (el && cardStates[i] === "loading") {
                const handler = () => setCardState(i, "viewer");
                el.addEventListener("load", handler);
                handlers.push({ el, handler });
            }
        });

        return () => {
            handlers.forEach(({ el, handler }) =>
                el.removeEventListener("load", handler)
            );
        };
    }, [cardStates, setCardState]);

    /* Listen for modal model-viewer load event */
    useEffect(() => {
        const el = modalViewerRef.current;
        if (!el || modalLoaded) return;

        const handler = () => setModalLoaded(true);
        el.addEventListener("load", handler);
        return () => el.removeEventListener("load", handler);
    }, [activeModel, modalLoaded]);

    const handleView3D = (index: number) => {
        setCardState(index, "loading");
    };

    const handleViewAR = (model: string) => {
        setActiveModel(model);
        setModalLoaded(false);
    };

    return (
        <>
            <Script
                type="module"
                src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
                strategy="lazyOnload"
            />

            <Section className="pt-28 md:pt-36 pb-16 md:pb-24">
                <Container>
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-center mb-10 md:mb-16"
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-foreground mb-3">
                            Signature Selections
                        </h2>
                        <p className="text-xs md:text-sm font-medium uppercase tracking-[0.3em] text-gold/70">
                            Taste&ensp;·&ensp;Visual&ensp;·&ensp;Experience
                        </p>
                    </motion.div>

                    {/* Dish Cards Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {dishes.map((dish, index) => (
                            <motion.div
                                key={dish.name}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group rounded-2xl border border-border/60 bg-card overflow-hidden"
                            >
                                {/* Image / Loading / 3D area */}
                                <div className="relative aspect-[4/3] bg-black/40 overflow-hidden">
                                    {/* Static dish image — shown in preview state */}
                                    <AnimatePresence initial={false}>
                                        {cardStates[index] === "preview" && (
                                            <motion.div
                                                key="image"
                                                initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                                exit={{ opacity: 0, transition: { duration: 0.3 } }}
                                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                                className="absolute inset-0 z-10"
                                            >
                                                <Image
                                                    src={dish.image}
                                                    alt={`${dish.name} - Photorealistic 3D Food Model for AR Menus by PlateSight`}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                    priority={index < 2}
                                                />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Loading animation */}
                                    <AnimatePresence>
                                        {cardStates[index] === "loading" && (
                                            <LoadingOverlay />
                                        )}
                                    </AnimatePresence>

                                    {/* model-viewer — only rendered after click */}
                                    <AnimatePresence>
                                        {cardStates[index] !== "preview" && (
                                            <motion.div
                                                key="model-wrapper"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
                                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                                className="absolute inset-0"
                                                style={{ zIndex: cardStates[index] === "viewer" ? 15 : 5 }}
                                            >
                                                <model-viewer
                                                    ref={(el: HTMLElement | null) => {
                                                        modelRefs.current[index] = el;
                                                    }}
                                                    src={dish.model}
                                                    alt={`${dish.name} 3D Model by PlateSight Founder Aditya Raj`}
                                                    auto-rotate
                                                    camera-controls
                                                    disable-zoom
                                                    interaction-prompt="none"
                                                    style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        opacity: cardStates[index] === "viewer" ? 1 : 0,
                                                        transition: "opacity 0.5s ease",
                                                    }}
                                                    ar-scale="fixed"
                                                    scale={dish.scale}
                                                    shadow-intensity={dish.shadow}
                                                    exposure={dish.exposure}
                                                    environment-image="neutral"
                                                    camera-orbit="30deg 65deg 105%"
                                                />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Info + Buttons */}
                                <div className="p-5 md:p-6 space-y-4">
                                    <div>
                                        <h3 className="text-lg font-medium text-foreground mb-1">
                                            {dish.name}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {dish.description}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        {cardStates[index] === "preview" ? (
                                            <Button
                                                variant="outline"
                                                className="w-full h-12 text-sm rounded-lg border-border/60 hover:bg-muted/50 active:bg-muted gap-2"
                                                onClick={() => handleView3D(index)}
                                            >
                                                <Eye className="h-4 w-4" />
                                                VIEW IN 3D
                                            </Button>
                                        ) : cardStates[index] === "loading" ? (
                                            <Button
                                                variant="outline"
                                                className="w-full h-12 text-sm rounded-lg border-border/60 bg-muted/30 gap-2 pointer-events-none opacity-60"
                                                disabled
                                            >
                                                <Eye className="h-4 w-4" />
                                                LOADING...
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="outline"
                                                className="w-full h-12 text-sm rounded-lg border-border/60 hover:bg-muted/50 active:bg-muted gap-2"
                                                onClick={() => setCardState(index, "preview")}
                                            >
                                                <Eye className="h-4 w-4" />
                                                VIEW IMAGE
                                            </Button>
                                        )}
                                        <Button
                                            variant="outline"
                                            className="w-full h-12 text-sm rounded-lg border-border/60 hover:bg-muted/50 active:bg-muted gap-2"
                                            onClick={() => handleViewAR(dish.model)}
                                        >
                                            <Smartphone className="h-4 w-4" />
                                            VIEW IN AR
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* ---- Fullscreen AR / 3D Modal ---- */}
            <AnimatePresence>
                {activeModel && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setActiveModel(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-3xl aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border/60"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close */}
                            <button
                                onClick={() => setActiveModel(null)}
                                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border/60 flex items-center justify-center text-foreground hover:bg-background transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            {/* Dish name overlay — top-left to avoid AR button overlap */}
                            {activeDish && (
                                <div className="absolute top-4 left-4 z-20 bg-background/80 backdrop-blur-sm border border-border/60 rounded-lg px-3 py-1.5 max-w-[60%]">
                                    <p className="text-sm font-medium text-foreground leading-tight">
                                        {activeDish.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground leading-tight">
                                        {activeDish.description}
                                    </p>
                                </div>
                            )}

                            {/* Loading while modal model loads */}
                            <AnimatePresence>
                                {!modalLoaded && <LoadingOverlay />}
                            </AnimatePresence>

                            <model-viewer
                                ref={(el: HTMLElement | null) => {
                                    modalViewerRef.current = el;
                                }}
                                src={activeModel}
                                alt={`${activeDish?.name || "3D Model"} 3D Model by PlateSight Founder Aditya Raj`}
                                auto-rotate
                                camera-controls
                                ar
                                ar-modes="webxr scene-viewer quick-look"
                                ar-scale="fixed"
                                scale={activeDish?.scale || "1 1 1"}
                                shadow-intensity={activeDish?.shadow || "0.2"}
                                exposure={activeDish?.exposure || "1.0"}
                                environment-image="neutral"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    opacity: modalLoaded ? 1 : 0,
                                    transition: "opacity 0.5s ease",
                                }}
                                camera-orbit="30deg 65deg 105%"
                                touch-action="pan-y"
                            >
                                <button
                                    slot="ar-button"
                                    className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 h-11 px-6 rounded-full bg-gold text-background font-medium text-sm flex items-center gap-2 hover:bg-gold/90 transition-colors shadow-lg"
                                >
                                    <Smartphone className="h-4 w-4" />
                                    View in AR
                                </button>
                            </model-viewer>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
