import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    BarChart3,
    Building2,
    Calculator,
    CalendarRange,
    ClipboardCheck,
    UtensilsCrossed,
} from "lucide-react";
import { FaqSection } from "@/components/seo/faq-accordion";
import type { FaqEntry } from "@/components/seo/faq-json-ld";
import { SectionMotion } from "@/lib/gsap-motion";

const ANALYTICS_PILLARS = [
    {
        icon: UtensilsCrossed,
        title: "Food item and category visibility",
        body: "Identify food items and waste categories across service operations so culinary teams see which dishes and prep streams drive avoidable leftovers.",
    },
    {
        icon: CalendarRange,
        title: "Meal period and event analytics",
        body: "Track waste trends separately across breakfast, lunch, dinner, room service, and banquets or weddings rather than burying losses inside monthly totals.",
    },
    {
        icon: Building2,
        title: "Property comparisons and cost clarity",
        body: "Compare kitchens and hotel properties side by side, estimate financial impact using verified food-cost data, and factor in guest counts or operational spreadsheets.",
    },
    {
        icon: BarChart3,
        title: "Planning and sustainability decisions",
        body: "Surface recurring operational patterns on consolidated dashboards to guide calmer batch preparation, replenishment timing, and sustainability reporting.",
    },
];

const COMPARISON_ROWS = [
    {
        dimension: "Daily capture effort",
        manual: "Requires stewards or chefs to stop, weigh bins by hand, and fill clipboards during busy clearing shifts.",
        platesight: "AI-assisted food item identification and structured waste recording designed to fit routine kitchen workflows.",
    },
    {
        dimension: "Dish and category detail",
        manual: "Often reduced to one combined wet-waste weight at the end of the shift.",
        platesight: "Tracks food waste item by item and category by category across meal periods and kitchen stations.",
    },
    {
        dimension: "Events, guest counts & properties",
        manual: "Hard to reconcile across multiple wedding events, hotel outlets, or sister properties.",
        platesight: "Supports event-wise, meal-period, and multi-property comparisons alongside guest-count context and historical spreadsheets.",
    },
    {
        dimension: "Food-cost and financial visibility",
        manual: "Leftover kilograms are rarely linked to recipe or procurement cost until month-end store audits.",
        platesight: "Estimates associated waste costs using your team's verified food-cost data for finance and F&B reviews.",
    },
    {
        dimension: "Honest operational boundaries",
        manual: "High risk of skipped entries, estimated weights, or abandoned logs after two weeks.",
        platesight: "Clear about identification limits on heavily mixed plate waste compared with separated buffet pans or single-item returns.",
    },
];

const RELATED_WASTE_GUIDES = [
    {
        href: "/guides/hotel-food-waste-management-india-guide",
        title: "Hotel Food-Waste Management Playbook",
        summary: "Operational steps for GMs, F&B directors, and executive chefs reviewing buffet overproduction.",
    },
    {
        href: "/guides/banquet-buffet-food-waste-reduction-india",
        title: "Banquet & Wedding Buffet Waste Control",
        summary: "Event-wise waste visibility and two-phase replenishment strategies for high-PAX gatherings.",
    },
    {
        href: "/guides/manual-waste-logs-vs-ai-food-waste-tracking",
        title: "Manual Waste Logs vs. AI Tracking",
        summary: "An objective comparison of kitchen clipboards and spreadsheets against structured waste analytics.",
    },
    {
        href: "/guides/hotel-food-cost-variance-and-waste-analytics",
        title: "Closing the Food-Cost Variance Gap",
        summary: "Connecting dish-level waste logs to verified ingredient cost and store variance reviews.",
    },
    {
        href: "/guides/running-a-30-day-hotel-kitchen-waste-pilot",
        title: "Running a 30-Day Kitchen Waste Pilot",
        summary: "Practical preparation checklist before launching structured waste monitoring in a hotel kitchen.",
    },
];

interface WasteManagementSectionProps {
    faqs: FaqEntry[];
}

