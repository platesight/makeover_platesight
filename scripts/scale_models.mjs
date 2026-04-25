import { Document, NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function scaleModel(inputFile, outputFile, scaleFactor) {
    console.log(`Processing ${inputFile} with scale factor ${scaleFactor}...`);
    
    const io = new NodeIO()
        .registerExtensions([KHRDracoMeshCompression, EXTTextureWebP])
        .registerDependencies({
            'draco3d.decoder': await draco3d.createDecoderModule(),
            'draco3d.encoder': await draco3d.createEncoderModule(),
        });

    const document = await io.read(inputFile);
    
    // Create a new root node to wrap the scene, scaling it
    const rootNode = document.createNode('ScaleWrapper');
    rootNode.setScale([scaleFactor, scaleFactor, scaleFactor]);
    
    const scene = document.getRoot().getDefaultScene() || document.getRoot().listScenes()[0];
    
    // Move all scene children to the new root node
    const children = scene.listChildren();
    for (const child of children) {
        rootNode.addChild(child);
    }
    
    scene.addChild(rootNode);

    // Save the transformed model
    await io.write(outputFile, document);
    console.log(`Saved scaled model to ${outputFile}`);
}

async function main() {
    const modelsDir = path.join(__dirname, '..', 'public', 'models');
    
    const pastaInput = path.join(modelsDir, 'pasta8k.glb');
    const pastaOutput = path.join(modelsDir, 'pasta8k_scaled.glb');
    
    const raisukareeInput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar.glb');
    const raisukareeOutput = path.join(modelsDir, 'wagamama_chicken_raisukaree_ar_scaled.glb');

    try {
        await scaleModel(pastaInput, pastaOutput, 0.24);
        // Overwrite original safely by replacing
        await fs.rename(pastaOutput, pastaInput);

        await scaleModel(raisukareeInput, raisukareeOutput, 2.85);
        await fs.rename(raisukareeOutput, raisukareeInput);

        console.log('All models scaled successfully.');
    } catch (error) {
        console.error('Error scaling models:', error);
    }
}

main();
