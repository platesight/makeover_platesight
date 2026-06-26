import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Playfair_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/seo/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

const verification: Metadata["verification"] = {};

if (process.env.GOOGLE_SITE_VERIFICATION) {
    verification.google = process.env.GOOGLE_SITE_VERIFICATION;
}

if (process.env.BING_SITE_VERIFICATION) {
    verification.other = {
        "msvalidate.01": process.env.BING_SITE_VERIFICATION,
    };
}

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0d0a0f" },
    ],
    width: "device-width",
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "AR & 3D Website Development for Restaurants | PlateSight",
        template: "%s | PlateSight",
    },
    description:
        "Affordable AR, 3D and SEO-powered websites for restaurants and local businesses in Pune & India. Immersive, fast, and conversion-focused web experiences by PlateSight.",
    keywords: [
        "3D restaurant menu",
        "AR menu for restaurants",
        "interactive restaurant menu",
        "restaurant menu visualization",
        "restaurant AR experience",
        "restaurant website with 3D menu",
        "digital restaurant menu solution",
        "restaurant conversion optimization",
        "restaurant menu design agency",
        "restaurant tech agency",
        "restaurant website design Pune",
        "restaurant marketing agency Pune",
        "restaurant web development Mumbai",
        "menu design for restaurants India",
        "restaurant digital solutions Pune",
        "restaurant branding agency Pune",
        "AI restaurant menu",
        "AR food preview",
        "3D food showcase",
        "immersive restaurant website",
        "virtual food preview",
        "interactive dining experience",
        "next generation restaurant menus",
        "spatial restaurant experience",
        "AR Website",
        "3D Website",
        "Restaurant Website Maker",
        "Pune Website Developer",
        "PlateSight",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: "AR & 3D Website Development for Restaurants | PlateSight",
        description:
            "PlateSight builds affordable AR menus, 3D product visualization, and SEO-optimized websites for restaurants and local businesses in Pune, Mumbai, Sambhaji Nagar & across India.",
        images: [
            {
                url: DEFAULT_OG_IMAGE_PATH,
                width: 1200,
                height: 630,
                alt: "PlateSight - AR and 3D Website Development for Restaurants",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AR & 3D Website Development for Restaurants | PlateSight",
        description:
            "Affordable AR menus, 3D websites, and SEO-powered web development for restaurants and local businesses. By PlateSight.",
        images: [DEFAULT_OG_IMAGE_PATH],
    },
    alternates: {
        canonical: SITE_URL,
    },
    verification,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={cn(
                    inter.variable,
                    outfit.variable,
                    playfair.variable,
                    hanken.variable,
                    "min-h-screen bg-background font-sans antialiased flex flex-col overflow-x-hidden relative"
                )}
            >
                {/* Global background glow */}
                <div className="fixed inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-glow/20 via-background to-background pointer-events-none" />

                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    forcedTheme="dark"
                    disableTransitionOnChange={true}
                >
                    <JsonLd />
                    <Header />
                    <main className="flex-1 relative" id="main-content">
                        {children}
                    </main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}

