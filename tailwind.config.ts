import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: "1.25rem",
                sm: "2rem",
                lg: "3rem",
            },
            screens: {
                "2xl": "1360px",
            },
        },
        extend: {
            colors: {
                dark: {
                    DEFAULT: "#0A0B0E",
                    canvas: "#0A0B0E",
                    surface: "#12141A",
                    elevated: "#181B22",
                    border: "rgba(255, 255, 255, 0.08)",
                },
                cream: {
                    DEFAULT: "#F4F1EA",
                    surface: "#12141A",
                    muted: "#9BA1AE",
                },
                ink: {
                    DEFAULT: "#F4F1EA",
                    secondary: "#9BA1AE",
                    muted: "#646A78",
                    light: "#F4F1EA",
                },
                terracotta: {
                    DEFAULT: "#C2644F",
                    dark: "#A44C39",
                    light: "#D47B66",
                    muted: "rgba(194, 100, 79, 0.12)",
                },
                gold: {
                    DEFAULT: "#D4A72C",
                    light: "#E8BF4C",
                    dark: "#B88E1E",
                    muted: "rgba(212, 167, 44, 0.12)",
                },
                studio: {
                    canvas: "#0A0B0E",
                    stone: "#12141A",
                    surface: "#181B22",
                    copper: "#C2644F",
                    "copper-light": "#D47B66",
                    cream: "#F4F1EA",
                    oyster: "#9BA1AE",
                    hairline: "rgba(255, 255, 255, 0.08)",
                },
            },
            fontFamily: {
                serif: ["var(--font-newsreader)", "Newsreader", "Fraunces", "Georgia", "serif"],
                editorial: ["var(--font-newsreader)", "Newsreader", "Fraunces", "Georgia", "serif"],
                sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "-apple-system", "sans-serif"],
                mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
            },
            letterSpacing: {
                'tight-spec': '-0.02em',
                'loose-spec': '0.08em',
                'mono-code': '0.14em',
                'telemetry': '0.22em',
            },
            keyframes: {
                "turntable-spin": {
                    "0%": { transform: "rotate(0deg)" },
                    "100%": { transform: "rotate(360deg)" },
                },
                "pulse-subtle": {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.4" },
                },
            },
            animation: {
                "turntable-spin": "turntable-spin 30s linear infinite",
                "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
            },
        },
    },
    plugins: [],
};

export default config;
