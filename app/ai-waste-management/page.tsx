import { WasteManagementSection } from "@/components/sections/waste-management";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "AI Kitchen Food-Waste Tracking",
    description:
        "PlateSight's computer-vision and weight-logging system for commercial hotel kitchens to review food waste by dish and meal session.",
    path: "/ai-waste-management",
    keywords: [
        "AI food waste tracking hotel kitchen",
        "kitchen computer vision waste management",
        "hospitality food waste India",
    ],
});

export default function AiWasteManagementPage() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight AI Kitchen Food-Waste Tracking"
                description="Computer vision and weight logging at hotel clearing checkpoints to review dish-level leftovers and meal-session patterns."
                path="/ai-waste-management"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AI waste management", path: "/ai-waste-management" },
                ]}
            />
            <WasteManagementSection />
        </>
    );
}
