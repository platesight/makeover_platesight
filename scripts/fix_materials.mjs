import { Document, NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function fixMaterials(inputFile, outputFile) {
    console.log(`Fixing materials for ${inputFile}...`);
    
    const io = new NodeIO()
        .registerExtensions([KHRDracoMeshCompression, EXTTextureWebP])
        .registerDependencies({
            'draco3d.decoder': await draco3d.createDecoderModule(),
            'draco3d.encoder': await draco3d.createEncoderModule(),
        });

    const document = await io.read(inputFile);
    
    // Fix materials: set metallic to 0 (it's food, not metal)
    // and set roughness to a reasonable non-glossy value (e.g., 0.8)
    const materials = document.getRoot().listMaterials();
    for (const material of materials) {
        material.setMetallicFactor(0.0);
        material.setRoughnessFactor(0.8);
        console.log(`Updated material: ${material.getName() || 'unnamed'}`);
    }

    // Save the transformed model
    await io.write(outputFile, document);
    console.log(`Saved material-fixed model to ${outputFile}`);
}

async function main() {
    const modelsDir = path.join(__dirname, '..', 'public', 'models');
    
    const raisukareeInput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar.glb');
    const raisukareeOutput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar_matfixed.glb');

    try {
        await fixMaterials(raisukareeInput, raisukareeOutput);
        await fs.rename(raisukareeOutput, raisukareeInput);
        console.log('Materials fixed successfully.');
    } catch (error) {
        console.error('Error fixing materials:', error);
    }
}

main();
