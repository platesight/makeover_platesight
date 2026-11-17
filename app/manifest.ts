import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "PlateSight — 3D & AR Menus for Restaurants",
        short_name: "PlateSight",
        description:
            "Interactive 3D food previews and browser-based table AR experiences for restaurants, cafes, and hospitality venues.",
        start_url: "/",
        display: "standalone",
        background_color: "#F6F2EB",
        theme_color: "#F6F2EB",
        icons: [
            {
                src: "/icon.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
            {
                src: "/icon-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
        ],
    };
}
