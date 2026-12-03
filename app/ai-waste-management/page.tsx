import { WasteManagementSection } from "@/components/sections/waste-management";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { VideoJsonLd } from "@/components/seo/video-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "AI Food Waste Management & Kitchen Analytics for Hotels",
    description:
        "Identify wasted dishes, track food waste across meal periods, events, and hotel properties, and estimate financial impact using verified food-cost data.",
    path: "/ai-waste-management",
    keywords: [
        "AI food waste management system",
        "food waste tracking for hotels",
        "hotel kitchen waste management",
        "commercial kitchen food waste analytics",
        "event-wise food waste analytics",
        "food item-wise waste analysis",
        "hotel food waste reporting",
        "hospitality waste management technology",
    ],
    ogImageAlt: "PlateSight AI Food Waste Management and Kitchen Analytics for Hotels",
});

const WASTE_FAQS: FaqEntry[] = [
    {
        question: "What is AI food waste management?",
        answer:
            "AI food waste management is an operational monitoring and analytics approach that helps hospitality teams identify discarded food items, record waste quantities, and understand patterns across dishes, meal periods, events, and hotel properties without relying solely on manual clipboards.",
    },
    {
        question: "How does AI food waste tracking work in hotels?",
        answer:
            "Cleared food or buffet returns are logged at kitchen checkpoints and organized by dish or waste category, meal period, and date. Authorized teams then review trends, high-waste items, and estimated cost impact in consolidated operational dashboards.",
    },
    {
        question: "What types of food waste can be monitored?",
        answer:
            "Hospitality kitchens can monitor service overproduction, unconsumed buffet chafers, banquet leftovers, kitchen prep trim categories, and separated plate returns depending on how waste is sorted at the checkpoint.",
    },
    {
        question: "Can food waste be analysed item by item?",
        answer:
            "Yes, when food items or clear dish categories are discarded separately, PlateSight tracks food waste item by item and category by category so culinary teams know whether recurring waste comes from staples, gravies, salads, or bakery items.",
    },
    {
        question: "Can hotels compare food waste across different properties?",
        answer:
            "Yes. Hospitality groups and multi-property teams can compare recorded waste trends, high-waste items, and meal-session performance across different hotels or kitchen outlets inside operational dashboards.",
    },
    {
        question: "Can food waste be tracked during weddings and large events?",
        answer:
            "Yes. PlateSight supports event-wise waste tracking so hotel and banquet teams can log post-function leftovers by event, compare consumption patterns against guest counts, and refine batch preparation for future functions.",
    },
    {
        question: "How can food waste analytics help executive chefs?",
        answer:
            "Executive chefs use item-level and meal-period breakdowns to spot chronic overproduction, adjust batch cooking sizes and chafer replenishment timing, refine buffet mixes, and reduce kitchen guesswork without reducing guest-facing presentation standards.",
    },
    {
        question: "How can food waste analytics help finance teams?",
        answer:
            "Finance controllers and hospitality management gain structured visibility into which dishes, meal periods, or events contribute most to avoidable waste, connecting operational leftovers with verified ingredient costs during F&B cost variance reviews.",
    },
    {
        question: "How is the estimated cost of wasted food calculated?",
        answer:
            "Estimated financial impact is calculated by pairing recorded waste quantities with verified food-cost benchmarks provided by the hotel or kitchen finance team, keeping estimates grounded in your property's actual procurement costs.",
    },
    {
        question: "Can guest counts be used in waste analysis?",
        answer:
            "Yes. Where reliable cover counts or banquet PAX figures are available, guest-count data can be incorporated alongside waste weights to examine indicators such as waste per guest across shifts or events.",
    },
    {
        question: "Can historical spreadsheet data be analysed?",
        answer:
            "Yes, where historical operational spreadsheets and meal or event records are available and compatible with the workflow, they can be incorporated for baseline reviews alongside ongoing tracking.",
    },
    {
        question: "What are the limitations of identifying food waste on mixed plates?",
        answer:
            "Heavily mixed plate scrapings where gravies, rice, and garnishes are blended together are harder to separate automatically into individual ingredients than separated buffet pans or single-dish returns, and are more reliably tracked at broader mixed-waste or category levels.",
    },
    {
        question: "How can food waste data improve kitchen planning?",
        answer:
            "By reviewing recurring dish and meal-period patterns across weeks and events, kitchens can align prep quantities with real attendance, stagger late-shift replenishment, and track sustainability progress calmly over time.",
    },
];

export default function AiWasteManagementPage() {
    return (
        <>
            <WebPageJsonLd
                name="PlateSight AI Food Waste Management and Kitchen Analytics"
                description="AI-assisted food-waste monitoring and operational analytics across food items, events, meal periods, and hotel properties."
                path="/ai-waste-management"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AI Waste Management", path: "/ai-waste-management" },
                ]}
            />
            <VideoJsonLd
                path="/ai-waste-management"
                name="PlateSight AI Kitchen Food Waste Analytics Walkthrough"
                description="Overview of PlateSight's four-step workflow covering capture, dish categorization, meal-period measurement, and operational kitchen review."
                contentPath="/videos/waste-management-walkthrough.mp4"
                thumbnailPath="/videos/posters/waste-management-poster.webp"
                duration="PT1M55S"
                uploadDate="2026-11-17"
                transcript="Step 1, Capture: cleared trays pass through a kitchen checkpoint without slowing down commercial clearing teams. Step 2, Identify: computer vision models help categorize uneaten food items left on the tray by dish category. Step 3, Measure: waste weights are logged alongside service session details and meal windows. Step 4, Review: kitchen managers inspect post-service summaries to adjust daily prep quantities calmly."
            />
            <FaqJsonLd path="/ai-waste-management" items={WASTE_FAQS} />
            <WasteManagementSection faqs={WASTE_FAQS} />
        </>
    );
}
