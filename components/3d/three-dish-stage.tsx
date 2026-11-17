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
import {
    computeTableAnchorPx,
    TABLE_SCENES,
    type TableSceneId,
    type TableSceneSpec,
} from "@/lib/table-scenes";
import { BrandMark } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

export type ViewerStatus = "idle" | "loading" | "ready" | "error";

interface ThreeDishStageProps {
    dish: DishSpec;
    inspectMode: boolean;
    prefersReducedMotion: boolean;
    variant?: "hero" | "product";
    tableScene?: TableSceneId;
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

/**
 * Aligns world ground point `(0, 0, 0)` (dish base + tabletop shadow plane) onto
 * the exact pixel coordinates of the placemat center in the active table photograph.
 */
function applyTableAnchorViewOffset(
    camera: THREE.PerspectiveCamera,
    width: number,
    height: number,
    sceneSpec: TableSceneSpec
): void {
    if (width <= 0 || height <= 0) {
        camera.clearViewOffset();
        return;
    }

    const anchor = computeTableAnchorPx(width, height, sceneSpec);

    camera.clearViewOffset();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);

    const groundNdc = new THREE.Vector3(0, 0, 0).project(camera);
    const basePxX = (groundNdc.x * 0.5 + 0.5) * width;
    const basePxY = (-groundNdc.y * 0.5 + 0.5) * height;

    const offsetX = basePxX - anchor.x;
    const offsetY = basePxY - anchor.y;

    camera.setViewOffset(width, height, offsetX, offsetY, width, height);
}

function createTableEnvScene(sceneSpec: TableSceneSpec): THREE.Scene {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x2a231c);

    // Warm hospitality chandelier ceiling bounce
    const ceiling = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshBasicMaterial({ color: sceneSpec.envTopColor, side: THREE.DoubleSide })
    );
    ceiling.position.set(0, 4, 0);
    ceiling.rotation.x = Math.PI / 2;
    envScene.add(ceiling);

    // Tabletop lower bounce matching dark marble or warm wood
    const tableFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshBasicMaterial({ color: sceneSpec.envFloorColor, side: THREE.DoubleSide })
    );
    tableFloor.position.set(0, -2.2, 0);
    tableFloor.rotation.x = -Math.PI / 2;
    envScene.add(tableFloor);

    // Cool exterior daylight fill from background greenery windows
    const gardenWindow = new THREE.Mesh(
        new THREE.PlaneGeometry(6, 5),
        new THREE.MeshBasicMaterial({ color: sceneSpec.envWindowColor, side: THREE.DoubleSide })
    );
    gardenWindow.position.set(-4.2, 1.5, -2.0);
    gardenWindow.lookAt(0, 0, 0);
    envScene.add(gardenWindow);

    // Soft warm dining-room lamp reflection
    const rightFill = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 4),
        new THREE.MeshBasicMaterial({ color: 0xf4d2a4, side: THREE.DoubleSide })
    );
    rightFill.position.set(4.5, 1.2, 1.0);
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

    // Soft tabletop contact AO directly under the vessel rim, feathering smoothly outward
    const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        size * 0.04,
        size / 2,
        size / 2,
        size * 0.48
    );
    grad.addColorStop(0, "rgba(16, 10, 4, 0.88)");
    grad.addColorStop(0.24, "rgba(16, 10, 4, 0.44)");
    grad.addColorStop(0.56, "rgba(16, 10, 4, 0.12)");
    grad.addColorStop(1, "rgba(16, 10, 4, 0)");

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
 * for true-scale iOS USDZ / AR export while wrapping a normalized `displayRoot` flush at y = 0.
 */
