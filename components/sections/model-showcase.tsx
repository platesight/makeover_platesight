"use client";

import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import {
    Environment,
    ContactShadows,
    OrbitControls,
    Bounds,
    Center,
} from "@react-three/drei";
import { GLTFLoader, DRACOLoader, KTX2Loader } from "three-stdlib";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

const MODEL_URL = "/api/model";

// ─── The actual 3D model ───────────────────────────────────────────────────
function PastaModel({
    hovered,
    setHovered,
    isInteracting,
}: {
    hovered: boolean;
    setHovered: (v: boolean) => void;
    isInteracting: React.MutableRefObject<boolean>;
}) {
    const { gl } = useThree();
    const groupRef = useRef<THREE.Group>(null);

    const gltf = useLoader(GLTFLoader, MODEL_URL, (loader: GLTFLoader) => {
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath("/draco/");
        loader.setDRACOLoader(dracoLoader);

        const ktx2Loader = new KTX2Loader();
        ktx2Loader.setTranscoderPath("/");
        ktx2Loader.detectSupport(gl as THREE.WebGLRenderer);
        loader.setKTX2Loader(ktx2Loader);
    });

    useFrame((state) => {
        if (!groupRef.current) return;
        // When the user is dragging, lerp float offset back to 0 smoothly.
        // This prevents the sin-wave position from fighting OrbitControls input.
        const target = isInteracting.current
            ? 0
            : Math.sin(state.clock.elapsedTime * 0.7) * 0.04;
        groupRef.current.position.y +=
            (target - groupRef.current.position.y) * 0.08;
    });

    return (
        <group
            ref={groupRef}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            <primitive object={gltf.scene} />
        </group>
    );
}

// ─── Shared scene contents ────────────────────────────────────────────────
function Scene({
    hovered,
    setHovered,
    fill,
}: {
    hovered: boolean;
    setHovered: (v: boolean) => void;
    fill?: boolean;
}) {
    // Shared ref so OrbitControls can signal PastaModel to pause its
    // float animation — avoids position fighting during user drag.
    const isInteracting = useRef(false);

    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 8, 5]} intensity={2} castShadow />
            <directionalLight
                position={[-4, 4, -4]}
                intensity={0.6}
                color="#a0c4ff"
            />
            <pointLight position={[0, -3, 0]} intensity={0.4} />

            <Suspense fallback={null}>
                {fill ? (
                    // Auto-fit to fill the view
                    <Bounds fit clip observe margin={1.1}>
                        <Center>
                            <PastaModel
                                hovered={hovered}
                                setHovered={setHovered}
                                isInteracting={isInteracting}
                            />
                        </Center>
                    </Bounds>
                ) : (
                    <PastaModel
                        hovered={hovered}
                        setHovered={setHovered}
                        isInteracting={isInteracting}
                    />
                )}

                <Environment preset="city" />
                <ContactShadows
                    position={[0, -1.2, 0]}
                    opacity={0.5}
                    scale={4}
                    blur={2.5}
                    far={3}
                />
            </Suspense>

            <OrbitControls
                enablePan={false}
                enableZoom={false}
                autoRotate
                autoRotateSpeed={2}
                minPolarAngle={Math.PI / 5}
                maxPolarAngle={Math.PI / 1.6}
                rotateSpeed={0.6}
                dampingFactor={0.1}
                enableDamping
                onStart={() => { isInteracting.current = true; }}
                onEnd={() => { isInteracting.current = false; }}
            />
        </>
    );
}

// ─── Error Fallback ────────────────────────────────────────────────────────
function ErrorFallback() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <p className="text-[10px] tracking-widest uppercase text-white/30">
                Model unavailable
            </p>
        </div>
    );
}

class ModelErrorBoundary extends React.Component<
    { children: React.ReactNode; fallback: React.ReactNode },
    { hasError: boolean }
> {
    constructor(props: {
        children: React.ReactNode;
        fallback: React.ReactNode;
    }) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) return this.props.fallback;
        return this.props.children;
    }
}

