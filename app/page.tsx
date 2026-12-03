import { Hero } from "@/components/sections/hero";
import { HomeChapters } from "@/components/sections/home-chapters";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { ModelJsonLd } from "@/components/seo/model-json-ld";
import { VideoJsonLd } from "@/components/seo/video-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { DISH_CATALOG } from "@/lib/dishes";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "PlateSight | 3D & AR Menus and Kitchen AI Analytics",
    absoluteTitle: "PlateSight | 3D & AR Menus and AI Food Waste Management",
    description:
        "PlateSight builds interactive 3D and AR restaurant menus for guests and AI-assisted food-waste management and analytics for hotels and commercial kitchens.",
    path: "/",
    keywords: [
        "3D restaurant menu",
        "AR menu for restaurants",
        "augmented reality food menu",
        "AI food waste management system",
        "food waste tracking for hotels",
        "PlateSight Pune India",
    ],
    ogImageAlt: "PlateSight Hospitality Technology: 3D and AR Menus and AI Food Waste Management",
});

const HOME_FAQS: FaqEntry[] = [
    {
        question: "What are PlateSight's two hospitality technology products?",
        answer:
            "PlateSight offers two distinct products: Interactive 3D and AR Menus that let restaurant, cafe, and hotel guests inspect dishes in 360-degree 3D and tabletop augmented reality, and an AI Waste Management system that helps hotels and commercial kitchens record, analyse, and reduce food waste.",
    },
    {
        question: "Do restaurant guests need to install an app to view 3D and AR menus?",
        answer:
            "No. Guests open 3D dish previews directly in their mobile or desktop browser via QR code or NFC stand, and launch native tabletop AR through Apple AR Quick Look on iOS and Google Scene Viewer or WebXR on supported Android devices.",
    },
    {
        question: "How does PlateSight help hotels manage kitchen food waste?",
        answer:
            "PlateSight helps hotel general managers, executive chefs, banquet teams, and finance controllers identify wasted dishes and categories, compare meal periods, events, and properties, estimate cost impact from verified food-cost data, and review dashboards alongside guest counts or historical spreadsheets.",
    },
];

export default function Home() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight | 3D & AR Menus and AI Food Waste Management"
                description="Interactive 3D and AR menus for restaurant guests alongside AI food-waste monitoring and analytics for hotels and commercial kitchens."
                path="/"
                breadcrumbs={[{ name: "Home", path: "/" }]}
            />
            <ModelJsonLd dishes={DISH_CATALOG} path="/" />
            <VideoJsonLd
                path="/"
                name="PlateSight Interactive 3D and AR Dining Table Walkthrough"
                description="Guest scanning a table QR code to inspect a dish in 360-degree browser 3D and place it on the table in mobile augmented reality."
                contentPath="/videos/platesight-ar-menu-reel.mp4"
                thumbnailPath="/videos/posters/platesight-reel-poster.webp"
                duration="PT39S"
                uploadDate="2026-11-17"
                transcript="A restaurant guest scans a table QR code to open the PlateSight AR Menu directly in a mobile web browser without installing an app. The dish renders as an interactive 3D model so guests can inspect portion size and plating. Tapping View in AR places the true-to-scale 3D dish on the dining table using native device WebAR."
            />
            <FaqJsonLd path="/" items={HOME_FAQS} />

            <Hero />
            <HomeChapters faqs={HOME_FAQS} />
        </>
    );
}
