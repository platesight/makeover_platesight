import { Document, NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression, EXTTextureWebP, EXTTextureAVIF } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function compressModel(inputFile, outputFile) {
    console.log(`Starting compression for ${inputFile}...`);
    
    const io = new NodeIO()
        .registerExtensions([KHRDracoMeshCompression, EXTTextureWebP, EXTTextureAVIF])
        .registerDependencies({
            'draco3d.decoder': await draco3d.createDecoderModule(),
            'draco3d.encoder': await draco3d.createEncoderModule(),
        });

    const document = await io.read(inputFile);

    // 1. Assign names to textures based on their material slots
    const materials = document.getRoot().listMaterials();
    for (const material of materials) {
        if (material.getBaseColorTexture()) material.getBaseColorTexture().setName('baseColor');
        if (material.getNormalTexture()) material.getNormalTexture().setName('normal');
        if (material.getMetallicRoughnessTexture()) material.getMetallicRoughnessTexture().setName('metallicRoughness');
        if (material.getOcclusionTexture()) material.getOcclusionTexture().setName('occlusion');
        if (material.getEmissiveTexture()) material.getEmissiveTexture().setName('emissive');
    }

    // 2. Compress and resize textures using Sharp directly
    console.log('Applying selective texture resizing and WebP compression...');
    const textures = document.getRoot().listTextures();
    for (const texture of textures) {
        const name = texture.getName();
        let targetSize = [1024, 1024]; // Default to 1K for AO, Roughness, Metallic, etc.

        if (name === 'baseColor' || name === 'emissive') {
            targetSize = [4096, 4096]; // Keep base colors high-res
        } else if (name === 'normal') {
            targetSize = [2048, 2048]; // Normal maps at 2K
        }

        const image = texture.getImage();
        if (image) {
            console.log(`Compressing texture: ${name || 'unnamed'} -> ${targetSize[0]}x${targetSize[1]}`);
            const buffer = Buffer.from(image);
            const resized = await sharp(buffer)
                .resize(targetSize[0], targetSize[1], { fit: 'inside', withoutEnlargement: true })
                .webp({ quality: 80, effort: 6 })
                .toBuffer();
            
            texture.setImage(new Uint8Array(resized));
            texture.setMimeType('image/webp');
        }
    }

    // 3. Apply Draco Mesh Compression
    document.createExtension(KHRDracoMeshCompression)
        .setRequired(true)
        .setEncoderOptions({
            method: KHRDracoMeshCompression.EncoderMethod.EDGEBREAKER,
            encodeSpeed: 5,
            decodeSpeed: 5,
            quantizationBits: {
                POSITION: 14,
                NORMAL: 10,
                COLOR: 8,
                TEX_COORD: 12,
                GENERIC: 8
            }
        });

    // Save the transformed model
    await io.write(outputFile, document);
    console.log(`Saved compressed model to ${outputFile}`);
}

async function main() {
    const modelsDir = path.join(__dirname, '..', 'public', 'models');
    
    const inputModel = path.join(modelsDir, 'pinkmonstermodel.glb');
    const outputModel = path.join(modelsDir, 'pinkmonstermodel_opt.glb');

    try {
        await compressModel(inputModel, outputModel);
        
        const inputStat = await fs.stat(inputModel);
        const outputStat = await fs.stat(outputModel);
        
        console.log(`Original size: ${(inputStat.size / 1024 / 1024).toFixed(2)} MB`);
        console.log(`Optimized size: ${(outputStat.size / 1024 / 1024).toFixed(2)} MB`);
        
    } catch (error) {
        console.error('Error compressing model:', error);
    }
}

main();