function prepareDishGroups(rawScene: THREE.Group, maxCircumradius = 0.145): PreparedDishGroup {
    rawScene.updateMatrixWorld(true);
    const rawBox = new THREE.Box3().setFromObject(rawScene);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);

    // Center X/Z at 0 and ground bottom rim cleanly to y = 0
    rawScene.position.x -= rawCenter.x;
    rawScene.position.z -= rawCenter.z;
    rawScene.position.y -= rawBox.min.y;

    const halfDiagHorizontal = Math.hypot(rawSize.x, rawSize.z) * 0.5;
    const effectiveRadius = Math.max(halfDiagHorizontal, rawSize.y * 0.62, 0.001);
    const displayScale = maxCircumradius / effectiveRadius;

    const displayRoot = new THREE.Group();
    displayRoot.name = "PlateSightDisplayRoot";
    displayRoot.scale.setScalar(displayScale);
    displayRoot.position.y = 0;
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
        boundingRadius: Math.max(sphere.radius, 0.14),
        targetY: Math.max(0.025, scaledCenter.y * 0.68),
        footprintX: Math.min(0.42, Math.max(0.18, scaledSize.x * 1.24)),
        footprintZ: Math.min(0.42, Math.max(0.18, scaledSize.z * 1.24)),
    };
}

