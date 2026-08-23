"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface PlainThreeViewerProps {
    modelUrl: string;
    alt?: string;
    autoRotate?: boolean;
    autoRotateSpeed?: number;
    className?: string;
    cameraPosition?: [number, number, number];
    fov?: number;
    enableZoom?: boolean;
    enablePan?: boolean;
    onLoaded?: () => void;
}

// Shared loader instances for performance
let sharedDracoLoader: DRACOLoader | null = null;
function getDracoLoader(): DRACOLoader {
    if (!sharedDracoLoader) {
        sharedDracoLoader = new DRACOLoader();
        sharedDracoLoader.setDecoderPath("/draco/");
    }
    return sharedDracoLoader;
}

let sharedKtx2Loader: KTX2Loader | null = null;
function getKtx2Loader(renderer: THREE.WebGLRenderer): KTX2Loader {
    if (!sharedKtx2Loader) {
        sharedKtx2Loader = new KTX2Loader();
        sharedKtx2Loader.setTranscoderPath("/");
    }
    sharedKtx2Loader.detectSupport(renderer);
    return sharedKtx2Loader;
}

// Easing helpers
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

export function PlainThreeViewer({
    modelUrl,
    alt = "3D Dish Model",
    autoRotate = true,
    autoRotateSpeed = 1.8,
    className = "w-full h-full",
    cameraPosition = [0, 1.2, 3.2],
    fov = 40,
    enableZoom = true,
    enablePan = false,
    onLoaded,
}: PlainThreeViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hasError, setHasError] = useState(false);
    // Use a ref for the label text so the render loop never causes React re-renders
    const labelRef = useRef<HTMLSpanElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);

    // Imperatively update the label — no setState in the render loop
    const setLabel = (text: string | null) => {
        if (!badgeRef.current) return;
        if (text === null) {
            badgeRef.current.style.opacity = "0";
        } else {
            badgeRef.current.style.opacity = "1";
            if (labelRef.current) labelRef.current.textContent = text;
        }
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Show initial label
        setLabel("STREAMING GEOMETRY");

        let animationFrameId: number;
        let isDisposed = false;

        // 1. Scene setup
        const scene = new THREE.Scene();

        // 2. Camera
        const width = container.clientWidth || 300;
        const height = container.clientHeight || 300;
        const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 100);
        camera.position.set(...cameraPosition);

        // 3. Renderer
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;

        const canvas = renderer.domElement;
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        canvas.style.outline = "none";
        canvas.setAttribute("aria-label", alt);
        container.innerHTML = "";
        container.appendChild(canvas);

        // 4. OrbitControls
        const controls = new OrbitControls(camera, canvas);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.autoRotate = autoRotate;
        controls.autoRotateSpeed = autoRotateSpeed;
        controls.enableZoom = enableZoom;
        controls.enablePan = enablePan;
        controls.minDistance = 1.2;
        controls.maxDistance = 6.0;
        controls.maxPolarAngle = Math.PI / 2 + 0.08;
        controls.minPolarAngle = Math.PI / 6;
        controls.target.set(0, 0, 0);

        // 5. Studio Lighting
        scene.add(new THREE.AmbientLight(0xffffff, 0.85));

        const keyLight = new THREE.DirectionalLight(0xfffaed, 2.2);
        keyLight.position.set(3.5, 5.0, 4.0);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.bias = -0.0001;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xe8f2ff, 1.1);
        fillLight.position.set(-3.5, 3.0, -2.5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xffeedd, 1.0);
        rimLight.position.set(0, 4.5, -3.5);
        scene.add(rimLight);

        scene.add(new THREE.HemisphereLight(0xffeedd, 0x1a1d24, 0.6));

        // Soft radial ground shadow
        const shadowCanvas = document.createElement("canvas");
        shadowCanvas.width = 128;
        shadowCanvas.height = 128;
        const ctx2d = shadowCanvas.getContext("2d");
        if (ctx2d) {
            const g = ctx2d.createRadialGradient(64, 64, 0, 64, 64, 64);
            g.addColorStop(0, "rgba(0,0,0,0.7)");
            g.addColorStop(0.5, "rgba(0,0,0,0.3)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx2d.fillStyle = g;
            ctx2d.fillRect(0, 0, 128, 128);
        }
        const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
        const shadowGeo = new THREE.PlaneGeometry(2.4, 2.4);
        const shadowMat = new THREE.MeshBasicMaterial({
            map: shadowTexture,
            transparent: true,
            opacity: 0.75,
            depthWrite: false,
        });
        const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        shadowMesh.rotation.x = -Math.PI / 2;
        shadowMesh.position.y = -0.65;
        scene.add(shadowMesh);

        // ─────────────────────────────────────────────────────────────────────────────
        // 6. Ambient Particle Field (pre-load only — simple orbit cloud)
        // ─────────────────────────────────────────────────────────────────────────────
        const AMBIENT_COUNT = 280;
        const ambientGeo = new THREE.BufferGeometry();
        const ambientPos = new Float32Array(AMBIENT_COUNT * 3);
        for (let i = 0; i < AMBIENT_COUNT; i++) {
            const r = 0.5 + Math.random() * 0.8;
            const theta = Math.random() * Math.PI * 2;
            ambientPos[i * 3] = Math.cos(theta) * r;
            ambientPos[i * 3 + 1] = (Math.random() - 0.5) * 0.9;
            ambientPos[i * 3 + 2] = Math.sin(theta) * r;
        }
        ambientGeo.setAttribute("position", new THREE.BufferAttribute(ambientPos, 3));
        const ambientMat = new THREE.PointsMaterial({
            size: 0.018,
            color: 0xe5c158,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });
        const ambientPoints = new THREE.Points(ambientGeo, ambientMat);
        scene.add(ambientPoints);

        // ─────────────────────────────────────────────────────────────────────────────
        // 7. Reconstruction State (all mutable, never causes React renders)
        // ─────────────────────────────────────────────────────────────────────────────
        let reconPoints: THREE.Points | null = null;
        let reconWireframe: THREE.Group | null = null;
        let scanRingMesh: THREE.Mesh | null = null;
        let currentModel: THREE.Group | null = null;

        let animStartTime: number | null = null;
        let modelMinY = -0.5;
        let modelMaxY = 0.5;
        let isReconstructing = false;

        let targetMeshPositions: Float32Array | null = null;
        let startCloudPositions: Float32Array | null = null;
        let pointCloudGeometry: THREE.BufferGeometry | null = null;

        // Scan uniform — single shared object, updated in-place each frame
        const uScanY = { value: 9999.0 }; // starts ABOVE everything → model fully clipped
        const uScanActive = { value: 1.0 };
        const uScanBandWidth = { value: 0.04 };
        const uScanColor = { value: new THREE.Color(0xf5d77f) };

        // Track which phases have been labelled (avoids thrashing)
        let currentLabelPhase = 0;

        // ─────────────────────────────────────────────────────────────────────────────
        // 8. GLTF Load
        // ─────────────────────────────────────────────────────────────────────────────
        const loader = new GLTFLoader();
        loader.setDRACOLoader(getDracoLoader());
        loader.setKTX2Loader(getKtx2Loader(renderer));

        loader.load(
            modelUrl,
            (gltf) => {
                if (isDisposed) return;

                const model = gltf.scene;
                currentModel = model;

                // Normalize
                const box = new THREE.Box3().setFromObject(model);
                const size = box.getSize(new THREE.Vector3());
                const center = box.getCenter(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                const targetScale = 2.0 / (maxDim || 1);

                model.scale.setScalar(targetScale);
                model.position.set(
                    -center.x * targetScale,
                    -center.y * targetScale,
                    -center.z * targetScale
                );

                model.updateMatrixWorld(true);
                const worldBox = new THREE.Box3().setFromObject(model);
                modelMinY = worldBox.min.y;
                modelMaxY = worldBox.max.y;

                shadowMesh.position.y = modelMinY - 0.02;

                // ── Inject scan shader into each material BEFORE adding to scene ──
                // uScanY starts at 9999 → everything above 9999 is clipped → nothing shows
                // As scan moves down from modelMaxY to modelMinY, the REVEALED portion grows
                // Wait — we want to REVEAL from bottom to top.
                // Logic: discard if worldPos.y > uScanY (scan sweeps downward from top)
                // Actually we want to sweep upward for a "printing" feel: discard if y > currentScanY
                // Start currentScanY = modelMinY - 0.1 → nothing shows; sweep to modelMaxY → everything shows.
                // So initial uScanY.value should be modelMinY - 0.1 (well below model).
                uScanY.value = modelMinY - 0.15;

                model.traverse((child) => {
                    if (!(child as THREE.Mesh).isMesh) return;
                    const mesh = child as THREE.Mesh;
                    mesh.castShadow = true;
                    mesh.receiveShadow = true;

                    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                    mats.forEach((m) => {
                        const mat = m as THREE.MeshStandardMaterial;
                        if (mat.map) mat.map.colorSpace = THREE.SRGBColorSpace;
                        if (mat.emissiveMap) mat.emissiveMap.colorSpace = THREE.SRGBColorSpace;

                        mat.onBeforeCompile = (shader) => {
                            shader.uniforms.uScanY = uScanY;
                            shader.uniforms.uScanActive = uScanActive;
                            shader.uniforms.uScanBandWidth = uScanBandWidth;
                            shader.uniforms.uScanColor = uScanColor;

                            shader.vertexShader = `
                                varying vec3 vWorldPos;
                                ${shader.vertexShader}
                            `.replace(
                                `#include <worldpos_vertex>`,
                                `#include <worldpos_vertex>
                                vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
                            );

                            shader.fragmentShader = `
                                uniform float uScanY;
                                uniform float uScanActive;
                                uniform float uScanBandWidth;
                                uniform vec3 uScanColor;
                                varying vec3 vWorldPos;
                                ${shader.fragmentShader}
                            `.replace(
                                `#include <dithering_fragment>`,
                                `#include <dithering_fragment>
                                if (uScanActive > 0.5) {
                                    // Discard everything above the current scan line
                                    if (vWorldPos.y > uScanY) {
                                        discard;
                                    }
                                    // Leading edge glow
                                    float d = uScanY - vWorldPos.y;
                                    if (d < uScanBandWidth) {
                                        float edge = 1.0 - (d / uScanBandWidth);
                                        gl_FragColor.rgb += uScanColor * (edge * edge * 2.2);
                                    }
                                }`
                            );
                        };
                        mat.needsUpdate = true;
                    });
                });

                // Add model to scene AFTER shader setup
                scene.add(model);

                // ── Extract Geometry Points for Convergence Cloud ──
                const extracted: THREE.Vector3[] = [];
                const MAX_SAMPLES = 1400;

                model.traverse((child) => {
                    if (!(child as THREE.Mesh).isMesh) return;
                    const mesh = child as THREE.Mesh;
                    const pos = mesh.geometry?.attributes?.position;
                    if (!pos) return;
                    const step = Math.max(1, Math.floor(pos.count / (MAX_SAMPLES / 3)));
                    for (let i = 0; i < pos.count; i += step) {
                        const v = new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
                        extracted.push(v);
                    }
                });

                const N = extracted.length;
                targetMeshPositions = new Float32Array(N * 3);
                startCloudPositions = new Float32Array(N * 3);
                const live = new Float32Array(N * 3);

                for (let i = 0; i < N; i++) {
                    const v = extracted[i];
                    targetMeshPositions[i * 3] = v.x;
                    targetMeshPositions[i * 3 + 1] = v.y;
                    targetMeshPositions[i * 3 + 2] = v.z;

                    const angle = Math.random() * Math.PI * 2;
                    const r = 0.5 + Math.random() * 0.9;
                    startCloudPositions[i * 3] = Math.cos(angle) * r;
                    startCloudPositions[i * 3 + 1] = v.y + (Math.random() - 0.5) * 0.7;
                    startCloudPositions[i * 3 + 2] = Math.sin(angle) * r;

                    live[i * 3] = startCloudPositions[i * 3];
                    live[i * 3 + 1] = startCloudPositions[i * 3 + 1];
                    live[i * 3 + 2] = startCloudPositions[i * 3 + 2];
                }

                pointCloudGeometry = new THREE.BufferGeometry();
                pointCloudGeometry.setAttribute("position", new THREE.BufferAttribute(live, 3));

                reconPoints = new THREE.Points(
                    pointCloudGeometry,
                    new THREE.PointsMaterial({
                        size: 0.02,
                        color: 0xf5d77f,
                        transparent: true,
                        opacity: 0.75,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false,
                    })
                );
                scene.add(reconPoints);

                // ── Wireframe of Actual Dish Geometry ──
                const wireGrp = new THREE.Group();
                wireGrp.position.copy(model.position);
                wireGrp.rotation.copy(model.rotation);
                wireGrp.scale.copy(model.scale);

                model.traverse((child) => {
                    if (!(child as THREE.Mesh).isMesh) return;
                    const mesh = child as THREE.Mesh;
                    const wGeo = mesh.geometry.clone();
                    const wMat = new THREE.MeshBasicMaterial({
                        wireframe: true,
                        color: 0xe5c158,
                        transparent: true,
                        opacity: 0.0,
                        depthWrite: false,
                    });
                    const wMesh = new THREE.Mesh(wGeo, wMat);
                    wMesh.position.copy(mesh.position);
                    wMesh.rotation.copy(mesh.rotation);
                    wMesh.scale.copy(mesh.scale);
                    wireGrp.add(wMesh);
                });
                reconWireframe = wireGrp;
                scene.add(reconWireframe);

                // ── Scan Ring ──
                const ringRadius = maxDim * targetScale * 0.6;
                const ringGeo = new THREE.RingGeometry(ringRadius * 0.92, ringRadius, 48);
                const ringMat = new THREE.MeshBasicMaterial({
                    color: 0xf5d77f,
                    transparent: true,
                    opacity: 0.0,
                    side: THREE.DoubleSide,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                });
                scanRingMesh = new THREE.Mesh(ringGeo, ringMat);
                scanRingMesh.rotation.x = Math.PI / 2;
                scanRingMesh.position.y = modelMinY;
                scene.add(scanRingMesh);

                // Dismiss ambient cloud
                scene.remove(ambientPoints);

                // Kick off timed sequence
                currentLabelPhase = 0;
                animStartTime = performance.now();
                isReconstructing = true;
                setLabel("RECONSTRUCTING GEOMETRY");
            },
            undefined,
            (error) => {
                if (!isDisposed) {
                    console.error("GLTF Load Error:", error);
                    setHasError(true);
                }
            }
        );

        // ─────────────────────────────────────────────────────────────────────────────
        // 9. Render & Animation Loop — NO React state updates inside here
        // ─────────────────────────────────────────────────────────────────────────────
        const animate = () => {
            if (isDisposed) return;
            animationFrameId = requestAnimationFrame(animate);

            // Rotate ambient cloud while model loads
            if (scene.children.includes(ambientPoints)) {
                ambientPoints.rotation.y += 0.007;
            }

            if (animStartTime !== null && isReconstructing) {
                const t = (performance.now() - animStartTime) / 1000;

                // ── Phase 1: Particle convergence 0s → 0.5s ──
                {
                    const p = Math.min(1.0, t / 0.5);
                    const e = easeOutCubic(p);
                    if (pointCloudGeometry && startCloudPositions && targetMeshPositions) {
                        const attr = pointCloudGeometry.attributes.position as THREE.BufferAttribute;
                        const arr = attr.array as Float32Array;
                        for (let i = 0; i < arr.length; i++) {
                            arr[i] = startCloudPositions[i] + (targetMeshPositions[i] - startCloudPositions[i]) * e;
                        }
                        attr.needsUpdate = true;
                    }
                }

                // ── Phase 2: Wireframe fade-in 0.3s → 0.7s ──
                {
                    const p = Math.max(0, Math.min(1.0, (t - 0.3) / 0.4));
                    const targetOpacity = p * 0.42;
                    if (reconWireframe) {
                        reconWireframe.traverse((c) => {
                            if ((c as THREE.Mesh).isMesh) {
                                ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = targetOpacity;
                            }
                        });
                    }
                    // Update label once at phase boundary
                    if (p > 0 && currentLabelPhase < 1) {
                        currentLabelPhase = 1;
                        setLabel("MESH RECONSTRUCTION");
                    }
                }

                // ── Phase 3: Scan sweep 0.65s → 1.65s ──
                if (t >= 0.65) {
                    const scanDuration = 1.0;
                    const scanP = Math.min(1.0, (t - 0.65) / scanDuration);
                    const easedP = easeInOutSine(scanP);

                    const currentY = modelMinY + (modelMaxY - modelMinY + 0.1) * easedP;
                    uScanY.value = currentY;

                    if (scanRingMesh) {
                        const ringMat = scanRingMesh.material as THREE.MeshBasicMaterial;
                        scanRingMesh.position.y = currentY;
                        // Fade in ring at start, fade out at end
                        const ringOpacity = scanP < 0.05
                            ? scanP / 0.05 * 0.4
                            : scanP > 0.9
                                ? (1.0 - (scanP - 0.9) / 0.1) * 0.4
                                : 0.4;
                        ringMat.opacity = ringOpacity;
                    }

                    // Fade point cloud out during scan
                    if (reconPoints) {
                        (reconPoints.material as THREE.PointsMaterial).opacity = 0.75 * (1.0 - Math.min(1.0, scanP * 1.5));
                    }
                    // Fade wireframe out during scan
                    if (reconWireframe) {
                        const wfO = 0.42 * (1.0 - Math.min(1.0, scanP * 1.2));
                        reconWireframe.traverse((c) => {
                            if ((c as THREE.Mesh).isMesh) {
                                ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = wfO;
                            }
                        });
                    }

                    if (currentLabelPhase < 2) {
                        currentLabelPhase = 2;
                        setLabel("MATERIALIZING SURFACE");
                    }

                    // ── Phase 4: Hand-off ──
                    if (scanP >= 1.0) {
                        isReconstructing = false;
                        uScanActive.value = 0.0;
                        setLabel(null);

                        // Clean up recon meshes
                        if (reconPoints) {
                            scene.remove(reconPoints);
                            pointCloudGeometry?.dispose();
                            (reconPoints.material as THREE.Material).dispose();
                            reconPoints = null;
                        }
                        if (reconWireframe) {
                            scene.remove(reconWireframe);
                            reconWireframe.traverse((c) => {
                                if ((c as THREE.Mesh).isMesh) {
                                    (c as THREE.Mesh).geometry?.dispose();
                                    ((c as THREE.Mesh).material as THREE.Material).dispose();
                                }
                            });
                            reconWireframe = null;
                        }
                        if (scanRingMesh) {
                            scene.remove(scanRingMesh);
                            scanRingMesh.geometry?.dispose();
                            (scanRingMesh.material as THREE.Material).dispose();
                            scanRingMesh = null;
                        }

                        if (onLoaded) onLoaded();
                    }
                }
            }

            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        // 10. Resize
        const resizeObserver = new ResizeObserver((entries) => {
            if (!entries[0] || isDisposed) return;
            const { width: w, height: h } = entries[0].contentRect;
            if (w > 0 && h > 0) {
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                renderer.setSize(w, h);
            }
        });
        resizeObserver.observe(container);

        // 11. Cleanup
        return () => {
            isDisposed = true;
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            controls.dispose();

            scene.remove(ambientPoints);
            ambientGeo.dispose();
            ambientMat.dispose();

            if (reconPoints) {
                scene.remove(reconPoints);
                pointCloudGeometry?.dispose();
                (reconPoints.material as THREE.Material).dispose();
            }
            if (reconWireframe) {
                scene.remove(reconWireframe);
                reconWireframe.traverse((c) => {
                    if ((c as THREE.Mesh).isMesh) {
                        (c as THREE.Mesh).geometry?.dispose();
                        ((c as THREE.Mesh).material as THREE.Material).dispose();
                    }
                });
            }
            if (scanRingMesh) {
                scene.remove(scanRingMesh);
                scanRingMesh.geometry?.dispose();
                (scanRingMesh.material as THREE.Material).dispose();
            }
            if (currentModel) {
                scene.remove(currentModel);
                currentModel.traverse((child) => {
                    if ((child as THREE.Mesh).isMesh) {
                        const mesh = child as THREE.Mesh;
                        mesh.geometry?.dispose();
                        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                        mats.forEach((m) => {
                            const mat = m as THREE.MeshStandardMaterial;
                            mat.map?.dispose();
                            mat.normalMap?.dispose();
                            mat.roughnessMap?.dispose();
                            mat.metalnessMap?.dispose();
                            mat.emissiveMap?.dispose();
                            mat.dispose();
                        });
                    }
                });
            }
            shadowGeo.dispose();
            shadowMat.dispose();
            shadowTexture.dispose();
            renderer.dispose();
            if (container.contains(canvas)) container.removeChild(canvas);
        };
    }, [modelUrl, autoRotate, autoRotateSpeed, fov, enableZoom, enablePan, cameraPosition, alt, onLoaded]);

    if (hasError) {
        return (
            <div className={`flex items-center justify-center bg-[#08090C] text-[#9BA1AE] text-xs font-mono p-4 ${className}`}>
                <span>Model temporarily unavailable</span>
            </div>
        );
    }

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <div
                ref={containerRef}
                className="w-full h-full cursor-grab active:cursor-grabbing"
                style={{ touchAction: "none" }}
            />

            {/* Reconstruction badge — imperatively controlled via refs, never causes React re-render */}
            <div
                ref={badgeRef}
                className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0A0B0E]/85 border border-[#e5c158]/30 backdrop-blur-md pointer-events-none"
                style={{
                    transition: "opacity 0.4s ease",
                    opacity: 1,
                }}
            >
                <div ref={dotRef} className="w-1.5 h-1.5 rounded-full bg-[#e5c158] animate-ping shrink-0" />
                <span
                    ref={labelRef}
                    className="font-mono text-[9px] text-[#e5c158] tracking-widest uppercase font-semibold"
                >
                    STREAMING GEOMETRY
                </span>
            </div>
        </div>
    );
}
