"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import { AlertCircle, RefreshCw, RotateCcw } from "lucide-react";
import type { DishSpec } from "@/lib/dishes";
import { isWebGLAvailable } from "@/lib/device";
import {
    clear3DInitSentinel,
    createFpsMonitor,
    detectInitialPerformanceTier,
    getTierConfig,
    mark3DInitStart,
    mark3DInitSuccess,
    type TierConfig,
} from "@/lib/performance-tier";
import { getSharedLoaders, loadGlbCached } from "@/lib/three/stage-pool";
import { cn } from "@/lib/utils";

export type ViewerStatus = "idle" | "loading" | "ready" | "error";

interface ThreeDishStageProps {
    dish: DishSpec;
    inspectMode: boolean;
    prefersReducedMotion: boolean;
    variant?: "hero" | "product";
    hintTone?: "light" | "dark";
    onStatusChange?: (status: ViewerStatus, activeUrl?: string) => void;
    onModelReady?: (metricGroup: THREE.Group, activeUrl: string) => void;
    onTierChange?: (tier: TierConfig) => void;
    onInteract?: () => void;
}

function disposeObject3D(root: THREE.Object3D, protectedTexture?: THREE.Texture | null): void {
    root.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) {
            mesh.geometry.dispose();
        }
        const skinned = obj as THREE.SkinnedMesh;
        if (skinned.isSkinnedMesh && skinned.skeleton) {
            skinned.skeleton.dispose();
        }
        const mats = Array.isArray(mesh.material)
            ? mesh.material
            : mesh.material
              ? [mesh.material]
              : [];

        for (const mat of mats) {
            for (const val of Object.values(mat)) {
                if (
                    val &&
                    (val as THREE.Texture).isTexture &&
                    val !== protectedTexture
                ) {
                    (val as THREE.Texture).dispose();
                }
            }
            mat.dispose();
        }
    });
}

function applyResponsiveHeroViewOffset(
    camera: THREE.PerspectiveCamera,
    width: number,
    height: number,
    variant: "hero" | "product"
): void {
    if (variant !== "hero" || width <= 0 || height <= 0) {
        camera.clearViewOffset();
        return;
    }

    // Shift frustum window so (0,0,0) dish foot sits squarely on the sunlit wooden table
    // inside the non-overlapping stage region cleanly above .atelier-crystal-shelf.
    const isDesktop = width >= 640;
    const isTablet = width >= 460 && width < 640;
    const offsetX = isDesktop ? -width * 0.13 : isTablet ? -width * 0.06 : -width * 0.025;
    const offsetY = isDesktop ? -height * 0.255 : isTablet ? -height * 0.22 : -height * 0.21;

    camera.setViewOffset(width, height, offsetX, offsetY, width, height);
}

function createDaylightHospitalityEnvScene(): THREE.Scene {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x3a3731);

    // Warm timber ceiling light bounce
    const ceiling = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf4e3c6, side: THREE.DoubleSide })
    );
    ceiling.position.set(0, 4, 0);
    ceiling.rotation.x = Math.PI / 2;
    envScene.add(ceiling);

    // Warm bleached-oak dining tabletop lower bounce
    const tableFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshBasicMaterial({ color: 0xc8a882, side: THREE.DoubleSide })
    );
    tableFloor.position.set(0, -2.2, 0);
    tableFloor.rotation.x = -Math.PI / 2;
    envScene.add(tableFloor);

    // Cool natural garden daylight from left pavilion opening
    const gardenWindow = new THREE.Mesh(
        new THREE.PlaneGeometry(6, 5),
        new THREE.MeshBasicMaterial({ color: 0xd9eae0, side: THREE.DoubleSide })
    );
    gardenWindow.position.set(-4.5, 1.5, 1.5);
    gardenWindow.lookAt(0, 0, 0);
    envScene.add(gardenWindow);

    // Soft linen bounce fill from right side
    const rightFill = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 4),
        new THREE.MeshBasicMaterial({ color: 0xede2cf, side: THREE.DoubleSide })
    );
    rightFill.position.set(4.5, 1.0, -1.0);
    rightFill.lookAt(0, 0, 0);
    envScene.add(rightFill);

    return envScene;
}

