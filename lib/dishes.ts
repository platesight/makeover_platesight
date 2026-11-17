export interface DishSpec {
    id: string;
    slug: string;
    name: string;
    shortName: string;
    category: string;
    description: string;
    portionNote: string;
    modelUrl: string;
    fallbackModelUrl?: string;
    usdzUrl?: string;
    posterUrl: string;
    dimensionsCm: [number, number, number];
    viewer: {
        cameraOrbit: string;
        exposure: number;
    };
    heroRadius?: number;
    heroOrbit?: string;
}

export const DISH_CATALOG: DishSpec[] = [
    {
        id: "pasta",
        slug: "penne-pomodoro",
        name: "Penne Pomodoro",
        shortName: "Penne Pomodoro",
        category: "Main Course",
        description:
            "Bronze-cut penne in slow-simmered tomato sauce, finished with fresh basil leaves in a stoneware bowl.",
        portionNote: "18 × 18 cm stoneware bowl",
        modelUrl: "/models/pasta-hero.glb",
        posterUrl: "/images/dishes/pasta-pomodoro.webp",
        dimensionsCm: [18, 9, 18],
        viewer: {
            cameraOrbit: "24deg 58deg 104%",
            exposure: 0.84,
        },
        heroRadius: 0.136,
        heroOrbit: "22deg 65deg 112%",
    },
    {
        id: "sushi-boat",
        slug: "omakase-nigiri-boat",
        name: "Omakase Nigiri Boat",
        shortName: "Nigiri Boat",
        category: "Chef's Platter",
        description:
            "Hand-pressed nigiri selection presented on a carved wooden boat for easy table sharing.",
        portionNote: "46 × 16 cm carved wooden boat",
        modelUrl: "/models/sushi_boat_nigiri.glb",
        posterUrl: "/images/dishes/sushi_boat_nigiri.webp",
        dimensionsCm: [46, 4, 16],
        viewer: {
            cameraOrbit: "34deg 55deg 106%",
            exposure: 0.86,
        },
        heroRadius: 0.168,
        heroOrbit: "34deg 66deg 108%",
    },
    {
        id: "samosa",
        slug: "samosa-platter",
        name: "Samosa & Kachori Platter",
        shortName: "Samosa Platter",
        category: "Starters",
        description:
            "Flaky golden pastry served together in a speckled ceramic dish so guests can judge portion size.",
        portionNote: "17 × 17 cm speckled plate",
        modelUrl: "https://bucket.demo.platesight.in/samosa.glb",
        posterUrl: "/images/dishes/samosa-platter.webp",
        dimensionsCm: [17, 10, 17],
        viewer: {
            cameraOrbit: "30deg 58deg 104%",
            exposure: 0.84,
        },
        heroRadius: 0.130,
        heroOrbit: "26deg 65deg 110%",
    },
    {
        id: "raisukaree",
        slug: "chicken-raisukaree",
        name: "Chicken Raisukaree",
        shortName: "Chicken Curry",
        category: "Signature Bowl",
        description:
            "Aromatic coconut curry with steamed rice, fresh lime, chilies and coriander in a deep ceramic bowl.",
        portionNote: "30 × 30 cm ceramic bowl",
        modelUrl: "/models/wagamama_chicken_raisukaree_ar.glb",
        posterUrl: "/images/dishes/wagamama_chicken_raisukaree.webp",
        dimensionsCm: [30, 7, 30],
        viewer: {
            cameraOrbit: "25deg 54deg 106%",
            exposure: 0.88,
        },
        heroRadius: 0.158,
        heroOrbit: "24deg 64deg 110%",
    },
    {
        id: "coolberg",
        slug: "coolberg-peach-brew",
        name: "Coolberg Peach Brew",
        shortName: "Peach Brew",
        category: "Beverages",
        description:
            "Chilled non-alcoholic peach malt brew in glass, presented with full label detail before ordering.",
        portionNote: "330 ml chilled bottle",
        modelUrl: "https://bucket.demo.platesight.in/Coolburgbeer.glb",
        posterUrl: "/images/dishes/coolberg-brew.webp",
        dimensionsCm: [12, 45, 13],
        viewer: {
            cameraOrbit: "24deg 66deg 112%",
            exposure: 0.88,
        },
        heroRadius: 0.132,
        heroOrbit: "22deg 70deg 116%",
    },
];

export const EXTENDED_DEMO_DISHES: DishSpec[] = [
    ...DISH_CATALOG,
    {
        id: "pink-berry",
        slug: "pink-berry-drink",
        name: "Wild Berry Beverage Can",
        shortName: "Berry Drink",
        category: "Chilled Cans",
        description:
            "Chilled canned beverage served on a steel coaster tray for bar and cafe menus.",
        portionNote: "250 ml chilled can",
        modelUrl: "/models/pinkmonstermodel_opt.glb",
        posterUrl: "/images/dishes/pinkmonster.webp",
        dimensionsCm: [13, 15, 13],
        viewer: {
            cameraOrbit: "28deg 64deg 108%",
            exposure: 0.85,
        },
    },
];

export function getDishBySlug(slug: string | null | undefined): DishSpec {
    if (!slug) return DISH_CATALOG[0];
    return (
        EXTENDED_DEMO_DISHES.find((d) => d.slug === slug || d.id === slug) ??
        DISH_CATALOG[0]
    );
}