// ─── Circle variant (small, for hero or accent use) ───────────────────────
function CircleShowcase() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hovered, setHovered] = useState(false);

    return (
        <div className="relative">
            <div className="absolute inset-[-40%] bg-blue-500/15 blur-[70px] rounded-full mix-blend-screen pointer-events-none" />
            <div className="absolute inset-[-20%] bg-indigo-400/10 blur-[40px] rounded-full mix-blend-screen pointer-events-none" />

            <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-64 lg:h-64 xl:w-80 xl:h-80 rounded-full border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.95),inset_0_0_30px_rgba(255,255,255,0.04)] bg-gradient-to-br from-white/5 to-transparent overflow-hidden">
                <AnimatePresence>
                    {!isLoaded && (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3"
                        >
                            <div className="relative w-12 h-12">
                                <div className="absolute inset-0 rounded-full border-2 border-white/10" />
                                <div className="absolute inset-0 rounded-full border-2 border-t-white/80 animate-spin" />
                            </div>
                            <p className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                                Loading 3D Model
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <ModelErrorBoundary fallback={<ErrorFallback />}>
                    <Canvas
                        className="w-full h-full"
                        gl={{
                            antialias: true,
                            alpha: true,
                            toneMapping: THREE.ACESFilmicToneMapping,
                            toneMappingExposure: 1.2,
                        }}
                        dpr={[1, 2]}
                        camera={{
                            fov: 45,
                            near: 0.01,
                            far: 1000,
                            position: [0, 0, 5],
                        }}
                        onCreated={() => {
                            setTimeout(() => setIsLoaded(true), 1200);
                        }}
                    >
                        <Scene hovered={hovered} setHovered={setHovered} fill />
                    </Canvas>
                </ModelErrorBoundary>

                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(0,0,0,0.7)] pointer-events-none z-20" />
            </div>

            <AnimatePresence>
                {isLoaded && (
                    <motion.div
                        key="drag-hint-circle"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                    >
                        <span className="text-[9px] tracking-[0.2em] uppercase text-white/30">
                            Drag to rotate
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Fill variant (fills parent container, for product section) ───────────
function FillShowcase() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hovered, setHovered] = useState(false);

    return (
        <div className="relative w-full h-full">
            {/* Glow */}
            <div className="absolute inset-0 bg-blue-500/10 blur-[80px] pointer-events-none" />

            <AnimatePresence>
                {!isLoaded && (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3"
                    >
                        <div className="relative w-12 h-12">
                            <div className="absolute inset-0 rounded-full border-2 border-white/10" />
                            <div className="absolute inset-0 rounded-full border-2 border-t-white/80 animate-spin" />
                        </div>
                        <p className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                            Loading 3D Model
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <ModelErrorBoundary fallback={<ErrorFallback />}>
                <Canvas
                    className="w-full h-full"
                    gl={{
                        antialias: true,
                        alpha: true,
                        toneMapping: THREE.ACESFilmicToneMapping,
                        toneMappingExposure: 1.4,
                    }}
                    dpr={[1, 2]}
                    camera={{
                        fov: 45,
                        near: 0.01,
                        far: 1000,
                        position: [0, 0, 5],
                    }}
                    onCreated={() => {
                        setTimeout(() => setIsLoaded(true), 1200);
                    }}
                >
                    <Scene hovered={hovered} setHovered={setHovered} fill />
                </Canvas>
            </ModelErrorBoundary>

            {/* "Drag to rotate" hint */}
            <AnimatePresence>
                {isLoaded && (
                    <motion.div
                        key="drag-hint-fill"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-20"
                    >
                        <span className="text-[9px] tracking-[0.2em] uppercase text-white/30">
                            Drag to rotate
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Public export ─────────────────────────────────────────────────────────
export function ModelShowcase({ fill }: { fill?: boolean }) {
    if (fill) return <FillShowcase />;
    return <CircleShowcase />;
}
