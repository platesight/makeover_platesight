"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { BrandMark } from "@/components/ui/logo";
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

const STAGE_FOV_DEG = 34;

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

function createStudioEnvScene(): THREE.Scene {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x3b352d);

    const overhead = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshBasicMaterial({ color: 0xfff8ec, side: THREE.DoubleSide })
    );
    overhead.position.set(0, 4, 0);
    overhead.rotation.x = Math.PI / 2;
    envScene.add(overhead);

    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshBasicMaterial({ color: 0xd8cfc2, side: THREE.DoubleSide })
    );
    floor.position.set(0, -2.5, 0);
    floor.rotation.x = -Math.PI / 2;
    envScene.add(floor);

    const coolSide = new THREE.Mesh(
        new THREE.PlaneGeometry(6, 5),
        new THREE.MeshBasicMaterial({ color: 0xf0f4f7, side: THREE.DoubleSide })
    );
    coolSide.position.set(-4.5, 1.4, 1.5);
    coolSide.lookAt(0, 0, 0);
    envScene.add(coolSide);

    const warmSide = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 4),
        new THREE.MeshBasicMaterial({ color: 0xf7ebd9, side: THREE.DoubleSide })
    );
    warmSide.position.set(4.5, 1.2, -1.2);
    warmSide.lookAt(0, 0, 0);
    envScene.add(warmSide);

    return envScene;
}

interface PreparedDishGroup {
    displayRoot: THREE.Group;
    metricRoot: THREE.Group;
    boundingRadius: number;
}

/**
 * Preserves `gltf.scene` at exact 1:1 meters (`metricRoot`, centered X/Z, grounded minY = 0)
 * for true-scale iOS USDZ / AR export while centering `displayRoot` symmetrically at (0, 0, 0).
 */
function prepareDishGroups(rawScene: THREE.Group, maxCircumradius = 0.165): PreparedDishGroup {
    rawScene.updateMatrixWorld(true);
    const rawBox = new THREE.Box3().setFromObject(rawScene);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);

    // Keep AR metricRoot centered horizontally and bottom-flush at y = 0 in meters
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
    const scaledCenter = new THREE.Vector3();
    const sphere = new THREE.Sphere();
    scaledBox.getCenter(scaledCenter);
    scaledBox.getBoundingSphere(sphere);

    // Vertically center the display wrapper around world origin (0, 0, 0) cleanly
    displayRoot.position.y = -scaledCenter.y;
    displayRoot.updateMatrixWorld(true);

    return {
        displayRoot,
        metricRoot: rawScene,
        boundingRadius: Math.max(sphere.radius, 0.145),
    };
}

function parseCameraGoal(
    orbit: string,
    boundingRadius: number,
    aspect = 1.5,
    fovDeg = STAGE_FOV_DEG
): { position: THREE.Vector3; fitDistance: number } {
    const parts = orbit.trim().split(/\s+/);
    const thetaDeg = Number.parseFloat(parts[0] || "24") || 24;
    const phiDeg = Number.parseFloat(parts[1] || "56") || 56;
    const distRaw = parts[2] || "96%";
    const scaleBias = distRaw.endsWith("%")
        ? (Number.parseFloat(distRaw) || 96) / 100
        : 0.96;

    const halfV = THREE.MathUtils.degToRad(fovDeg * 0.5);
    // Keep horizontal framing balanced on narrower mobile/portrait containers too
    const effectiveHalfFov = Math.atan(Math.tan(halfV) * Math.min(Math.max(aspect, 0.75), 1.0));
    const fitDistance = (boundingRadius / Math.sin(effectiveHalfFov)) * 1.06 * scaleBias;

    // Strict upper-hemisphere elevation (never lets camera look up from underneath)
    const phi = THREE.MathUtils.degToRad(Math.max(18, Math.min(72, phiDeg)));
    const theta = THREE.MathUtils.degToRad(thetaDeg);

    const sinPhiRadius = Math.sin(phi) * fitDistance;
    return {
        position: new THREE.Vector3(
            sinPhiRadius * Math.sin(theta),
            Math.cos(phi) * fitDistance,
            sinPhiRadius * Math.cos(theta)
        ),
        fitDistance,
    };
}

