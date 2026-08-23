export const R2_BASE_URL =
    process.env.NEXT_PUBLIC_R2_BUCKET_URL || "https://bucket.demo.platesight.in";

export const R2_MODELS = {
    pasta: `${R2_BASE_URL}/pasta.glb`,
    samosa: `${R2_BASE_URL}/samosa.glb`,
    coolburgBeer: `${R2_BASE_URL}/Coolburgbeer.glb`,
    pinkMonster: `${R2_BASE_URL}/pinkmonstermodel_opt.glb`,
    whiteMonster: `${R2_BASE_URL}/WhiteMonster.glb`,
} as const;

export function getR2ModelUrl(filename: string): string {
    if (filename.startsWith("http://") || filename.startsWith("https://")) {
        return filename;
    }
    const cleanFilename = filename.replace(/^\/models\//, "").replace(/^\//, "");
    return `${R2_BASE_URL}/${cleanFilename}`;
}

