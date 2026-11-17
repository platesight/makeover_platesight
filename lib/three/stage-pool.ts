import type * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";

let sharedDracoLoader: DRACOLoader | null = null;
let sharedKtx2Loader: KTX2Loader | null = null;
let sharedGltfLoader: GLTFLoader | null = null;
const detectedRenderers = new WeakSet<THREE.WebGLRenderer>();

// Bounded compressed GLB buffer LRU (~4 dishes max) so cycling switcher dishes avoids network re-fetches
const MAX_BUFFER_CACHE = 4;
const bufferCache = new Map<string, ArrayBuffer>();

export function getSharedLoaders(renderer: THREE.WebGLRenderer): {
    dracoLoader: DRACOLoader;
    ktx2Loader: KTX2Loader;
    gltfLoader: GLTFLoader;
} {
    if (!sharedDracoLoader) {
        sharedDracoLoader = new DRACOLoader();
        sharedDracoLoader.setDecoderPath("/draco/");
        const hw = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 2 : 2;
        sharedDracoLoader.setWorkerLimit(Math.min(2, Math.max(1, hw)));
    }

    if (!sharedKtx2Loader) {
        sharedKtx2Loader = new KTX2Loader();
        sharedKtx2Loader.setTranscoderPath("/");
    }

    if (!detectedRenderers.has(renderer)) {
        sharedKtx2Loader.detectSupport(renderer);
        detectedRenderers.add(renderer);
    }

    if (!sharedGltfLoader) {
        sharedGltfLoader = new GLTFLoader();
        sharedGltfLoader.setDRACOLoader(sharedDracoLoader);
        sharedGltfLoader.setKTX2Loader(sharedKtx2Loader);
        sharedGltfLoader.setCrossOrigin("anonymous");
    }

    return {
        dracoLoader: sharedDracoLoader,
        ktx2Loader: sharedKtx2Loader,
        gltfLoader: sharedGltfLoader,
    };
}

export async function loadGlbCached(
    url: string,
    gltfLoader: GLTFLoader,
    signal?: AbortSignal,
    onProgress?: (pct: number | null) => void
): Promise<GLTF> {
    const cached = bufferCache.get(url);
    if (cached) {
        bufferCache.delete(url);
        bufferCache.set(url, cached);
        onProgress?.(100);
        // Copy buffer before parse because GLTFLoader/Draco may detach transferred buffers
        return gltfLoader.parseAsync(cached.slice(0), url);
    }

    const response = await fetch(url, {
        mode: "cors",
        signal,
    });

    if (!response.ok) {
        throw new Error(`Model fetch failed (${response.status})`);
    }

    const contentLength = Number(response.headers.get("content-length") || 0);
    let arrayBuffer: ArrayBuffer;

    if (response.body && contentLength > 0 && onProgress) {
        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];
        let received = 0;

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
                chunks.push(value);
                received += value.byteLength;
                onProgress(Math.min(95, Math.round((received / contentLength) * 100)));
            }
        }

        const merged = new Uint8Array(received);
        let offset = 0;
        for (const chunk of chunks) {
            merged.set(chunk, offset);
            offset += chunk.byteLength;
        }
        arrayBuffer = merged.buffer;
    } else {
        onProgress?.(null);
        arrayBuffer = await response.arrayBuffer();
        onProgress?.(100);
    }

    if (bufferCache.size >= MAX_BUFFER_CACHE) {
        const oldestKey = bufferCache.keys().next().value;
        if (oldestKey) bufferCache.delete(oldestKey);
    }
    bufferCache.set(url, arrayBuffer);

    return gltfLoader.parseAsync(arrayBuffer.slice(0), url);
}
