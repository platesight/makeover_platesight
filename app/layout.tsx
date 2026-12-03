import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/seo/site";

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-sans",
    display: "swap",
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    style: ["normal"],
    variable: "--font-serif",
    display: "swap",
});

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
    themeColor: "#F6F2EB",
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "PlateSight | 3D & AR Menus for Restaurants",
        template: "%s | PlateSight",
    },
    description:
        "Interactive 3D food previews and browser-based table AR menus for restaurants, cafes, and hospitality brands, alongside AI kitchen waste tracking. Built in Pune, India.",
    keywords: [
        "3D restaurant menu",
        "AR menu for restaurants",
        "WebAR menu India",
        "interactive 3D food preview",
        "AI food waste tracking hotel kitchen",
        "PlateSight",
    ],
    authors: [
        { name: "Aditya Raj", url: "https://adityaraj.platesight.in/" },
        { name: "Gandhaar Joshi", url: "https://gandhaar.platesight.in/" },
    ],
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
        title: "PlateSight | 3D & AR Menus and AI Food Waste Management",
        description:
            "Interactive 3D food previews and browser-based table AR menus for restaurants alongside AI food-waste analytics for hotels and commercial kitchens.",
        images: [
            {
                url: DEFAULT_OG_IMAGE_PATH,
                width: 1200,
                height: 630,
                alt: "PlateSight Hospitality Technology: 3D and AR Menus and AI Food Waste Analytics",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "PlateSight | 3D & AR Menus and AI Food Waste Management",
        description:
            "Interactive 3D food previews and browser AR menus for restaurants alongside AI food-waste analytics for hotels.",
        images: [DEFAULT_OG_IMAGE_PATH],
    },
    verification,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en-IN">
            <body
                className={cn(
                    plusJakarta.variable,
                    cormorant.variable,
                    "min-h-screen bg-[#F6F2EB] text-[#1C241E] font-sans antialiased flex flex-col overflow-x-clip relative"
                )}
            >
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#1F3026] focus:text-[#F6F2EB] focus:font-semibold focus:text-sm"
                >
                    Skip to main content
                </a>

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
