export interface DishSpec {
    id: string;
    slug: string;
    name: string;
    shortName: string;
    category: string;
    description: string;
    portionNote: string;
    modelUrl: string;
    arModelUrl?: string;
    fallbackModelUrl?: string;
    usdzUrl?: string;
    posterUrl: string;
    backgroundUrl: string;
    backgroundAlt: string;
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
        modelUrl: "/models/pasta-full-web.glb",
        arModelUrl: "https://bucket.demo.platesight.in/pasta.glb",
        posterUrl: "/images/dishes/pasta-pomodoro.webp",
        backgroundUrl: "/images/env/warm-bistro-interior.webp",
        backgroundAlt: "Warm wooden bistro restaurant interior with ambient Edison lighting",
        dimensionsCm: [24, 10, 24],
        viewer: {
            cameraOrbit: "24deg 54deg 96%",
            exposure: 0.92,
        },
        heroRadius: 0.165,
        heroOrbit: "24deg 54deg 96%",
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
        backgroundUrl: "/images/env/garden-dining-room.webp",
        backgroundAlt: "Japanese tatami and shoji dining room looking out to daylight greenery",
        dimensionsCm: [46, 4, 16],
        viewer: {
            cameraOrbit: "30deg 54deg 94%",
            exposure: 0.92,
        },
        heroRadius: 0.175,
        heroOrbit: "30deg 54deg 94%",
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
        modelUrl: "/models/samosa-web.glb",
        arModelUrl: "https://bucket.demo.platesight.in/samosa.glb",
        fallbackModelUrl: "https://bucket.demo.platesight.in/samosa.glb",
        posterUrl: "/images/dishes/samosa-platter.webp",
        backgroundUrl: "/images/env/modern-dining-hall.webp",
        backgroundAlt: "Evening restaurant dining hall with warm glowing pendant spheres",
        dimensionsCm: [17, 10, 17],
        viewer: {
            cameraOrbit: "26deg 56deg 96%",
            exposure: 0.92,
        },
        heroRadius: 0.162,
        heroOrbit: "26deg 56deg 96%",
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
        modelUrl: "/models/coolberg-web.glb",
        arModelUrl: "https://bucket.demo.platesight.in/Coolburgbeer.glb",
        fallbackModelUrl: "https://bucket.demo.platesight.in/Coolburgbeer.glb",
        posterUrl: "/images/dishes/coolberg-brew.webp",
        backgroundUrl: "/images/env/architectural-dining-lounge.webp",
        backgroundAlt: "Sunlit hospitality dining lounge with garden terrace windows",
        dimensionsCm: [12, 45, 13],
        viewer: {
            cameraOrbit: "22deg 66deg 108%",
            exposure: 0.94,
        },
        heroRadius: 0.16,
        heroOrbit: "22deg 66deg 108%",
    },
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
        backgroundUrl: "/images/backgrounds/bg-bar-lounge.webp",
        backgroundAlt: "Warm ambient cocktail bar and backlit lounge",
        dimensionsCm: [13, 15, 13],
        viewer: {
            cameraOrbit: "24deg 62deg 104%",
            exposure: 0.92,
        },
        heroRadius: 0.155,
        heroOrbit: "24deg 62deg 104%",
    },
];

export const EXTENDED_DEMO_DISHES: DishSpec[] = DISH_CATALOG;

export function getDishBySlug(slug: string | null | undefined): DishSpec {
    if (!slug) return DISH_CATALOG[0];
    return (
        DISH_CATALOG.find((d) => d.slug === slug || d.id === slug) ??
        DISH_CATALOG[0]
    );
}
