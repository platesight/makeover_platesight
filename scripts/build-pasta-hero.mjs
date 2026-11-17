import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { Document, NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { draco, prune, dedup, weld } from "@gltf-transform/functions";
import draco3d from "draco3dgltf";

const BUCKET_SOURCE =
    "C:/Users/TUF GAMING/.gemini/antigravity/brain/7c444c17-7b91-4379-a7a7-7c59cbe29e20/scratch/models_inspect/pasta_bucket.glb";
const FALLBACK_SOURCE = path.resolve("public/models/pasta8k.glb");
const OUTPUT_GLB = path.resolve("public/models/pasta-hero.glb");

// Bowl foot center and cut plane height in pasta_bucket baked Y-up meters (measured cleanly above Y=0.00956..0.01067 tabletop skirt)
const FOOT_CX = 0.011867;
const FOOT_CZ = -0.008134;
const Y_CUT = 0.0113;
const SKIRT_RAD = 0.06;

function lerpV(a, b, t) {
    return a.map((v, i) => v + (b[i] - v) * t);
}

function norm3(v) {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
}

function transformPos(p, qx, s) {
    // qx = 180deg X rotation -> (x, -y, -z) scaled by s
    return [p[0] * s, -p[1] * s, -p[2] * s];
}

function transformNorm(n) {
    return norm3([n[0], -n[1], -n[2]]);
}

async function main() {
    if (!fs.existsSync(BUCKET_SOURCE)) {
        throw new Error(`Missing source bucket GLB at ${BUCKET_SOURCE}`);
    }

    const io = new NodeIO()
        .registerExtensions(ALL_EXTENSIONS)
        .registerDependencies({
            "draco3d.decoder": await draco3d.createDecoderModule(),
            "draco3d.encoder": await draco3d.createEncoderModule(),
        });

    const srcDoc = await io.read(BUCKET_SOURCE);
    const texDoc = await io.read(FALLBACK_SOURCE);

    // Extract clean texture from pasta8k (resize to 1024x1024 JPEG Q85 to match pasta_bucket texel budget with fast WebGL upload)
    const rawTex = texDoc.getRoot().listTextures()[0]?.getImage();
    if (!rawTex) throw new Error("Missing baseColor texture in pasta8k.glb");
    const jpegImage = await sharp(Buffer.from(rawTex))
        .resize(1024, 1024, { fit: "fill" })
        .jpeg({ quality: 85, mozjpeg: true })
        .toBuffer();

    const srcNode = srcDoc.getRoot().listNodes()[0];
    const srcScale = srcNode.getScale()[0];
    const srcMesh = srcNode.getMesh();
    const srcPrim = srcMesh.listPrimitives()[0];

    const posAcc = srcPrim.getAttribute("POSITION");
    const normAcc = srcPrim.getAttribute("NORMAL");
    const uvAcc = srcPrim.getAttribute("TEXCOORD_0");
    const idxAcc = srcPrim.getIndices();

    const triCount = idxAcc.getCount() / 3;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    const tmp = [0, 0, 0];
    const tmpUv = [0, 0];
    const vertsPos = [];
    const vertsNorm = [];
    const vertsUv = [];

    for (let i = 0; i < posAcc.getCount(); i++) {
        posAcc.getElement(i, tmp);
        vertsPos.push(transformPos(tmp, true, srcScale));
        if (normAcc) {
            normAcc.getElement(i, tmp);
            vertsNorm.push(transformNorm(tmp));
        } else {
            vertsNorm.push([0, 1, 0]);
        }
        if (uvAcc) {
            uvAcc.getElement(i, tmpUv);
            vertsUv.push([tmpUv[0], tmpUv[1]]);
        } else {
            vertsUv.push([0, 0]);
        }
    }

    const emitVertex = (p, n, u) => {
        const id = positions.length / 3;
        positions.push(p[0], p[1], p[2]);
        normals.push(n[0], n[1], n[2]);
        uvs.push(u[0], u[1]);
        return id;
    };

    const emitTri = (p0, n0, u0, p1, n1, u1, p2, n2, u2) => {
        const a = emitVertex(p0, n0, u0);
        const b = emitVertex(p1, n1, u1);
        const c = emitVertex(p2, n2, u2);
        indices.push(a, b, c);
    };

    for (let t = 0; t < triCount; t++) {
        const i0 = idxAcc.getScalar(t * 3);
        const i1 = idxAcc.getScalar(t * 3 + 1);
        const i2 = idxAcc.getScalar(t * 3 + 2);

        const uv0 = vertsUv[i0];
        const uv1 = vertsUv[i1];
        const uv2 = vertsUv[i2];

        // Layer A filter: unmapped (0,0) square plinth
        const isZeroUv =
            uv0[0] === 0 && uv0[1] === 0 &&
            uv1[0] === 0 && uv1[1] === 0 &&
            uv2[0] === 0 && uv2[1] === 0;
        if (isZeroUv) continue;

        const p = [vertsPos[i0], vertsPos[i1], vertsPos[i2]];
        const n = [vertsNorm[i0], vertsNorm[i1], vertsNorm[i2]];
        const u = [uv0, uv1, uv2];

        // Layer B filter: tabletop crop skirt extending horizontally beyond bowl foot ring
        const outOfFoot = p.some((pt) => {
            const r = Math.hypot(pt[0] - FOOT_CX, pt[2] - FOOT_CZ);
            return pt[1] < 0.0155 && r > SKIRT_RAD;
        });
        if (outOfFoot) continue;

        const d = p.map((pt) => pt[1] - Y_CUT);
        const above = [d[0] >= 0, d[1] >= 0, d[2] >= 0];
        const aboveCount = above.filter(Boolean).length;

        if (aboveCount === 0) continue;
        if (aboveCount === 3) {
            emitTri(p[0], n[0], u[0], p[1], n[1], u[1], p[2], n[2], u[2]);
            continue;
        }

        // Clean plane clip at y = Y_CUT for triangles crossing the sliced circular bowl foot
        if (aboveCount === 1) {
            const aIdx = above.findIndex(Boolean);
            const bIdx = (aIdx + 1) % 3;
            const cIdx = (aIdx + 2) % 3;
            const tB = d[aIdx] / (d[aIdx] - d[bIdx]);
            const tC = d[aIdx] / (d[aIdx] - d[cIdx]);
            emitTri(
                p[aIdx], n[aIdx], u[aIdx],
                lerpV(p[aIdx], p[bIdx], tB), norm3(lerpV(n[aIdx], n[bIdx], tB)), lerpV(u[aIdx], u[bIdx], tB),
                lerpV(p[aIdx], p[cIdx], tC), norm3(lerpV(n[aIdx], n[cIdx], tC)), lerpV(u[aIdx], u[cIdx], tC)
            );
        } else {
            const cIdx = above.findIndex((v) => !v);
            const aIdx = (cIdx + 1) % 3;
            const bIdx = (cIdx + 2) % 3;
            const tA = d[aIdx] / (d[aIdx] - d[cIdx]);
            const tB = d[bIdx] / (d[bIdx] - d[cIdx]);
            const pAC = lerpV(p[aIdx], p[cIdx], tA);
            const nAC = norm3(lerpV(n[aIdx], n[cIdx], tA));
            const uAC = lerpV(u[aIdx], u[cIdx], tA);
            const pBC = lerpV(p[bIdx], p[cIdx], tB);
            const nBC = norm3(lerpV(n[bIdx], n[cIdx], tB));
            const uBC = lerpV(u[bIdx], u[cIdx], tB);
            emitTri(p[aIdx], n[aIdx], u[aIdx], p[bIdx], n[bIdx], u[bIdx], pBC, nBC, uBC);
            emitTri(p[aIdx], n[aIdx], u[aIdx], pBC, nBC, uBC, pAC, nAC, uAC);
        }
    }

    // Compute exact bounding box of sliced bowl + pasta geometry and recenter bottom-center to (0, 0, 0)
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i], y = positions[i + 1], z = positions[i + 2];
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
        if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }

    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    for (let i = 0; i < positions.length; i += 3) {
        positions[i] -= cx;
        positions[i + 1] -= minY;
        positions[i + 2] -= cz;
    }

    const outDoc = new Document();
    const buffer = outDoc.createBuffer();

    const baseColorTex = outDoc
        .createTexture("pasta_basecolor")
        .setMimeType("image/jpeg")
        .setImage(new Uint8Array(jpegImage));

    const dishMat = outDoc
        .createMaterial("StonewarePastaMat")
        .setBaseColorTexture(baseColorTex)
        .setRoughnessFactor(0.72)
        .setMetallicFactor(0.0);

    const dishPrim = outDoc
        .createPrimitive()
        .setMaterial(dishMat)
        .setAttribute("POSITION", outDoc.createAccessor().setType("VEC3").setArray(new Float32Array(positions)).setBuffer(buffer))
        .setAttribute("NORMAL", outDoc.createAccessor().setType("VEC3").setArray(new Float32Array(normals)).setBuffer(buffer))
        .setAttribute("TEXCOORD_0", outDoc.createAccessor().setType("VEC2").setArray(new Float32Array(uvs)).setBuffer(buffer))
        .setIndices(outDoc.createAccessor().setType("SCALAR").setArray(new Uint32Array(indices)).setBuffer(buffer));

    // Matte dark-stoneware foot cap disc inside foot ring (r=0.052m, y=0.0005m) so low-angle orbiting looks solid
    const capSegs = 40;
    const capRadius = 0.052;
    const capPos = [0, 0.0004, 0];
    const capNorm = [0, -1, 0];
    const capIdx = [];
    for (let s = 0; s < capSegs; s++) {
        const ang = (s / capSegs) * Math.PI * 2;
        capPos.push(Math.cos(ang) * capRadius, 0.0004, Math.sin(ang) * capRadius);
        capNorm.push(0, -1, 0);
        const next = (s + 1) % capSegs + 1;
        capIdx.push(0, s + 1, next);
    }
    const capMat = outDoc
        .createMaterial("StonewareBaseCap")
        .setBaseColorFactor([0.11, 0.10, 0.09, 1])
        .setRoughnessFactor(0.95)
        .setMetallicFactor(0.0)
        .setDoubleSided(true);
    const capPrim = outDoc
        .createPrimitive()
        .setMaterial(capMat)
        .setAttribute("POSITION", outDoc.createAccessor().setType("VEC3").setArray(new Float32Array(capPos)).setBuffer(buffer))
        .setAttribute("NORMAL", outDoc.createAccessor().setType("VEC3").setArray(new Float32Array(capNorm)).setBuffer(buffer))
        .setIndices(outDoc.createAccessor().setType("SCALAR").setArray(new Uint16Array(capIdx)).setBuffer(buffer));

    const mesh = outDoc.createMesh("PennePomodoroBowl").addPrimitive(dishPrim).addPrimitive(capPrim);
    const node = outDoc.createNode("PennePomodoro").setMesh(mesh);
    const scene = outDoc.createScene("Scene").addChild(node);
    outDoc.getRoot().setDefaultScene(scene);

    await outDoc.transform(
        weld({ tolerance: 0.0001 }),
        dedup(),
        prune(),
        draco({ method: "edgebreaker", quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 })
    );

    await io.write(OUTPUT_GLB, outDoc);

    const bytes = fs.statSync(OUTPUT_GLB).size;
    const weldedVerts = dishPrim.getAttribute("POSITION")?.getCount() ?? 0;
    console.log("Generated:", OUTPUT_GLB, `${(bytes / 1024).toFixed(1)} KB`, "weldedVerts:", weldedVerts);
    console.log("Clean bowl dimensions (m):", {
        widthX: +(maxX - minX).toFixed(4),
        heightY: +(maxY - minY).toFixed(4),
        depthZ: +(maxZ - minZ).toFixed(4),
        tris: indices.length / 3,
    });
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
