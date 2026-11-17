export type TableSceneId = "walnut" | "garden";

export interface TableSceneSpec {
    id: TableSceneId;
    label: string;
    shortLabel: string;
    imageSrc: string;
    imageAlt: string;
    naturalWidth: number;
    naturalHeight: number;
    anchorU: number;
    anchorV: number;
    objectPositionX: number;
    objectPositionY: number;
    polarDeg: number;
    envTopColor: number;
    envFloorColor: number;
    envWindowColor: number;
    hemiSkyColor: number;
    hemiGroundColor: number;
    keyColor: number;
    rimColor: number;
    shadowColor: number;
}

export const TABLE_SCENES: Record<TableSceneId, TableSceneSpec> = {
    walnut: {
        id: "walnut",
        label: "Candlelit Walnut",
        shortLabel: "Walnut Table",
        imageSrc: "/images/env/table-primary-walnut.webp",
        imageAlt:
            "Candlelit walnut and dark marble dining table with a round woven placemat, flower vase, glassware, folded napkin, and warm amber lighting",
        naturalWidth: 1024,
        naturalHeight: 576,
        anchorU: 0.491,
        anchorV: 0.788,
        objectPositionX: 0.491,
        objectPositionY: 0.72,
        polarDeg: 68,
        envTopColor: 0xf4dcba,
        envFloorColor: 0x5c4636,
        envWindowColor: 0xd3e5d7,
        hemiSkyColor: 0xf2ebe0,
        hemiGroundColor: 0x584231,
        keyColor: 0xffe5be,
        rimColor: 0xffc882,
        shadowColor: 0x160d05,
    },
    garden: {
        id: "garden",
        label: "Garden Pavilion",
        shortLabel: "Garden Table",
        imageSrc: "/images/env/table-editorial-garden.webp",
        imageAlt:
            "Spacious warm wood dining table with bamboo placemat, cherry blossom ceramic vase, teacup, chopsticks, and circular window looking out to a Japanese garden",
        naturalWidth: 1024,
        naturalHeight: 576,
        anchorU: 0.56,
        anchorV: 0.735,
        objectPositionX: 0.56,
        objectPositionY: 0.7,
        polarDeg: 67,
        envTopColor: 0xf6dfc0,
        envFloorColor: 0xa67141,
        envWindowColor: 0xd6eae0,
        hemiSkyColor: 0xf3ede4,
        hemiGroundColor: 0x9b683c,
        keyColor: 0xffe6bf,
        rimColor: 0xf2c58a,
        shadowColor: 0x1c1006,
    },
};

export function computeTableAnchorPx(
    containerWidth: number,
    containerHeight: number,
    sceneSpec: TableSceneSpec
): { x: number; y: number } {
    if (containerWidth <= 0 || containerHeight <= 0) {
        return { x: containerWidth * 0.5, y: containerHeight * 0.75 };
    }

    const coverScale = Math.max(
        containerWidth / sceneSpec.naturalWidth,
        containerHeight / sceneSpec.naturalHeight
    );
    const renderedW = sceneSpec.naturalWidth * coverScale;
    const renderedH = sceneSpec.naturalHeight * coverScale;
    const cropOffsetX = (containerWidth - renderedW) * sceneSpec.objectPositionX;
    const cropOffsetY = (containerHeight - renderedH) * sceneSpec.objectPositionY;

    return {
        x: cropOffsetX + sceneSpec.anchorU * renderedW,
        y: cropOffsetY + sceneSpec.anchorV * renderedH,
    };
}
