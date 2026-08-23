import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/seo/site";

const newsreader = Newsreader({
    subsets: ["latin"],
    variable: "--font-newsreader",
    style: ["normal", "italic"],
    display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const mono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
});

export const viewport: Viewport = {
    themeColor: "#0A0B0E",
    width: "device-width",
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "PlateSight — Culinary 3D Photogrammetry & WebAR Menus",
        template: "%s | PlateSight",
    },
    description:
        "PlateSight is an on-site culinary 3D photogrammetry studio and table-activated WebAR menu platform for India’s finest dining rooms. Zero app download required.",
    keywords: [
        "3D restaurant menu",
        "Culinary photogrammetry studio",
        "WebAR food menu",
        "Restaurant 3D food scanning Pune",
        "Augmented reality menu India",
        "NFC table stand 3D menu",
        "Interactive dining experience",
    ],
    authors: [
        { name: "Aditya Raj", url: "https://platesight.in" },
        { name: "Gandhaar Joshi", url: "https://platesight.in" },
    ],
    creator: "PlateSight Studio",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: "PlateSight — Culinary 3D Photogrammetry & WebAR Menus",
        description:
            "Transforming signature kitchen creations into tactile, sub-millimeter 3D digital twins for dining tables.",
        images: [
            {
                url: DEFAULT_OG_IMAGE_PATH,
                width: 1200,
                height: 630,
                alt: "PlateSight Culinary 3D Studio",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "PlateSight — Culinary 3D Photogrammetry & WebAR Menus",
        description: "Tactile 3D food digital twins and zero-install WebAR dining experiences.",
        images: [DEFAULT_OG_IMAGE_PATH],
        creator: "@platesight_",
    },
    robots: {
        index: true,
        follow: true,
    },
    alternates: {
        canonical: "/",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
            <body
                className={cn(
                    newsreader.variable,
                    jakarta.variable,
                    mono.variable,
                    "min-h-screen bg-[#0A0B0E] text-[#F4F1EA] font-sans antialiased flex flex-col selection:bg-terracotta selection:text-white"
                )}
            >
                <JsonLd />
                <Header />
                <main className="flex-1 relative" id="main-content">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