export function WasteManagementSection({ faqs }: WasteManagementSectionProps) {
    return (
        <div className="bg-[#F6F2EB] text-[#1C241E]">
            {/* Primary Light Mineral Editorial Header */}
            <section className="pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div data-reveal="" className="lg:col-span-6 space-y-6">
                        <p className="text-sm font-medium text-[#8A612B]">
                            PlateSight Product 02: AI Waste Management
                        </p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.03] tracking-[-0.025em] text-[#1C241E] text-balance">
                            AI food waste management and analytics for hotels and commercial kitchens.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[50ch]">
                            Help hospitality teams identify wasted food items, record waste across meal periods, events, and hotel properties, and estimate financial impact using verified food-cost data.
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/contact?topic=ai-waste"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Request a product demonstration</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/tools/food-waste-calculator"
                                className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-medium inline-flex items-center gap-2 hover:bg-white transition-colors"
                            >
                                <Calculator className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                                <span>Food waste cost calculator</span>
                            </Link>
                            <Link
                                href="/ar-menu-for-restaurants"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Looking for guest 3D &amp; AR menus?
                            </Link>
                        </div>
                    </div>

                    <div
                        data-reveal-media=""
                        className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"
                    >
                        <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-sm">
                            <Image
                                data-parallax-media=""
                                src="/images/env/kitchen-brigade.webp"
                                alt="Culinary team reviewing prepared dishes along a commercial hotel kitchen counter"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                        <div className="relative aspect-[3/2] sm:aspect-[3/4] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-sm">
                            <Image
                                data-parallax-media=""
                                src="/images/env/commercial-kitchen-line.webp"
                                alt="Commercial stainless steel hotel kitchen pass and food service area"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover scale-[1.04]"
                            />
                        </div>
                    </div>
                </SectionMotion>
            </section>

            {/* Answer-First Definition & Operational Scope */}
            <section className="bg-[#ECE5D8] text-[#1C241E] py-16 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div className="lg:col-span-5 space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Direct answer</p>
                        <h2 className="font-serif font-medium text-[clamp(1.85rem,3.3vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E]">
                            What is an AI food waste management system?
                        </h2>
                        <p className="text-base text-[#1C241E] leading-relaxed font-medium">
                            An AI food waste management system helps hospitality businesses identify, record, and analyse food waste across kitchen operations. It provides clear visibility into frequently wasted food items, meal periods, events, hotel locations, and associated food costs where verified cost data is available.
                        </p>
                        <p className="text-sm text-[#4E564E] leading-relaxed">
                            Instead of relying on inconsistent paper logbooks, executive chefs, F&amp;B directors, finance controllers, and sustainability teams gain structured dashboards that support better preparation, replenishment, and cost planning decisions.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-3">
                            <Link
                                href="/contact?topic=pilot"
                                className="min-h-[44px] px-5 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Discuss a hospitality pilot</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {ANALYTICS_PILLARS.map((cap) => {
                            const Icon = cap.icon;
                            return (
                                <article
                                    key={cap.title}
                                    className="rounded-[24px] bg-[#F6F2EB] border border-[#1C241E]/10 p-6 space-y-3"
                                >
                                    <span className="h-10 w-10 rounded-xl bg-[#ECE5D8] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <h3 className="font-serif font-medium text-2xl text-[#1C241E]">
                                        {cap.title}
                                    </h3>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">{cap.body}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Cinema Video Walkthrough Band */}
            <section className="surface-cinema bg-[#18201B] text-[#F6F2EB] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-white/10">
                <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div
                        data-reveal-media=""
                        className="lg:col-span-7 rounded-[24px] bg-[#101612] border border-white/12 p-3 shadow-2xl"
                    >
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
                            <video
                                controls
                                playsInline
                                preload="none"
                                poster="/videos/posters/waste-management-poster.webp"
                                className="w-full h-full object-cover"
                                aria-label="PlateSight AI kitchen waste analytics workflow overview"
                            >
                                <source src="/videos/waste-management-walkthrough.mp4" type="video/mp4" />
                                <track
                                    kind="captions"
                                    src="/videos/waste-management-walkthrough.vtt"
                                    srcLang="en"
                                    label="English captions"
                                    default
                                />
                            </video>
                        </div>
                    </div>

                    <div data-reveal="" className="lg:col-span-5 space-y-6">
                        <p className="text-sm font-medium text-[#DFC295]">Explore food waste analytics</p>
                        <h2 className="font-serif font-medium text-[clamp(1.9rem,3.3vw,2.8rem)] leading-[1.08] tracking-[-0.02em] text-[#F6F2EB] text-balance">
                            Structured operational visibility across shifts, events, and properties.
                        </h2>
                        <p className="text-base text-[#C9C4BA] leading-relaxed">
                            Review dish-level waste quantities, compare breakfast, lunch, dinner, and banquet services, incorporate guest-count records and available spreadsheets, and highlight recurring hotspots in daily team briefings.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/tools/food-waste-calculator"
                                className="min-h-[44px] px-5 rounded-full bg-[#DFC295] text-[#18201B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EAD2AB] transition-colors"
                            >
                                <span>Estimate your kitchen waste cost</span>
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </SectionMotion>
            </section>

            {/* Structured Comparison Table */}
            <section className="bg-[#F6F2EB] text-[#1C241E] py-16 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#1C241E]/10">
                <div className="max-w-7xl mx-auto space-y-8">
                    <div className="max-w-3xl space-y-3">
                        <p className="text-sm font-medium text-[#8A612B]">Comparison</p>
                        <h2 className="font-serif font-medium text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E]">
                            Manual kitchen waste logs vs. PlateSight AI food waste analytics
                        </h2>
                        <p className="text-base text-[#4E564E] leading-relaxed">
                            How automated food-waste identification and consolidated analytics compare with paper logs and standalone monthly waste spreadsheets.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-[24px] border border-[#1C241E]/12 bg-[#ECE5D8]/50">
                        <table className="w-full text-left border-collapse min-w-[680px]">
                            <thead>
                                <tr className="border-b border-[#1C241E]/12 bg-[#ECE5D8]">
                                    <th className="py-4 px-5 text-sm font-semibold text-[#1C241E]">
                                        Operational dimension
                                    </th>
                                    <th className="py-4 px-5 text-sm font-semibold text-[#4E564E]">
                                        Manual logs &amp; clipboards
                                    </th>
                                    <th className="py-4 px-5 text-sm font-semibold text-[#1F3026]">
                                        PlateSight AI Waste Analytics
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#1C241E]/10 text-sm">
                                {COMPARISON_ROWS.map((row) => (
                                    <tr key={row.dimension} className="align-top">
                                        <th className="py-4 px-5 font-medium text-[#1C241E] w-1/4">
                                            {row.dimension}
                                        </th>
                                        <td className="py-4 px-5 text-[#4E564E] leading-relaxed w-[37.5%]">
                                            {row.manual}
                                        </td>
                                        <td className="py-4 px-5 text-[#1C241E] leading-relaxed w-[37.5%]">
                                            {row.platesight}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Operational Guides & Regional Deployment Links */}
            <section className="bg-[#ECE5D8] text-[#1C241E] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
                <div className="max-w-7xl mx-auto space-y-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="space-y-2 max-w-2xl">
                            <p className="text-sm font-medium text-[#8A612B]">Hospitality knowledge base</p>
                            <h2 className="font-serif font-medium text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E]">
                                Practical guides for hotel, banquet, and kitchen teams.
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                            <Link
                                href="/pune"
                                className="min-h-[40px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] inline-flex items-center hover:border-[#1C241E]/40 transition-colors"
                            >
                                Pune hospitality pilots
                            </Link>
                            <Link
                                href="/mumbai"
                                className="min-h-[40px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] inline-flex items-center hover:border-[#1C241E]/40 transition-colors"
                            >
                                Mumbai hotels &amp; banquets
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {RELATED_WASTE_GUIDES.map((g) => (
                            <Link
                                key={g.href}
                                href={g.href}
                                className="group rounded-[22px] bg-[#F6F2EB] border border-[#1C241E]/10 p-6 flex flex-col justify-between gap-4 hover:border-[#8A612B]/50 transition-colors"
                            >
                                <div className="space-y-2">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A612B]">
                                        <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Operational guide</span>
                                    </span>
                                    <h3 className="font-serif text-2xl font-medium text-[#1C241E] group-hover:text-[#8A612B] transition-colors">
                                        {g.title}
                                    </h3>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">{g.summary}</p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F3026]">
                                    <span>Read guide</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Visible Q&A Synced 1:1 with FaqJsonLd */}
            <FaqSection
                eyebrow="AI waste management FAQ"
                heading="Common questions from hotels, chefs, and finance teams"
                intro="Direct, verified answers explaining how PlateSight records, analyses, and supports kitchen food-waste decisions."
                items={faqs}
                tone="light"
            />
        </div>
    );
}