function parseCameraGoal(
    orbit: string,
    boundingRadius: number,
    targetY: number,
    fovDeg = STAGE_FOV_DEG
): THREE.Vector3 {
    const parts = orbit.trim().split(/\s+/);
    const thetaDeg = Number.parseFloat(parts[0] || "20") || 20;
    const phiDeg = Number.parseFloat(parts[1] || "67") || 67;
    const distRaw = parts[2] || "130%";
    const scaleBias = distRaw.endsWith("%")
        ? (Number.parseFloat(distRaw) || 130) / 100
        : 1.3;

    const halfFov = THREE.MathUtils.degToRad(fovDeg * 0.5);
    const fitDistance = (boundingRadius / Math.sin(halfFov)) * 1.24 * scaleBias;

    const phi = THREE.MathUtils.degToRad(Math.max(28, Math.min(78, phiDeg)));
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
    tableScene = "walnut",
    hintTone = "light",
    onStatusChange,
    onModelReady,
    onTierChange,
    onInteract,
}: ThreeDishStageProps) {
    const sceneSpec = TABLE_SCENES[tableScene];
    const containerRef = useRef<HTMLDivElement>(null);
    const [webglOk, setWebglOk] = useState(true);
    const [contextLost, setContextLost] = useState(false);
    const [status, setStatus] = useState<ViewerStatus>("loading");
    const [progress, setProgress] = useState<number | null>(null);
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
    const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
    const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
    const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
    const shadowCatcherRef = useRef<THREE.Mesh | null>(null);
    const shadowCatcherMatRef = useRef<THREE.ShadowMaterial | null>(null);
    const contactBlobRef = useRef<THREE.Mesh | null>(null);
    const envRTTextureRef = useRef<THREE.Texture | null>(null);
    const envRTRef = useRef<THREE.WebGLRenderTarget | null>(null);
    const activeDisplayRootRef = useRef<THREE.Group | null>(null);
    const activeOrbitMetaRef = useRef<{ radius: number; targetY: number }>({
        radius: 0.18,
        targetY: 0.04,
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
    const sceneSpecRef = useRef(sceneSpec);
    const onStatusChangeRef = useRef(onStatusChange);
    const onModelReadyRef = useRef(onModelReady);
    const onTierChangeRef = useRef(onTierChange);
    const onInteractRef = useRef(onInteract);

    inspectModeRef.current = inspectMode;
    reducedMotionRef.current = prefersReducedMotion;
    tierRef.current = tierConfig;
    dishRef.current = dish;
    sceneSpecRef.current = sceneSpec;
    onStatusChangeRef.current = onStatusChange;
    onModelReadyRef.current = onModelReady;
    onTierChangeRef.current = onTierChange;
    onInteractRef.current = onInteract;

    const updateStatus = useCallback((next: ViewerStatus, activeUrl?: string) => {
        setStatus(next);
        onStatusChangeRef.current?.(next, activeUrl);
    }, []);

    // Mount single persistent WebGLRenderer + calibrated tabletop lighting rig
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
        const currentSpec = sceneSpecRef.current;

        const scene = new THREE.Scene();
        sceneRef.current = scene;

        const activeOrbit =
            variant === "hero" && dishRef.current.heroOrbit
                ? dishRef.current.heroOrbit
                : dishRef.current.viewer.cameraOrbit;
        const camera = new THREE.PerspectiveCamera(STAGE_FOV_DEG, width / height, 0.04, 20);
        camera.position.copy(parseCameraGoal(activeOrbit, 0.18, 0.04, STAGE_FOV_DEG));
        camera.lookAt(0, 0.04, 0);
        applyTableAnchorViewOffset(camera, width, height, currentSpec);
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
        renderer.shadowMap.enabled = initialTier.shadows;
        renderer.shadowMap.autoUpdate = false;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.setPixelRatio(initialTier.maxPixelRatio);
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.willChange = "transform";
        renderer.domElement.setAttribute("aria-hidden", "true");

        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Hospitality PMREM reflection map (skipped cleanly on low tier)
        if (initialTier.pmrem) {
            const pmrem = new THREE.PMREMGenerator(renderer);
            const envScene = createTableEnvScene(currentSpec);
            const pmremRT = pmrem.fromScene(envScene, 0.04);
            scene.environment = pmremRT.texture;
            envRTTextureRef.current = pmremRT.texture;
            envRTRef.current = pmremRT;
            disposeObject3D(envScene);
            pmrem.dispose();
        }

        const hemiLight = new THREE.HemisphereLight(
            currentSpec.hemiSkyColor,
            currentSpec.hemiGroundColor,
            0.56
        );
        scene.add(hemiLight);
        hemiLightRef.current = hemiLight;

        // Warm dining pendant/candle key light from upper-left matching both photographs
        const keyLight = new THREE.DirectionalLight(currentSpec.keyColor, 1.34);
        keyLight.position.set(-1.15, 2.25, 1.0);
        if (initialTier.shadows) {
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.set(512, 512);
            keyLight.shadow.camera.near = 0.5;
            keyLight.shadow.camera.far = 6;
            keyLight.shadow.camera.left = -0.34;
            keyLight.shadow.camera.right = 0.34;
            keyLight.shadow.camera.top = 0.34;
            keyLight.shadow.camera.bottom = -0.34;
            keyLight.shadow.bias = -0.0005;
        }
        scene.add(keyLight);
        keyLightRef.current = keyLight;

        const gardenFill = new THREE.DirectionalLight(0xd2e4d6, 0.46);
        gardenFill.position.set(-1.6, 1.0, -1.2);
        scene.add(gardenFill);

        const rimLight = new THREE.DirectionalLight(currentSpec.rimColor, 0.46);
        rimLight.position.set(1.3, 1.1, -1.4);
        scene.add(rimLight);
        rimLightRef.current = rimLight;

        // Soft warm contact AO directly beneath the vessel rim
        const shadowTex = createContactShadowTexture();
        const blobGeo = new THREE.PlaneGeometry(0.42, 0.42);
        const blobMat = new THREE.MeshBasicMaterial({
            map: shadowTex ?? undefined,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            opacity: shadowTex ? 0.84 : 0,
        });
        const contactBlob = new THREE.Mesh(blobGeo, blobMat);
        contactBlob.rotation.x = -Math.PI / 2;
        contactBlob.position.y = 0.0001;
        contactBlob.renderOrder = 1;
        scene.add(contactBlob);
        contactBlobRef.current = contactBlob;

        // Transparent shadow receiver for directional cast shadow onto the tabletop
        const shadowCatcherGeo = new THREE.PlaneGeometry(0.76, 0.76);
        const shadowCatcherMat = new THREE.ShadowMaterial({
            color: currentSpec.shadowColor,
            opacity: 0.22,
        });
        shadowCatcherMatRef.current = shadowCatcherMat;
        const shadowCatcher = new THREE.Mesh(shadowCatcherGeo, shadowCatcherMat);
        shadowCatcher.rotation.x = -Math.PI / 2;
        shadowCatcher.position.y = 0.0002;
        shadowCatcher.renderOrder = 2;
        shadowCatcher.receiveShadow = initialTier.shadows;
        shadowCatcher.visible = initialTier.shadows;
        scene.add(shadowCatcher);
        shadowCatcherRef.current = shadowCatcher;

        // OrbitControls anchored cleanly onto the dish with vertical scroll preserved
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(0, 0.04, 0);
        controls.enableDamping = true;
        controls.dampingFactor = 0.16;
        controls.rotateSpeed = 0.92;
        controls.enablePan = false;
        controls.enableZoom = inspectModeRef.current;
        controls.minPolarAngle = Math.PI * 0.16;
        controls.maxPolarAngle = Math.PI * 0.44;
        controls.minDistance = 0.30;
        controls.maxDistance = 1.25;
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

            applyTableAnchorViewOffset(cameraRef.current, w, h, sceneSpecRef.current);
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
            envRTRef.current?.dispose();
            envRTRef.current = null;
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
            hemiLightRef.current = null;
            keyLightRef.current = null;
            rimLightRef.current = null;
            shadowCatcherMatRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Re-align camera viewOffset & table lighting when tableScene changes (e.g. Walnut vs Garden on /product)
    useEffect(() => {
        const container = containerRef.current;
        const camera = cameraRef.current;
        const controls = controlsRef.current;
        const renderer = rendererRef.current;
        const scene = sceneRef.current;
        if (!container || !camera || !controls || !renderer || !scene) return;

        const width = container.clientWidth;
        const height = container.clientHeight;
        if (width <= 0 || height <= 0) return;

        if (hemiLightRef.current) {
            hemiLightRef.current.color.setHex(sceneSpec.hemiSkyColor);
            hemiLightRef.current.groundColor.setHex(sceneSpec.hemiGroundColor);
        }
        if (keyLightRef.current) {
            keyLightRef.current.color.setHex(sceneSpec.keyColor);
        }
        if (rimLightRef.current) {
            rimLightRef.current.color.setHex(sceneSpec.rimColor);
        }
        if (shadowCatcherMatRef.current) {
            shadowCatcherMatRef.current.color.setHex(sceneSpec.shadowColor);
        }

        if (tierRef.current.pmrem) {
            const pmrem = new THREE.PMREMGenerator(renderer);
            const envScene = createTableEnvScene(sceneSpec);
            const nextRT = pmrem.fromScene(envScene, 0.04);
            scene.environment = nextRT.texture;
            envRTTextureRef.current = nextRT.texture;
            envRTRef.current?.dispose();
            envRTRef.current = nextRT;
            disposeObject3D(envScene);
            pmrem.dispose();
        }

        const { radius, targetY } = activeOrbitMetaRef.current;
        const activeOrbit =
            variant === "hero" && dishRef.current.heroOrbit
                ? dishRef.current.heroOrbit
                : dishRef.current.viewer.cameraOrbit;
        const parts = activeOrbit.trim().split(/\s+/);
        const tunedOrbit = `${parts[0] || "20deg"} ${sceneSpec.polarDeg}deg ${parts[2] || "130%"}`;
        const goalPos = parseCameraGoal(tunedOrbit, radius, targetY, STAGE_FOV_DEG);
        camera.position.copy(goalPos);
        controls.target.set(0, targetY, 0);
        controls.update();
        applyTableAnchorViewOffset(camera, width, height, sceneSpec);
        renderer.shadowMap.needsUpdate = true;
        scheduleRenderRef.current();
    }, [sceneSpec, variant]);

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
        const maxCircumradius =
            variant === "hero" ? dish.heroRadius ?? 0.145 : Math.min(dish.heroRadius ?? 0.155, 0.168);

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

                prepared.metricRoot.traverse((obj) => {
                    const mesh = obj as THREE.Mesh;
                    if (!mesh.isMesh) return;
                    mesh.castShadow = tierRef.current.shadows;
                    mesh.receiveShadow = false;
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

                // Size contact shadow footprint to match dish vessel base cleanly
                if (contactBlobRef.current) {
                    contactBlobRef.current.scale.set(
                        prepared.footprintX / 0.42,
                        prepared.footprintZ / 0.42,
                        1
                    );
                }

                sceneRef.current.add(prepared.displayRoot);
                activeDisplayRootRef.current = prepared.displayRoot;

                const parts = rawOrbit.trim().split(/\s+/);
                const tunedOrbit = `${parts[0] || "20deg"} ${sceneSpecRef.current.polarDeg}deg ${parts[2] || "130%"}`;
                const goalPos = parseCameraGoal(
                    tunedOrbit,
                    prepared.boundingRadius,
                    prepared.targetY,
                    STAGE_FOV_DEG
                );

                // Seat camera and ground projection onto the placemat immediately (never sink/float)
                camera.position.copy(goalPos);
                controls.target.set(0, prepared.targetY, 0);
                controls.update();
                applyTableAnchorViewOffset(
                    camera,
                    container.clientWidth,
                    container.clientHeight,
                    sceneSpecRef.current
                );

                if (!reducedMotionRef.current) {
                    prepared.displayRoot.rotation.y = -0.18;
                    tweeningRef.current = true;
                    gsap.to(prepared.displayRoot.rotation, {
                        y: 0,
                        duration: 0.48,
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
                    rendererRef.current.shadowMap.needsUpdate = true;
                    // Paint ready WebGL frame synchronously before fading out loading overlay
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
                    gsap.killTweensOf(outgoing.scale);
                    gsap.killTweensOf(outgoing.rotation);
                    sceneRef.current.remove(outgoing);
                    disposeObject3D(outgoing, envRTTextureRef.current);
                    activeDisplayRootRef.current = null;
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
        const container = containerRef.current;
        if (!camera || !controls || !container) return;

        const { radius, targetY } = activeOrbitMetaRef.current;
        const rawOrbit =
            variant === "hero" && dish.heroOrbit ? dish.heroOrbit : dish.viewer.cameraOrbit;
        const parts = rawOrbit.trim().split(/\s+/);
        const tunedOrbit = `${parts[0] || "20deg"} ${sceneSpec.polarDeg}deg ${parts[2] || "130%"}`;
        const goalPos = parseCameraGoal(tunedOrbit, radius, targetY, STAGE_FOV_DEG);

        if (prefersReducedMotion) {
            camera.position.copy(goalPos);
            controls.target.set(0, targetY, 0);
            controls.update();
            applyTableAnchorViewOffset(camera, container.clientWidth, container.clientHeight, sceneSpec);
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
                applyTableAnchorViewOffset(camera, container.clientWidth, container.clientHeight, sceneSpec);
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
            data-scene={tableScene}
            className="relative w-full h-full select-none"
        >
            {/* Persistent Transparent WebGL Canvas */}
            <div
                ref={containerRef}
                className={cn(
                    "relative z-10 w-full h-full transition-opacity duration-300",
                    status === "ready" && !contextLost && webglOk
                        ? "opacity-100"
                        : "opacity-0"
                )}
            />

            {/* Branded PlateSight Loading Glass Card over the visible restaurant table */}
            {status === "loading" && webglOk && !contextLost && (
                <div
                    role="progressbar"
                    aria-label={`Preparing 3D view for ${dish.name}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress !== null ? progress : undefined}
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-4"
                >
                    <div className="w-full max-w-[272px] rounded-2xl bg-[#F6F2EB]/90 backdrop-blur-md border border-[#1C241E]/15 px-5 py-4 shadow-[0_22px_50px_-14px_rgba(24,32,27,0.34)] flex flex-col items-center text-center gap-2.5">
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

            {/* Friendly Error State keeping background visible + Retry */}
            {(status === "error" || !webglOk || contextLost) && (
                <div
                    role="alert"
                    className="absolute inset-0 z-20 flex items-center justify-center p-4"
                >
                    <div className="w-full max-w-[292px] rounded-2xl bg-[#F6F2EB]/95 backdrop-blur-md border border-[#1C241E]/15 px-5 py-4 shadow-[0_22px_50px_-14px_rgba(24,32,27,0.34)] flex flex-col items-center text-center gap-3">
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

            {/* Subtle Orbit Cue & Reset Button (top-right in hero, bottom-right in product so carousel controls stay clear) */}
            <div
                className={cn(
                    "absolute z-20 flex items-center gap-2 whitespace-nowrap",
                    variant === "hero"
                        ? "top-3.5 right-3.5 sm:top-4 sm:right-4"
                        : "bottom-3.5 right-3.5 sm:bottom-4 sm:right-4"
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
