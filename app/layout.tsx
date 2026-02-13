import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/seo/json-ld";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

const SITE_URL = "https://platesight.in";
const SITE_NAME = "PlateSight";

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
        "AR Website",
        "3D Website",
        "Restaurant Website Maker",
        "Web Development India",
        "Affordable Website India",
        "AR Menu Website",
        "3D Food Visualization",
        "Cafe Website Design",
        "SEO for Restaurants",
        "Interactive Website India",
        "NextJS Web Agency",
        "Pune Website Developer",
        "Sambhaji Nagar Web Developer",
        "AR Website Pune",
        "Restaurant Website Pune",
        "augmented reality menu",
        "3D food menu",
        "restaurant technology",
        "AR Menu India",
        "3D Food Models",
        "Smart Restaurant Menu",
        "Contactless Menu",
        "PlateSight",
    ],
    authors: [{ name: "PlateSight", url: SITE_URL }],
    creator: "PlateSight",
    publisher: "PlateSight",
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
            "PlateSight builds affordable AR menus, 3D product visualization, and SEO-optimized websites for restaurants and local businesses in Pune, Sambhaji Nagar & across India.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "PlateSight — AR & 3D Website Development for Restaurants",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AR & 3D Website Development for Restaurants | PlateSight",
        description:
            "Affordable AR menus, 3D websites, and SEO-powered web development for restaurants and local businesses. By PlateSight.",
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
            <body className={cn(inter.variable, outfit.variable, playfair.variable, "min-h-screen bg-background font-sans antialiased flex flex-col overflow-x-hidden relative")}>
                {/* Global Purple Background */}
                <div className="fixed inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-glow/20 via-background to-background pointer-events-none" />

                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange={false}
                >
                    <JsonLd />
                    <Header />
                    <main className="flex-1 relative">{children}</main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