function createContactShadowTexture(): THREE.CanvasTexture | null {
    if (typeof document === "undefined") return null;
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Dual-zone warm-umber contact AO matching sunlit oak wood
    const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        size * 0.04,
        size / 2,
        size / 2,
        size * 0.48
    );
    grad.addColorStop(0, "rgba(28, 18, 9, 0.92)");
    grad.addColorStop(0.22, "rgba(28, 18, 9, 0.56)");
    grad.addColorStop(0.54, "rgba(28, 18, 9, 0.18)");
    grad.addColorStop(1, "rgba(28, 18, 9, 0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
}

interface PreparedDishGroup {
    displayRoot: THREE.Group;
    metricRoot: THREE.Group;
    boundingRadius: number;
    targetY: number;
    footprintX: number;
    footprintZ: number;
}

/**
 * Preserves `gltf.scene` at exact 1:1 meters (`metricRoot`, centered X/Z, grounded minY = 0)
 * for true-scale iOS USDZ / AR export while wrapping a separate `displayRoot` normalized by
 * horizontal circumradius so square bases fit cleanly inside the stone turntable coaster.
 */
function prepareDishGroups(rawScene: THREE.Group, maxCircumradius = 0.175): PreparedDishGroup {
    rawScene.updateMatrixWorld(true);
    const rawBox = new THREE.Box3().setFromObject(rawScene);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);

    // Center X/Z at 0 and ground minY = 0 at exact 1:1 scale
    rawScene.position.x -= rawCenter.x;
    rawScene.position.z -= rawCenter.z;
    rawScene.position.y -= rawBox.min.y;

    const halfDiagHorizontal = Math.hypot(rawSize.x, rawSize.z) * 0.5;
    const effectiveRadius = Math.max(halfDiagHorizontal, rawSize.y * 0.62, 0.001);
    const displayScale = maxCircumradius / effectiveRadius;

    const displayRoot = new THREE.Group();
    displayRoot.name = "PlateSightDisplayRoot";
    displayRoot.scale.setScalar(displayScale);
    displayRoot.add(rawScene);
    displayRoot.updateMatrixWorld(true);

    const scaledBox = new THREE.Box3().setFromObject(displayRoot);
    const scaledSize = new THREE.Vector3();
    const scaledCenter = new THREE.Vector3();
    const sphere = new THREE.Sphere();
    scaledBox.getSize(scaledSize);
    scaledBox.getCenter(scaledCenter);
    scaledBox.getBoundingSphere(sphere);

    return {
        displayRoot,
        metricRoot: rawScene,
        boundingRadius: Math.max(sphere.radius, 0.16),
        targetY: Math.max(0.03, scaledCenter.y * 0.7),
        footprintX: Math.min(0.42, Math.max(0.24, scaledSize.x * 1.15)),
        footprintZ: Math.min(0.42, Math.max(0.24, scaledSize.z * 1.15)),
    };
}

function parseCameraGoal(
    orbit: string,
    boundingRadius: number,
    targetY: number,
    fovDeg = 31
): THREE.Vector3 {
    const parts = orbit.trim().split(/\s+/);
    const thetaDeg = Number.parseFloat(parts[0] || "28") || 28;
    const phiDeg = Number.parseFloat(parts[1] || "56") || 56;
    const distRaw = parts[2] || "105%";
    const scaleBias = distRaw.endsWith("%")
        ? (Number.parseFloat(distRaw) || 105) / 100
        : 1.05;

    const halfFov = THREE.MathUtils.degToRad(fovDeg * 0.5);
    const fitDistance = (boundingRadius / Math.sin(halfFov)) * 1.24 * scaleBias;

    const phi = THREE.MathUtils.degToRad(Math.max(24, Math.min(76, phiDeg)));
    const theta = THREE.MathUtils.degToRad(thetaDeg);

    const sinPhiRadius = Math.sin(phi) * fitDistance;
    return new THREE.Vector3(
        sinPhiRadius * Math.sin(theta),
        Math.cos(phi) * fitDistance + targetY,
        sinPhiRadius * Math.cos(theta)
    );
}

