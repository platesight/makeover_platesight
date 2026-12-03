import { CreationProcessSection } from "@/components/sections/creation-process";
import { DiningExperienceSection } from "@/components/sections/dining-experience";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { RestaurantIntegrationSection } from "@/components/sections/restaurant-integration";
import { VideoJsonLd } from "@/components/seo/video-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "How 3D & AR Restaurant Menus Work",
    description:
        "See how PlateSight takes signature dishes from chef plating and multi-angle 3D capture to instant browser 3D and native iOS/Android table AR.",
    path: "/how-it-works",
    keywords: [
        "how 3D restaurant menus work",
        "QR code AR menu workflow",
        "restaurant dish 3D scanning process",
    ],
});

export default function HowItWorksPage() {
    return (
        <>
            <WebPageJsonLd
                name="How PlateSight 3D & AR Menus Work"
                description="Step-by-step overview of guest mobile 3D & AR access and PlateSight's five-stage dish capture workflow."
                path="/how-it-works"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "How it works", path: "/how-it-works" },
                ]}
            />
            <VideoJsonLd
                path="/how-it-works"
                name="PlateSight 3D and AR Dining Workflow"
                description="Guest scanning a table QR code, rotating the dish in 3D, and placing it at real table scale on mobile."
                contentPath="/videos/platesight-ar-menu-reel.mp4"
                thumbnailPath="/videos/posters/platesight-reel-poster.webp"
                duration="PT39S"
                uploadDate="2026-11-17"
                transcript="A restaurant guest scans a table QR code to open the PlateSight AR Menu directly in a mobile web browser without installing an app. The dish renders as an interactive 3D model so guests can inspect portion size and plating. Tapping View in AR places the true-to-scale 3D dish on the dining table using native device WebAR."
            />
            <HowItWorksSection />
            <DiningExperienceSection />
            <CreationProcessSection />
            <RestaurantIntegrationSection />
        </>
    );
}
