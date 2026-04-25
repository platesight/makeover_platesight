import { Document, NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function fixVertexColors(inputFile, outputFile) {
    console.log(`Removing vertex colors from ${inputFile}...`);
    
    const io = new NodeIO()
        .registerExtensions([KHRDracoMeshCompression, EXTTextureWebP])
        .registerDependencies({
            'draco3d.decoder': await draco3d.createDecoderModule(),
            'draco3d.encoder': await draco3d.createEncoderModule(),
        });

    const document = await io.read(inputFile);
    
    // Remove COLOR_0 semantics from all primitives
    const meshes = document.getRoot().listMeshes();
    let removedCount = 0;
    for (const mesh of meshes) {
        for (const prim of mesh.listPrimitives()) {
            if (prim.getAttribute('COLOR_0')) {
                const colorAccessor = prim.getAttribute('COLOR_0');
                prim.setAttribute('COLOR_0', null);
                // The accessor might still be in the document, but it will be pruned by io.write
                removedCount++;
            }
        }
    }
    console.log(`Removed COLOR_0 from ${removedCount} primitives.`);

    // Save the transformed model
    await io.write(outputFile, document);
    console.log(`Saved vertex-color-fixed model to ${outputFile}`);
}

async function main() {
    const modelsDir = path.join(__dirname, '..', 'public', 'models');
    
    const raisukareeInput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar.glb');
    const raisukareeOutput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar_vc_fixed.glb');

    try {
        await fixVertexColors(raisukareeInput, raisukareeOutput);
        await fs.rename(raisukareeOutput, raisukareeInput);
        console.log('Vertex colors removed successfully.');
    } catch (error) {
        console.error('Error fixing vertex colors:', error);
    }
}

main();
