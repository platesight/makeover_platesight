import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

const SITE_URL = "https://platesight.in";
const SITE_NAME = "Platesight";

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
        default: "Platesight — AR Menus & Premium Websites for Restaurants",
        template: "%s | Platesight",
    },
    description:
        "Platesight builds augmented-reality menus and high-performance websites for restaurants and food brands. 3D dish previews, lightning-fast pages, and real results.",
    keywords: [
        "AR menus",
        "augmented reality menu",
        "restaurant websites",
        "3D food menu",
        "restaurant technology",
        "food brand website",
        "3D visualization restaurant",
        "web development restaurant",
        "platesight",
        "AR menu India",
    ],
    authors: [{ name: "Platesight", url: SITE_URL }],
    creator: "Platesight",
    publisher: "Platesight",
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
        title: "Platesight — AR Menus & Premium Websites for Restaurants",
        description:
            "We build augmented-reality menus and high-performance websites for restaurants and food brands. 3D dish previews your customers can see before they order.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Platesight — AR Menus & Premium Websites",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Platesight — AR Menus & Premium Websites for Restaurants",
        description:
            "We build AR menus and high-performance websites for restaurants. 3D dish previews your customers can see before they order.",
        images: ["/og-image.png"],
    },
    icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon.ico",
        apple: "/favicon.ico",
    },
    alternates: {
        canonical: SITE_URL,
    },
    verification: {
        // Add your Google Search Console verification code here
        // google: "your-verification-code",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={cn(inter.variable, outfit.variable, playfair.variable, "min-h-screen bg-background font-sans antialiased flex flex-col overflow-x-hidden")}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange={false}
                >
                    <Header />
                    <main className="flex-1 relative">{children}</main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
