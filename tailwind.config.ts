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
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                plum: {
                    DEFAULT: "hsl(var(--plum))",
                },
                gold: {
                    DEFAULT: "hsl(var(--gold))",
                },
                purple: {
                    glow: "hsl(var(--purple-glow))",
                    accent: "hsl(var(--purple-accent))",
                },
                midnight: "hsl(var(--midnight))",
                bone: "hsl(var(--bone))",
                saffron: "hsl(var(--gold))",
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            spacing: {
                "margin-mobile": "24px",
                "margin-desktop": "64px",
                "gutter": "24px",
                "container-max": "1100px",
                "unit": "8px",
            },
            fontFamily: {
                sans: ["var(--font-hanken)", "var(--font-inter)", "sans-serif"],
                display: ["var(--font-outfit)", "sans-serif"],
                serif: ["var(--font-playfair)", "serif"],
                "headline-sm": ["var(--font-playfair)", "serif"],
                "headline-md": ["var(--font-playfair)", "serif"],
                "display-lg-mobile": ["var(--font-playfair)", "serif"],
                "display-lg": ["var(--font-playfair)", "serif"],
                "ui-button": ["var(--font-hanken)", "sans-serif"],
                "body-lg": ["var(--font-hanken)", "sans-serif"],
                "body-md": ["var(--font-hanken)", "sans-serif"],
                "label-caps": ["var(--font-hanken)", "sans-serif"],
            },
            fontSize: {
                "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "500" }],
                "headline-md": ["32px", { lineHeight: "40px", fontWeight: "600" }],
                "display-lg-mobile": ["40px", { lineHeight: "48px", letterSpacing: "-0.01em", fontWeight: "700" }],
                "display-lg": ["64px", { lineHeight: "72px", letterSpacing: "-0.02em", fontWeight: "700" }],
                "ui-button": ["14px", { lineHeight: "20px", fontWeight: "600" }],
                "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
                "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.1em", fontWeight: "600" }],
            },
            keyframes: {
                "fade-in-up": {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "marquee": {
                    "0%": { transform: "translateX(0%)" },
                    "100%": { transform: "translateX(-33.33%)" },
                },
            },
            animation: {
                "fade-in-up": "fade-in-up 0.5s ease-out forwards",
                "marquee": "marquee 20s linear infinite",
            },
        },
    },
    plugins: [],
};
export default config;
