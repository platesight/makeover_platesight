import fs from "node:fs";
import path from "node:path";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import {
    dedup,
    draco,
    normals,
    prune,
    simplify,
    textureCompress,
    weld,
} from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "models");
const BACKUP_DIR = path.join(ROOT, ".tmp-model-backups");

function countStats(doc) {
    let verts = 0;
    let tris = 0;
    for (const mesh of doc.getRoot().listMeshes()) {
        for (const p of mesh.listPrimitives()) {
            const pos = p.getAttribute("POSITION");
            const idx = p.getIndices();
            if (pos) verts += pos.getCount();
            tris += idx ? idx.getCount() / 3 : pos ? pos.getCount() / 3 : 0;
        }
    }
    return { verts, tris: Math.round(tris) };
}

async function main() {
    await MeshoptSimplifier.ready;

    const io = new NodeIO()
        .registerExtensions(ALL_EXTENSIONS)
        .registerDependencies({
            "draco3d.decoder": await draco3d.createDecoderModule(),
            "draco3d.encoder": await draco3d.createEncoderModule(),
        });

    const targets = [
        {
            label: "pasta-hero",
            input: path.join(OUT_DIR, "pasta-hero.glb"),
            output: path.join(OUT_DIR, "pasta-hero.glb"),
            targetTris: 26000,
            maxTex: 1024,
            texFormat: "jpeg",
        },
        {
            label: "sushi-boat",
            input: path.join(OUT_DIR, "sushi_boat_nigiri.glb"),
            output: path.join(OUT_DIR, "sushi_boat_nigiri.glb"),
            targetTris: 26000,
            maxTex: 1024,
            texFormat: "webp",
        },
        {
            label: "pink-berry",
            input: path.join(OUT_DIR, "pinkmonstermodel_opt.glb"),
            output: path.join(OUT_DIR, "pinkmonstermodel_opt.glb"),
            targetTris: 24000,
            maxTex: 1024,
            texFormat: "webp",
        },
        {
            label: "samosa-web",
            input: "https://bucket.demo.platesight.in/samosa.glb",
            output: path.join(OUT_DIR, "samosa-web.glb"),
            targetTris: 26000,
            maxTex: 1024,
            texFormat: "webp",
        },
        {
            label: "coolberg-web",
            input: "https://bucket.demo.platesight.in/Coolburgbeer.glb",
            output: path.join(OUT_DIR, "coolberg-web.glb"),
            targetTris: 24000,
            maxTex: 1024,
            texFormat: "webp",
        },
    ];

    fs.mkdirSync(BACKUP_DIR, { recursive: true });

    for (const item of targets) {
        let rawBytes;
        if (item.input.startsWith("http")) {
            const res = await fetch(item.input);
            if (!res.ok) throw new Error(`Failed fetch ${item.input}: ${res.status}`);
            rawBytes = new Uint8Array(await res.arrayBuffer());
        } else {
            const backupFile = path.join(BACKUP_DIR, path.basename(item.input));
            if (!fs.existsSync(backupFile)) {
                fs.copyFileSync(item.input, backupFile);
            }
            rawBytes = fs.readFileSync(backupFile);
        }

        const doc = await io.readBinary(rawBytes);
        const before = countStats(doc);
        const ratio = Math.min(1, item.targetTris / Math.max(before.tris, 1));

        // 1. Clean vertex duplicates & unused buffers before simplification
        await doc.transform(dedup(), prune());

        if (item.label === "pink-berry") {
            for (const m of doc.getRoot().listMeshes()) {
                for (const p of m.listPrimitives()) {
                    p.setAttribute("NORMAL", null);
                }
            }
        }

        if (ratio < 0.96) {
            await doc.transform(
                weld({ tolerance: 0.0002 }),
                simplify({
                    simplifier: MeshoptSimplifier,
                    ratio,
                    error: item.label === "pink-berry" ? 0.02 : 0.0025,
                    lockBorder: item.label !== "pink-berry",
                }),
                normals({ overwrite: item.label === "pink-berry" })
            );
        }

        // 2. Downscale any oversized raster textures (4096 -> 1024) while leaving KTX2 intact
        const hasRaster = doc
            .getRoot()
            .listTextures()
            .some((t) => {
                const m = t.getMimeType();
                const sz = t.getSize();
                return (
                    (m === "image/jpeg" || m === "image/png" || m === "image/webp") &&
                    sz &&
                    (sz[0] > item.maxTex || sz[1] > item.maxTex)
                );
            });

        if (hasRaster) {
            await doc.transform(
                textureCompress({
                    encoder: sharp,
                    targetFormat: item.texFormat,
                    resize: [item.maxTex, item.maxTex],
                    quality: 78,
                    effort: 5,
                })
            );
        }

        // 3. Re-encode cleanly with Draco EDGEBREAKER for compact web delivery
        await doc.transform(
            prune(),
            dedup(),
            draco({
                method: "edgebreaker",
                encodeSpeed: 5,
                decodeSpeed: 7,
                quantizePosition: 14,
                quantizeNormal: 10,
                quantizeTexcoord: 12,
            })
        );

        await io.write(item.output, doc);
        const outBytes = fs.statSync(item.output).size;
        const afterDoc = await io.read(item.output);
        const after = countStats(afterDoc);
        console.log(
            `${item.label}: ${(rawBytes.byteLength / 1024).toFixed(1)}KB (${before.tris} tris) -> ${(outBytes / 1024).toFixed(1)}KB (${after.tris} tris)`
        );
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