export function ThreeDishStage({
    dish,
    inspectMode,
    prefersReducedMotion,
    variant = "hero",
    hintTone = "dark",
    onStatusChange,
    onModelReady,
    onTierChange,
    onInteract,
}: ThreeDishStageProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [webglOk, setWebglOk] = useState(true);
    const [contextLost, setContextLost] = useState(false);
    const [status, setStatus] = useState<ViewerStatus>("loading");
    const [progress, setProgress] = useState(0);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [tierConfig, setTierConfig] = useState<TierConfig>(() =>
        typeof window === "undefined"
            ? getTierConfig("balanced")
            : detectInitialPerformanceTier()
    );
    const [retryNonce, setRetryNonce] = useState(0);

    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const shadowCatcherRef = useRef<THREE.Mesh | null>(null);
    const contactBlobRef = useRef<THREE.Mesh | null>(null);
    const envRTTextureRef = useRef<THREE.Texture | null>(null);
    const activeDisplayRootRef = useRef<THREE.Group | null>(null);
    const activeOrbitMetaRef = useRef<{ radius: number; targetY: number }>({
        radius: 0.22,
        targetY: 0.045,
    });

    const scheduleRenderRef = useRef<() => void>(() => {});
    const isVisibleRef = useRef(true);
    const isDocHiddenRef = useRef(false);
    const needsRenderRef = useRef(true);
    const interactingRef = useRef(false);
    const tweeningRef = useRef(false);
    const settledFramesRef = useRef(0);
    const loadTokenRef = useRef(0);
    const resumeAutoRotateTimerRef = useRef<number | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const inspectModeRef = useRef(inspectMode);
    const reducedMotionRef = useRef(prefersReducedMotion);
    const tierRef = useRef(tierConfig);
    const dishRef = useRef(dish);
    const onStatusChangeRef = useRef(onStatusChange);
    const onModelReadyRef = useRef(onModelReady);
    const onTierChangeRef = useRef(onTierChange);
    const onInteractRef = useRef(onInteract);

    inspectModeRef.current = inspectMode;
    reducedMotionRef.current = prefersReducedMotion;
    tierRef.current = tierConfig;
    dishRef.current = dish;
    onStatusChangeRef.current = onStatusChange;
    onModelReadyRef.current = onModelReady;
    onTierChangeRef.current = onTierChange;
    onInteractRef.current = onInteract;

    const updateStatus = useCallback((next: ViewerStatus, activeUrl?: string) => {
        setStatus(next);
        onStatusChangeRef.current?.(next, activeUrl);
    }, []);

    // Mount single persistent WebGLRenderer + calibrated daylight studio scene
    useEffect(() => {
        if (!isWebGLAvailable()) {
            setWebglOk(false);
            updateStatus("error");
            return;
        }

        const container = containerRef.current;
        if (!container) return;

        const initialTier = detectInitialPerformanceTier();
        mark3DInitStart();
        setTierConfig(initialTier);
        tierRef.current = initialTier;
        onTierChangeRef.current?.(initialTier);

        const width = Math.max(container.clientWidth, 240);
        const height = Math.max(container.clientHeight, 200);

        const scene = new THREE.Scene();
        sceneRef.current = scene;

        const stageFov = variant === "hero" ? 40 : 31;
        const heroOrbit = variant === "hero" && dishRef.current.heroOrbit ? dishRef.current.heroOrbit : dishRef.current.viewer.cameraOrbit;
        const camera = new THREE.PerspectiveCamera(stageFov, width / height, 0.04, 20);
        camera.position.copy(
            parseCameraGoal(heroOrbit, 0.22, 0.045, stageFov)
        );
        applyResponsiveHeroViewOffset(camera, width, height, variant);
        cameraRef.current = camera;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: initialTier.antialias,
                powerPreference: "high-performance",
            });
        } catch {
            clear3DInitSentinel();
            setWebglOk(false);
            updateStatus("error");
            return;
        }

        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = dishRef.current.viewer.exposure;
        renderer.shadowMap.enabled = initialTier.shadows;
        renderer.shadowMap.autoUpdate = false;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.setPixelRatio(initialTier.maxPixelRatio);
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.setAttribute("aria-hidden", "true");

        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Warm hospitality PMREM reflection map (skipped cleanly on low tier)
        let pmremRT: THREE.WebGLRenderTarget | null = null;
        if (initialTier.pmrem) {
            const pmrem = new THREE.PMREMGenerator(renderer);
            const envScene = createDaylightHospitalityEnvScene();
            pmremRT = pmrem.fromScene(envScene, 0.04);
            scene.environment = pmremRT.texture;
            envRTTextureRef.current = pmremRT.texture;
            disposeObject3D(envScene);
            pmrem.dispose();
        }

        // Daylight garden-room lighting rig matching Reference A (left garden pond opening + warm oak table bounce)
        const hemiLight = new THREE.HemisphereLight(0xeef3eb, 0xc8a882, 0.54);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xffeed6, 1.36);
        keyLight.position.set(-1.35, 2.35, 1.05);
        if (initialTier.shadows) {
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.set(512, 512);
            keyLight.shadow.camera.near = 0.5;
            keyLight.shadow.camera.far = 6;
            keyLight.shadow.camera.left = -0.36;
            keyLight.shadow.camera.right = 0.36;
            keyLight.shadow.camera.top = 0.36;
            keyLight.shadow.camera.bottom = -0.36;
            keyLight.shadow.bias = -0.0005;
        }
        scene.add(keyLight);

        const gardenFill = new THREE.DirectionalLight(0xd9eae0, 0.52);
        gardenFill.position.set(-1.8, 0.9, 0.8);
        scene.add(gardenFill);

        const rimLight = new THREE.DirectionalLight(0xe6c89a, 0.50);
        rimLight.position.set(1.2, 1.2, -1.6);
        scene.add(rimLight);

        // Soft warm contact AO directly beneath the plate/vessel without obstructing the wood tabletop
        const shadowTex = createContactShadowTexture();
        const blobGeo = new THREE.PlaneGeometry(0.42, 0.42);
        const blobMat = new THREE.MeshBasicMaterial({
            map: shadowTex ?? undefined,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            opacity: shadowTex ? 0.78 : 0,
        });
        const contactBlob = new THREE.Mesh(blobGeo, blobMat);
        contactBlob.rotation.x = -Math.PI / 2;
        contactBlob.position.y = 0.0001;
        contactBlob.renderOrder = 1;
        scene.add(contactBlob);
        contactBlobRef.current = contactBlob;

        // Real-time directional shadow catcher plane on high tier
        const shadowCatcherGeo = new THREE.PlaneGeometry(0.76, 0.76);
        const shadowCatcherMat = new THREE.ShadowMaterial({ color: 0x2a1c0e, opacity: 0.24 });
        const shadowCatcher = new THREE.Mesh(shadowCatcherGeo, shadowCatcherMat);
        shadowCatcher.rotation.x = -Math.PI / 2;
        shadowCatcher.position.y = 0.0003;
        shadowCatcher.renderOrder = 2;
        shadowCatcher.receiveShadow = initialTier.shadows;
        shadowCatcher.visible = initialTier.shadows;
        scene.add(shadowCatcher);
        shadowCatcherRef.current = shadowCatcher;

        // OrbitControls + restore touchAction according to inspectMode
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(0, 0.045, 0);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.enablePan = false;
        controls.enableZoom = inspectModeRef.current;
        controls.minPolarAngle = Math.PI * 0.14;
        controls.maxPolarAngle = Math.PI * 0.45;
        controls.minDistance = variant === "hero" ? 0.30 : 0.42;
        controls.maxDistance = 1.25;
        // Rest grounded after entrance tween so demand-driven RAF stays at 0% GPU/CPU when idle
        controls.autoRotate = false;
        controls.update();
        controlsRef.current = controls;

        renderer.domElement.style.touchAction = inspectModeRef.current ? "none" : "pan-y";

        let rafId = 0;
        let rafScheduled = false;

        const scheduleRender = () => {
            needsRenderRef.current = true;
            if (!rafScheduled && isVisibleRef.current && !isDocHiddenRef.current && rendererRef.current) {
                rafScheduled = true;
                rafId = window.requestAnimationFrame(tick);
            }
        };
        scheduleRenderRef.current = scheduleRender;

        const handleControlChange = () => {
            scheduleRender();
        };

        const handleControlStart = () => {
            interactingRef.current = true;
            setHasInteracted(true);
            onInteractRef.current?.();
            controls.autoRotate = false;
            if (resumeAutoRotateTimerRef.current) {
                window.clearTimeout(resumeAutoRotateTimerRef.current);
            }
            scheduleRender();
        };

        const handleControlEnd = () => {
            interactingRef.current = false;
            scheduleRender();
        };

        controls.addEventListener("change", handleControlChange);
        controls.addEventListener("start", handleControlStart);
        controls.addEventListener("end", handleControlEnd);

        // Initialize shared singleton loader pool
        getSharedLoaders(renderer);

        const onContextLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
            updateStatus("error");
        };
        const onContextRestored = () => {
            setContextLost(false);
            setRetryNonce((n) => n + 1);
        };
        renderer.domElement.addEventListener("webglcontextlost", onContextLost);
        renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

        // Responsive resize handling (recalculates setViewOffset & draws synchronously to avoid clearing flashes)
        let lastW = width;
        let lastH = height;
        let lastDpr = renderer.getPixelRatio();
        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry || !rendererRef.current || !cameraRef.current) return;
            const w = Math.round(entry.contentRect.width);
            const h = Math.round(entry.contentRect.height);
            if (w <= 0 || h <= 0) return;

            const targetDpr = Math.min(window.devicePixelRatio || 1, tierRef.current.maxPixelRatio);
            if (w === lastW && h === lastH && targetDpr === lastDpr) return;
            lastW = w;
            lastH = h;
            lastDpr = targetDpr;

            cameraRef.current.aspect = w / h;
            applyResponsiveHeroViewOffset(cameraRef.current, w, h, variant);
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setPixelRatio(targetDpr);
            rendererRef.current.setSize(w, h, false);
            scheduleRender();
        });
        resizeObserver.observe(container);

        const fpsMonitor = createFpsMonitor(initialTier.tier, (nextTier) => {
            const updated = getTierConfig(nextTier, reducedMotionRef.current);
            setTierConfig(updated);
            tierRef.current = updated;
            renderer.setPixelRatio(updated.maxPixelRatio);

            if (!updated.shadows && shadowCatcherRef.current) {
                shadowCatcherRef.current.visible = false;
                keyLight.castShadow = false;
                renderer.shadowMap.enabled = false;
            }
            if (!updated.pmrem && sceneRef.current) {
                sceneRef.current.environment = null;
                activeDisplayRootRef.current?.traverse((obj) => {
                    const m = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
                    if (m && "envMapIntensity" in m) {
                        m.envMapIntensity = 0;
                    }
                });
            }
            if (!updated.autoRotate && controlsRef.current) {
                controlsRef.current.autoRotate = false;
            }
            onTierChangeRef.current?.(updated);
            scheduleRender();
        });

        const io = new IntersectionObserver(
            (entries) => {
                const visible = Boolean(entries[0]?.isIntersecting);
                isVisibleRef.current = visible;
                if (visible) {
                    fpsMonitor.reset();
                    scheduleRender();
                }
            },
            { threshold: 0.05 }
        );
        io.observe(container);

        const onVisChange = () => {
            isDocHiddenRef.current = document.hidden;
            if (!document.hidden) {
                fpsMonitor.reset();
                scheduleRender();
            }
        };
        document.addEventListener("visibilitychange", onVisChange);

        const onPageHide = () => {
            clear3DInitSentinel();
        };
        window.addEventListener("pagehide", onPageHide);

        function tick(now: number) {
            rafScheduled = false;
            if (!isVisibleRef.current || isDocHiddenRef.current || !rendererRef.current) {
                return;
            }

            const keepAlive =
                needsRenderRef.current ||
                controls.autoRotate ||
                interactingRef.current ||
                tweeningRef.current;

            if (!keepAlive) return;

            needsRenderRef.current = false;
            const changed = controls.update();
            if (changed) needsRenderRef.current = true;

            renderer.render(scene, camera);

            if (activeDisplayRootRef.current && settledFramesRef.current < 4) {
                settledFramesRef.current += 1;
                if (settledFramesRef.current === 3) {
                    mark3DInitSuccess();
                }
            }

            fpsMonitor.recordFrame(
                now,
                Boolean(controls.autoRotate || interactingRef.current || tweeningRef.current)
            );

            if (
                needsRenderRef.current ||
                controls.autoRotate ||
                interactingRef.current ||
                tweeningRef.current
            ) {
                rafScheduled = true;
                rafId = window.requestAnimationFrame(tick);
            }
        }
        scheduleRender();

        return () => {
            const resumeTimer = resumeAutoRotateTimerRef.current;
            window.cancelAnimationFrame(rafId);
            rafScheduled = false;
            scheduleRenderRef.current = () => {};
            if (resumeTimer) {
                window.clearTimeout(resumeTimer);
            }
            resizeObserver.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", onVisChange);
            window.removeEventListener("pagehide", onPageHide);
            controls.removeEventListener("change", handleControlChange);
            controls.removeEventListener("start", handleControlStart);
            controls.removeEventListener("end", handleControlEnd);
            renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
            renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);

            gsap.killTweensOf(camera.position);
            if (activeDisplayRootRef.current) {
                gsap.killTweensOf(activeDisplayRootRef.current.scale);
                gsap.killTweensOf(activeDisplayRootRef.current.position);
                gsap.killTweensOf(activeDisplayRootRef.current.rotation);
                scene.remove(activeDisplayRootRef.current);
                disposeObject3D(activeDisplayRootRef.current, envRTTextureRef.current);
                activeDisplayRootRef.current = null;
            }

            blobGeo.dispose();
            blobMat.dispose();
            shadowTex?.dispose();
            shadowCatcherGeo.dispose();
            shadowCatcherMat.dispose();
            pmremRT?.dispose();
            envRTTextureRef.current = null;

            controls.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }

            clear3DInitSentinel();
            rendererRef.current = null;
            sceneRef.current = null;
            cameraRef.current = null;
            controlsRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Sync inspectMode & pinch touchAction dynamically
    useEffect(() => {
        if (!controlsRef.current) return;
        controlsRef.current.enableZoom = inspectMode;
        controlsRef.current.autoRotate = false;
        if (rendererRef.current) {
            rendererRef.current.domElement.style.touchAction = inspectMode ? "none" : "pan-y";
        }
        scheduleRenderRef.current();
    }, [inspectMode, prefersReducedMotion]);

    // Load active dish via singleton pool + buffer LRU
    useEffect(() => {
        const renderer = rendererRef.current;
        const scene = sceneRef.current;
        const camera = cameraRef.current;
        const controls = controlsRef.current;
        if (!renderer || !scene || !camera || !controls || !webglOk || contextLost) {
            return;
        }

        const token = ++loadTokenRef.current;
        abortControllerRef.current?.abort();

        updateStatus("loading");
        setProgress(0);

        const { gltfLoader } = getSharedLoaders(renderer);
        const stageFov = variant === "hero" ? 40 : 31;
        const activeOrbit =
            variant === "hero" && dish.heroOrbit ? dish.heroOrbit : dish.viewer.cameraOrbit;
        const maxCircumradius =
            variant === "hero" ? dish.heroRadius ?? 0.168 : 0.185;

        const runLoad = async (urlToLoad: string, allowFallback: boolean) => {
            const attemptCtrl = new AbortController();
            abortControllerRef.current = attemptCtrl;

            const timeoutId = window.setTimeout(() => {
                attemptCtrl.abort();
            }, 15000);

            try {
                const gltf = await loadGlbCached(
                    urlToLoad,
                    gltfLoader,
                    attemptCtrl.signal,
                    (pct) => {
                        if (loadTokenRef.current === token) setProgress(pct);
                    }
                );
                window.clearTimeout(timeoutId);

                if (loadTokenRef.current !== token || !sceneRef.current) {
                    disposeObject3D(gltf.scene, envRTTextureRef.current);
                    return;
                }

                // Cleanly remove & dispose outgoing model
                gsap.killTweensOf(camera.position);
                if (activeDisplayRootRef.current) {
                    const outgoing = activeDisplayRootRef.current;
                    gsap.killTweensOf(outgoing.scale);
                    gsap.killTweensOf(outgoing.position);
                    gsap.killTweensOf(outgoing.rotation);
                    sceneRef.current.remove(outgoing);
                    disposeObject3D(outgoing, envRTTextureRef.current);
                    activeDisplayRootRef.current = null;
                }

                const prepared = prepareDishGroups(gltf.scene, maxCircumradius);
                activeOrbitMetaRef.current = {
                    radius: prepared.boundingRadius,
                    targetY: prepared.targetY,
                };

                // Configure shadows & tier-aware envMapIntensity without altering metric scale
                prepared.metricRoot.traverse((obj) => {
                    const mesh = obj as THREE.Mesh;
                    if (!mesh.isMesh) return;
                    mesh.castShadow = tierRef.current.shadows;
                    mesh.receiveShadow = tierRef.current.shadows;
                    const mats = Array.isArray(mesh.material)
                        ? mesh.material
                        : mesh.material
                          ? [mesh.material]
                          : [];
                    for (const mat of mats) {
                        if ("envMapIntensity" in mat) {
                            (mat as THREE.MeshStandardMaterial).envMapIntensity =
                                tierRef.current.envMapIntensity;
                        }
                    }
                });

                // Size contact shadow footprint specifically to the scaled dish platter
                if (contactBlobRef.current) {
                    contactBlobRef.current.scale.set(
                        prepared.footprintX / 0.42,
                        prepared.footprintZ / 0.42,
                        1
                    );
                }

                sceneRef.current.add(prepared.displayRoot);
                activeDisplayRootRef.current = prepared.displayRoot;

                if (rendererRef.current) {
                    rendererRef.current.toneMappingExposure = dish.viewer.exposure;
                    rendererRef.current.shadowMap.needsUpdate = true;
                }

                const goalPos = parseCameraGoal(
                    activeOrbit,
                    prepared.boundingRadius,
                    prepared.targetY,
                    stageFov
                );

                if (reducedMotionRef.current) {
                    camera.position.copy(goalPos);
                    controls.target.set(0, prepared.targetY, 0);
                    controls.update();
                    if (rendererRef.current) {
                        rendererRef.current.shadowMap.needsUpdate = true;
                    }
                    scheduleRenderRef.current();
                } else {
                    const targetScale = prepared.displayRoot.scale.x;
                    prepared.displayRoot.scale.setScalar(targetScale * 0.92);
                    prepared.displayRoot.position.y = -0.008;
                    prepared.displayRoot.rotation.y = -0.22;

                    tweeningRef.current = true;
                    gsap.to(prepared.displayRoot.scale, {
                        x: targetScale,
                        y: targetScale,
                        z: targetScale,
                        duration: 0.5,
                        ease: "power3.out",
                    });
                    gsap.to(prepared.displayRoot.position, {
                        y: 0,
                        duration: 0.5,
                        ease: "power3.out",
                    });
                    gsap.to(prepared.displayRoot.rotation, {
                        y: 0,
                        duration: 0.58,
                        ease: "power3.out",
                    });

                    gsap.to(camera.position, {
                        x: goalPos.x,
                        y: goalPos.y,
                        z: goalPos.z,
                        duration: 0.55,
                        ease: "power2.out",
                        onUpdate: () => {
                            controls.target.set(0, prepared.targetY, 0);
                            controls.update();
                            scheduleRenderRef.current();
                        },
                        onComplete: () => {
                            tweeningRef.current = false;
                            if (rendererRef.current) {
                                rendererRef.current.shadowMap.needsUpdate = true;
                            }
                            scheduleRenderRef.current();
                        },
                    });
                }

                setProgress(100);
                scheduleRenderRef.current();
                updateStatus("ready", urlToLoad);
                onModelReadyRef.current?.(prepared.metricRoot, urlToLoad);
            } catch {
                window.clearTimeout(timeoutId);
                if (loadTokenRef.current !== token) return;
                if (allowFallback && dish.fallbackModelUrl) {
                    void runLoad(dish.fallbackModelUrl, false);
                    return;
                }
                clear3DInitSentinel();
                updateStatus("error");
            }
        };

        void runLoad(dish.modelUrl, true);

        return () => {
            abortControllerRef.current?.abort();
            gsap.killTweensOf(camera.position);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dish.id, dish.modelUrl, retryNonce, webglOk, contextLost, variant]);

    const handleResetView = () => {
        const camera = cameraRef.current;
        const controls = controlsRef.current;
        if (!camera || !controls) return;

        const { radius, targetY } = activeOrbitMetaRef.current;
        const stageFov = variant === "hero" ? 40 : 31;
        const activeOrbit =
            variant === "hero" && dish.heroOrbit ? dish.heroOrbit : dish.viewer.cameraOrbit;
        const goalPos = parseCameraGoal(activeOrbit, radius, targetY, stageFov);

        if (prefersReducedMotion) {
            camera.position.copy(goalPos);
            controls.target.set(0, targetY, 0);
            controls.update();
            scheduleRenderRef.current();
            return;
        }

        tweeningRef.current = true;
        gsap.to(camera.position, {
            x: goalPos.x,
            y: goalPos.y,
            z: goalPos.z,
            duration: 0.55,
            ease: "power2.out",
            onUpdate: () => {
                controls.target.set(0, targetY, 0);
                controls.update();
                scheduleRenderRef.current();
            },
            onComplete: () => {
                tweeningRef.current = false;
                scheduleRenderRef.current();
            },
        });
    };

    const handleRetry = () => {
        if (!isWebGLAvailable()) {
            setWebglOk(false);
            updateStatus("error");
            return;
        }
        setContextLost(false);
        setRetryNonce((n) => n + 1);
    };

    return (
        <div
            data-tier={tierConfig.tier}
            className={cn(
                "relative w-full select-none",
                variant === "hero"
                    ? "h-full"
                    : "h-[270px] sm:h-[360px] lg:h-[440px]"
            )}
        >
            {/* Initial photo poster only when WebGL fallback or loading (deferring behind hero garden LCP) */}
            <div
                className={cn(
                    "pointer-events-none absolute inset-4 sm:inset-6 flex items-center justify-center transition-opacity duration-300",
                    status === "ready" && !contextLost && webglOk
                        ? "opacity-0"
                        : "opacity-100"
                )}
            >
                <div className="relative w-full h-full max-w-[260px] max-h-[210px] rounded-2xl overflow-hidden">
                    <Image
                        src={dish.posterUrl}
                        alt={`${dish.name} — ${dish.description}`}
                        fill
                        sizes="(max-width: 640px) 64vw, 260px"
                        className="object-contain drop-shadow-[0_18px_28px_rgba(24,32,27,0.32)]"
                    />
                </div>
            </div>

            {/* Persistent Three.js Canvas Host */}
            <div
                ref={containerRef}
                className={cn(
                    "relative z-10 w-full h-full transition-opacity duration-300",
                    status === "ready" && !contextLost && webglOk
                        ? "opacity-100"
                        : "opacity-0"
                )}
            />

            {/* Loading Progress Pill */}
            {status === "loading" && webglOk && !contextLost && (
                <div
                    role="progressbar"
                    aria-label={`Loading ${dish.name} 3D model`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    className={cn(
                        "pointer-events-none absolute z-20 px-3.5 py-1.5 rounded-full atelier-crystal-shelf text-xs font-medium text-[#1C241E] flex items-center gap-2 whitespace-nowrap",
                        variant === "hero" ? "top-3.5 left-3.5 sm:top-4 sm:left-4" : "top-3 left-1/2 -translate-x-1/2"
                    )}
                >
                    <span className="h-2 w-2 rounded-full bg-[#8A612B] animate-pulse" aria-hidden="true" />
                    <span className="tabular-nums">
                        {progress > 0 && progress < 100
                            ? `Loading dish (${progress}%)…`
                            : "Preparing 3D view…"}
                    </span>
                </div>
            )}

            {/* Graceful Error / Context Loss Fallback */}
            {(status === "error" || !webglOk || contextLost) && (
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full atelier-crystal-shelf flex items-center gap-2.5 text-xs text-[#1C241E] whitespace-nowrap">
                    <AlertCircle className="h-4 w-4 text-[#8A612B] shrink-0" aria-hidden="true" />
                    <span>
                        {!webglOk || contextLost
                            ? "3D preview unavailable on this device."
                            : "Could not load 3D dish."}
                    </span>
                    {webglOk && (
                        <button
                            type="button"
                            onClick={handleRetry}
                            className="inline-flex items-center gap-1 font-semibold text-[#8A612B] hover:underline ml-1 min-h-[32px] px-1"
                        >
                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            Retry
                        </button>
                    )}
                </div>
            )}

            {/* Subtle Orbit Cue & Reset Button (top-right in hero so oak table center stays clear) */}
            <div
                className={cn(
                    "absolute z-20 flex items-center gap-2 whitespace-nowrap",
                    variant === "hero"
                        ? "top-3.5 right-3.5 sm:top-4 sm:right-4"
                        : "bottom-3 left-1/2 -translate-x-1/2"
                )}
            >
                <span
                    className={cn(
                        "px-3 py-1.5 rounded-full text-xs tabular-nums border whitespace-nowrap",
                        hintTone === "light"
                            ? "atelier-crystal-shelf text-[#1C241E]"
                            : "bg-[#18201B]/80 border-white/15 text-[#F6F2EB]"
                    )}
                >
                    {inspectMode
                        ? "Drag to orbit · Scroll or pinch to zoom"
                        : hasInteracted
                          ? "Drag to inspect 360°"
                          : "Rotate 360°"}
                </span>
                {status === "ready" && webglOk && !contextLost && (
                    <button
                        type="button"
                        onClick={handleResetView}
                        aria-label="Reset 3D dish angle"
                        title="Reset view"
                        className={cn(
                            "h-10 w-10 rounded-full border flex items-center justify-center transition-colors",
                            hintTone === "light"
                                ? "atelier-crystal-shelf text-[#1C241E] hover:bg-white"
                                : "bg-[#18201B]/80 border-white/15 text-[#F6F2EB] hover:bg-[#1F3026]"
                        )}
                    >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
}
