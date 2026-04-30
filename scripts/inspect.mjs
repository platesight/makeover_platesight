import { Document, NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function inspectModel(inputFile) {
    console.log(`Inspecting ${inputFile}...`);
    
    const io = new NodeIO()
        .registerExtensions([KHRDracoMeshCompression, EXTTextureWebP])
        .registerDependencies({
            'draco3d.decoder': await draco3d.createDecoderModule(),
            'draco3d.encoder': await draco3d.createEncoderModule(),
        });

    const document = await io.read(inputFile);
    
    const materials = document.getRoot().listMaterials();
    for (const material of materials) {
        console.log(`Material: ${material.getName()}`);
        console.log(`  BaseColorFactor: ${material.getBaseColorFactor()}`);
        console.log(`  MetallicFactor: ${material.getMetallicFactor()}`);
        console.log(`  RoughnessFactor: ${material.getRoughnessFactor()}`);
        console.log(`  EmissiveFactor: ${material.getEmissiveFactor()}`);
        console.log(`  AlphaMode: ${material.getAlphaMode()}`);
        const baseColorTexture = material.getBaseColorTexture();
        console.log(`  BaseColorTexture: ${baseColorTexture ? baseColorTexture.getName() || 'yes' : 'no'}`);
    }

    const meshes = document.getRoot().listMeshes();
    for (const mesh of meshes) {
        for (const prim of mesh.listPrimitives()) {
            const semantics = prim.listSemantics();
            console.log(`Mesh: ${mesh.getName()} Primitives Semantics: ${semantics}`);
        }
    }
}

async function main() {
    const modelsDir = path.join(__dirname, '..', 'public', 'models');
    const raisukareeInput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar.glb');
    
    try {
        await inspectModel(raisukareeInput);
    } catch (error) {
        console.error('Error inspecting:', error);
    }
}

main();
