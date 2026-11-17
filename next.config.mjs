/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    compress: true,
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 2678400,
        deviceSizes: [640, 750, 828, 1080, 1200, 1600],
        imageSizes: [64, 128, 256, 384],
    },
    allowedDevOrigins: [
        "192.168.1.8",
        "beaten-nongelatinously-brittaney.ngrok-free.dev",
        "*.ngrok-free.app",
        "*.ngrok.io",
        "*.ngrok-free.dev",
    ],
    async redirects() {
        return [
            {
                source: "/pricing",
                destination: "/contact",
                permanent: true,
            },
            {
                source: "/pricing/:path*",
                destination: "/contact",
                permanent: true,
            },
            {
                source: "/guides/3d-food-model-pricing-india",
                destination: "/contact",
                permanent: true,
            },
            {
                source: "/demo",
                destination: "/product",
                permanent: true,
            },
            {
                source: "/demo/:path*",
                destination: "/product",
                permanent: true,
            },
            {
                source: "/work",
                destination: "/product",
                permanent: true,
            },
            {
                source: "/services",
                destination: "/for-restaurants",
                permanent: true,
            },
        ];
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(self), microphone=(), geolocation=(), xr-spatial-tracking=(self)",
                    },
                ],
            },
            {
                source: "/models/:path*.glb",
                headers: [
                    { key: "Content-Type", value: "model/gltf-binary" },
                    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                ],
            },
            {
                source: "/models/:path*.usdz",
                headers: [
                    { key: "Content-Type", value: "model/vnd.usdz+zip" },
                    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                ],
            },
            {
                source: "/draco/:path*",
                headers: [
                    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                ],
            },
            {
                source: "/basis_transcoder.js",
                headers: [
                    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                ],
            },
            {
                source: "/basis_transcoder.wasm",
                headers: [
                    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                ],
            },
            {
                source: "/images/:path*",
                headers: [
                    { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
                ],
            },
            {
                source: "/videos/:path*",
                headers: [
                    { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
                ],
            },
            {
                source: "/(logo\\.png|og-image\\.png|icon-192\\.png|icon-512\\.png)",
                headers: [
                    { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
                ],
            },
        ];
    },
};

export default nextConfig;