export function ThreeDishStage({
    dish,
    inspectMode,
    prefersReducedMotion,
    variant = "hero",
    hintTone = "light",
    onStatusChange,
    onModelReady,
    onTierChange,
    onInteract,
}: ThreeDishStageProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [webglOk, setWebglOk] = useState(true);
    const [contextLost, setContextLost] = useState(false);
    const [status, setStatus] = useState<ViewerStatus>("loading");
    const [progress, setProgress] = useState<number | null>(null);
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
    const envRTTextureRef = useRef<THREE.Texture | null>(null);
    const envRTRef = useRef<THREE.WebGLRenderTarget | null>(null);
    const activeDisplayRootRef = useRef<THREE.Group | null>(null);
    const activeOrbitMetaRef = useRef<{ radius: number }>({ radius: 0.17 });

    const scheduleRenderRef = useRef<() => void>(() => {});
    const isVisibleRef = useRef(true);
    const isDocHiddenRef = useRef(false);
    const needsRenderRef = useRef(true);
    const interactingRef = useRef(false);
    const tweeningRef = useRef(false);
    const settledFramesRef = useRef(0);
    const loadTokenRef = useRef(0);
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

    // Mount single persistent WebGLRenderer + clean studio lighting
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

        const initialOrbit =
            variant === "hero" && dishRef.current.heroOrbit
                ? dishRef.current.heroOrbit
                : dishRef.current.viewer.cameraOrbit;
        const initialGoal = parseCameraGoal(initialOrbit, 0.17, width / height, STAGE_FOV_DEG);

        const camera = new THREE.PerspectiveCamera(STAGE_FOV_DEG, width / height, 0.04, 20);
        camera.position.copy(initialGoal.position);
        camera.lookAt(0, 0, 0);
        cameraRef.current = camera;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: initialTier.antialias,
                powerPreference: "high-performance",
                stencil: false,
                preserveDrawingBuffer: false,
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
        renderer.shadowMap.enabled = false;
        renderer.setPixelRatio(initialTier.maxPixelRatio);
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.setAttribute("aria-hidden", "true");

        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Neutral studio PMREM reflection map (built once)
        if (initialTier.pmrem) {
            const pmrem = new THREE.PMREMGenerator(renderer);
            const envScene = createStudioEnvScene();
            const pmremRT = pmrem.fromScene(envScene, 0.04);
            scene.environment = pmremRT.texture;
            scene.environmentIntensity = initialTier.envMapIntensity;
            envRTTextureRef.current = pmremRT.texture;
            envRTRef.current = pmremRT;
            disposeObject3D(envScene);
            pmrem.dispose();
        }

        // Balanced 3-point culinary studio lighting
        const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0xd8cfc2, 0.72);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.42);
        keyLight.position.set(-1.2, 2.4, 1.4);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xf0f4f8, 0.56);
        fillLight.position.set(1.6, 1.2, 1.2);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xffe9cc, 0.48);
        rimLight.position.set(0.4, 1.3, -1.8);
        scene.add(rimLight);

        // OrbitControls: free 360° horizontal spin, strictly clamped to upper hemisphere
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(0, 0, 0);
        controls.enableDamping = true;
        controls.dampingFactor = 0.085;
        controls.rotateSpeed = 0.88;
        controls.zoomSpeed = 0.85;
        controls.enablePan = false;
        controls.enableZoom = inspectModeRef.current;
        controls.minAzimuthAngle = -Infinity;
        controls.maxAzimuthAngle = Infinity;
        controls.minPolarAngle = Math.PI * 0.08; // Top-down plating view (~14.4 deg)
        controls.maxPolarAngle = Math.PI * 0.42; // Side horizon stop (~75.6 deg — never below dish!)
        controls.minDistance = 0.28;
        controls.maxDistance = 1.45;
        controls.autoRotate = false;
        controls.update();
        controlsRef.current = controls;

        renderer.domElement.style.touchAction = "none";

        let rafId = 0;
        let rafScheduled = false;
        let insideTick = false;

        const scheduleRender = () => {
            needsRenderRef.current = true;
            if (
                !insideTick &&
                !rafScheduled &&
                isVisibleRef.current &&
                !isDocHiddenRef.current &&
                rendererRef.current
            ) {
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
            onInteractRef.current?.();
            controls.autoRotate = false;
            scheduleRender();
        };

        const handleControlEnd = () => {
            interactingRef.current = false;
            scheduleRender();
        };

        controls.addEventListener("change", handleControlChange);
        controls.addEventListener("start", handleControlStart);
        controls.addEventListener("end", handleControlEnd);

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
            renderer.setSize(lastW, lastH, false);
            lastDpr = updated.maxPixelRatio;

            if (!updated.pmrem && sceneRef.current) {
                sceneRef.current.environmentIntensity = 0;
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

            insideTick = true;
            needsRenderRef.current = false;
            const changed = controls.update();
            insideTick = false;

            if (changed) {
                needsRenderRef.current = true;
            }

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
                !rafScheduled &&
                (needsRenderRef.current ||
                    controls.autoRotate ||
                    interactingRef.current ||
                    tweeningRef.current)
            ) {
                rafScheduled = true;
                rafId = window.requestAnimationFrame(tick);
            }
        }
        scheduleRender();

        return () => {
            window.cancelAnimationFrame(rafId);
            rafScheduled = false;
            insideTick = false;
            tweeningRef.current = false;
            scheduleRenderRef.current = () => {};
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
                gsap.killTweensOf(activeDisplayRootRef.current.rotation);
                scene.remove(activeDisplayRootRef.current);
                disposeObject3D(activeDisplayRootRef.current, envRTTextureRef.current);
                activeDisplayRootRef.current = null;
            }

            envRTRef.current?.dispose();
            envRTRef.current = null;
            envRTTextureRef.current = null;

            controls.dispose();
            renderer.renderLists.dispose();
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

    // Sync inspectMode (pinch/scroll zoom) dynamically
    useEffect(() => {
        if (!controlsRef.current) return;
        controlsRef.current.enableZoom = inspectMode;
        controlsRef.current.autoRotate = false;
        scheduleRenderRef.current();
    }, [inspectMode, prefersReducedMotion]);

    // Load active dish on-demand via singleton pool + buffer LRU
    useEffect(() => {
        const renderer = rendererRef.current;
        const scene = sceneRef.current;
        const camera = cameraRef.current;
        const controls = controlsRef.current;
        const container = containerRef.current;
        if (!renderer || !scene || !camera || !controls || !container || !webglOk || contextLost) {
            return;
        }

        const token = ++loadTokenRef.current;
        abortControllerRef.current?.abort();

        updateStatus("loading");
        setProgress(null);

        const { gltfLoader } = getSharedLoaders(renderer);
        const rawOrbit =
            variant === "hero" && dish.heroOrbit ? dish.heroOrbit : dish.viewer.cameraOrbit;
        const maxCircumradius = variant === "hero" ? 0.162 : 0.168;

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

                // Cleanly remove & dispose outgoing model and cancel any interrupted tweens
                gsap.killTweensOf(camera.position);
                tweeningRef.current = false;
                if (activeDisplayRootRef.current) {
                    const outgoing = activeDisplayRootRef.current;
                    gsap.killTweensOf(outgoing.rotation);
                    sceneRef.current.remove(outgoing);
                    disposeObject3D(outgoing, envRTTextureRef.current);
                    activeDisplayRootRef.current = null;
                }

                const prepared = prepareDishGroups(gltf.scene, maxCircumradius);
                activeOrbitMetaRef.current = { radius: prepared.boundingRadius };

                prepared.metricRoot.traverse((obj) => {
                    const mesh = obj as THREE.Mesh;
                    if (!mesh.isMesh) return;
                    mesh.castShadow = false;
                    mesh.receiveShadow = false;
                    const mats = Array.isArray(mesh.material)
                        ? mesh.material
                        : mesh.material
                          ? [mesh.material]
                          : [];
                    for (const mat of mats) {
                        mat.side = THREE.DoubleSide;
                        if ("envMapIntensity" in mat) {
                            (mat as THREE.MeshStandardMaterial).envMapIntensity =
                                tierRef.current.envMapIntensity;
                        }
                    }
                });

                sceneRef.current.add(prepared.displayRoot);
                activeDisplayRootRef.current = prepared.displayRoot;

                const aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
                const goal = parseCameraGoal(rawOrbit, prepared.boundingRadius, aspect, STAGE_FOV_DEG);
                camera.aspect = aspect;
                camera.clearViewOffset();
                camera.updateProjectionMatrix();
                camera.position.copy(goal.position);

                controls.target.set(0, 0, 0);
                controls.minDistance = Math.max(prepared.boundingRadius * 1.35, 0.24);
                controls.maxDistance = Math.max(goal.fitDistance * 1.85, 1.35);
                controls.update();

                if (!reducedMotionRef.current) {
                    prepared.displayRoot.rotation.y = -0.18;
                    tweeningRef.current = true;
                    gsap.to(prepared.displayRoot.rotation, {
                        y: 0,
                        duration: 0.45,
                        ease: "power3.out",
                        onUpdate: () => scheduleRenderRef.current(),
                        onComplete: () => {
                            tweeningRef.current = false;
                            scheduleRenderRef.current();
                        },
                    });
                }

                if (rendererRef.current) {
                    rendererRef.current.toneMappingExposure = dish.viewer.exposure;
                    rendererRef.current.render(sceneRef.current, camera);
                    mark3DInitSuccess();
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
                if (activeDisplayRootRef.current && sceneRef.current) {
                    const outgoing = activeDisplayRootRef.current;
                    gsap.killTweensOf(outgoing.rotation);
                    sceneRef.current.remove(outgoing);
                    disposeObject3D(outgoing, envRTTextureRef.current);
                    activeDisplayRootRef.current = null;
                }
                tweeningRef.current = false;
                clear3DInitSentinel();
                updateStatus("error");
            }
        };

        void runLoad(dish.modelUrl, true);

        return () => {
            abortControllerRef.current?.abort();
            gsap.killTweensOf(camera.position);
            tweeningRef.current = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dish.id, dish.modelUrl, retryNonce, webglOk, contextLost, variant]);

    const handleResetView = () => {
        const camera = cameraRef.current;
        const controls = controlsRef.current;
        const container = containerRef.current;
        if (!camera || !controls || !container) return;

        const { radius } = activeOrbitMetaRef.current;
        const rawOrbit =
            variant === "hero" && dish.heroOrbit ? dish.heroOrbit : dish.viewer.cameraOrbit;
        const aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
        const goal = parseCameraGoal(rawOrbit, radius, aspect, STAGE_FOV_DEG);

        if (prefersReducedMotion) {
            camera.position.copy(goal.position);
            controls.target.set(0, 0, 0);
            controls.update();
            scheduleRenderRef.current();
            return;
        }

        gsap.killTweensOf(camera.position);
        tweeningRef.current = true;
        gsap.to(camera.position, {
            x: goal.position.x,
            y: goal.position.y,
            z: goal.position.z,
            duration: 0.5,
            ease: "power2.out",
            onUpdate: () => {
                controls.target.set(0, 0, 0);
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
        <div data-tier={tierConfig.tier} className="relative w-full h-full select-none">
            {/* Transparent WebGL Canvas */}
            <div
                ref={containerRef}
                className={cn(
                    "relative z-10 w-full h-full transition-opacity duration-300",
                    status === "ready" && !contextLost && webglOk ? "opacity-100" : "opacity-0"
                )}
            />

            {/* Branded PlateSight Loading Glass Card */}
            {status === "loading" && webglOk && !contextLost && (
                <div
                    role="progressbar"
                    aria-label={`Preparing 3D view for ${dish.name}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress !== null ? progress : undefined}
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-4"
                >
                    <div className="w-full max-w-[272px] rounded-2xl bg-[#F6F2EB]/90 backdrop-blur-md border border-[#1C241E]/15 px-5 py-4 shadow-[0_22px_50px_-14px_rgba(24,32,27,0.22)] flex flex-col items-center text-center gap-2.5">
                        <div className="inline-flex items-center gap-2">
                            <BrandMark tone="dark" className="h-6 w-[32px] shrink-0" />
                            <span className="text-[11px] font-medium text-[#8A612B]">
                                {dish.shortName}
                            </span>
                        </div>

                        <div className="space-y-0.5">
                            <p className="font-serif text-base font-medium text-[#1C241E] leading-tight">
                                Preparing your dish...
                            </p>
                            <p className="text-xs text-[#4E564E]">
                                Getting the 3D experience ready.
                            </p>
                        </div>

                        <div className="w-full h-1.5 rounded-full bg-[#1C241E]/10 overflow-hidden">
                            {progress !== null && progress > 0 && progress < 100 ? (
                                <div
                                    className="h-full rounded-full bg-[#1F3026] transition-[width] duration-150 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            ) : (
                                <div className="h-full w-1/2 rounded-full bg-[#1F3026] ps-indeterminate-bar" />
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Friendly Error State + Retry */}
            {(status === "error" || !webglOk || contextLost) && (
                <div role="alert" className="absolute inset-0 z-20 flex items-center justify-center p-4">
                    <div className="w-full max-w-[292px] rounded-2xl bg-[#F6F2EB]/95 backdrop-blur-md border border-[#1C241E]/15 px-5 py-4 shadow-[0_22px_50px_-14px_rgba(24,32,27,0.25)] flex flex-col items-center text-center gap-3">
                        <div className="flex items-center gap-2 text-[#8A612B]">
                            <BrandMark tone="dark" className="h-5 w-[26px] shrink-0" />
                            <AlertCircle className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                            <p className="font-serif text-base font-medium text-[#1C241E]">
                                {!webglOk || contextLost
                                    ? "3D preview unavailable"
                                    : "Could not load 3D dish"}
                            </p>
                            <p className="text-xs text-[#4E564E]">
                                {!webglOk || contextLost
                                    ? "This device or browser could not start WebGL."
                                    : `Connection interrupted while preparing ${dish.shortName}.`}
                            </p>
                        </div>
                        {webglOk && (
                            <button
                                type="button"
                                onClick={handleRetry}
                                className="min-h-[40px] px-5 rounded-full bg-[#1F3026] text-[#F6F2EB] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#2A3F32] transition-colors"
                            >
                                <RefreshCw className="h-3.5 w-3.5 text-[#DFC295]" aria-hidden="true" />
                                <span>Retry 3D view</span>
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Clean Reset Angle Button Only */}
            {status === "ready" && webglOk && !contextLost && (
                <button
                    type="button"
                    onClick={handleResetView}
                    aria-label="Reset 3D dish angle"
                    title="Reset view"
                    className={cn(
                        "absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 h-10 w-10 rounded-full border flex items-center justify-center transition-colors",
                        hintTone === "light"
                            ? "atelier-crystal-shelf text-[#1C241E] hover:bg-white"
                            : "bg-[#18201B]/80 border-white/15 text-[#F6F2EB] hover:bg-[#1F3026]"
                    )}
                >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
            )}
        </div>
    );
}
