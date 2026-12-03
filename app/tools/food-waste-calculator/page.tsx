import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FaqSection } from "@/components/seo/faq-accordion";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { FoodWasteCalculator } from "@/components/tools/food-waste-calculator";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "Food Waste Cost Calculator for Hotels and Restaurants",
    description:
        "Estimate monthly and annual kitchen food-waste weight and financial cost exposure from guest covers, assumed grams per guest, and verified food cost per kg.",
    path: "/tools/food-waste-calculator",
    keywords: [
        "food waste cost calculator",
        "hotel food waste calculator",
        "restaurant food waste cost estimator",
        "food waste per guest calculator",
        "buffet food waste cost INR USD",
    ],
    ogImageAlt: "PlateSight Food Waste and Cost Calculator for Hotels and Restaurants",
});

const CALCULATOR_FAQS: FaqEntry[] = [
    {
        question: "How is estimated food waste cost calculated in this tool?",
        answer:
            "The calculator multiplies daily guest covers by assumed waste grams per cover to derive daily waste in kilograms, then multiplies across monthly service days and your entered food procurement cost per kilogram.",
    },
    {
        question: "Is calculator output the same as measured kitchen waste data?",
        answer:
            "No. Calculator figures are planning estimates built from your assumptions. Actual waste measurement requires item-level and meal-period logging across real kitchen clearing or prep shifts, since different dishes carry very different ingredient costs.",
    },
    {
        question: "How can hotels get verified dish-level food cost analytics?",
        answer:
            "Hospitality teams pair PlateSight AI food-waste identification and operational tracking with verified property food-cost data to understand which specific menu items, events, and meal periods drive real financial impact.",
    },
];

export default function FoodWasteCalculatorPage() {
    return (
        <>
            <WebPageJsonLd
                name="Food Waste Cost Calculator for Hotels and Restaurants"
                description="Interactive planning estimator to approximate monthly food waste kilograms and cost exposure in INR or USD."
                path="/tools/food-waste-calculator"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AI Waste Management", path: "/ai-waste-management" },
                    { name: "Food Waste Calculator", path: "/tools/food-waste-calculator" },
                ]}
            />
            <FaqJsonLd path="/tools/food-waste-calculator" items={CALCULATOR_FAQS} />

            <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-7xl mx-auto space-y-10">
                    <div className="space-y-4 max-w-3xl">
                        <Link
                            href="/ai-waste-management"
                            className="inline-flex items-center gap-2 text-sm font-medium text-[#8A612B] hover:underline underline-offset-4"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            <span>Back to AI Waste Management</span>
                        </Link>
                        <h1 className="font-serif font-medium text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Food waste and cost impact calculator for hotels and kitchens.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            Use your daily cover count and procurement cost per kilogram to see how recurring kitchen leftovers translate into monthly and annual food-cost exposure. All formulas and assumptions stay transparent below.
                        </p>
                    </div>

                    <FoodWasteCalculator />
                </div>
            </section>

            <FaqSection
                eyebrow="Calculator methodology"
                heading="Understanding estimates vs. measured kitchen analytics"
                items={CALCULATOR_FAQS}
                tone="travertine"
            />
        </>
    );
}
