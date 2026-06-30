/** @type {import('next').NextConfig} */
// App runs on port 3003 (set via --port in the start script; Caddy proxies to localhost:3003)
const nextConfig = {
    reactStrictMode: true,
    compress: true,
    allowedDevOrigins: [
        "192.168.1.8",
        "beaten-nongelatinously-brittaney.ngrok-free.dev",
        "*.ngrok-free.app",
        "*.ngrok.io",
        "*.ngrok-free.dev",
    ],
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=()',
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
