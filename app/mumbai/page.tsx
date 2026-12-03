import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/seo/faq-accordion";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D & AR Menus and Hotel Waste Analytics in Mumbai",
    description:
        "PlateSight serves Mumbai and MMR restaurants with on-site 3D and AR menu capture plus AI food-waste analytics for hotels and banquet kitchens.",
    path: "/mumbai",
    keywords: [
        "AR menu Mumbai",
        "3D restaurant menu Mumbai",
        "hotel food waste management Mumbai",
        "wedding banquet waste tracking Mumbai Navi Mumbai",
        "digital menu BKC Bandra Lower Parel",
    ],
    ogImageAlt: "PlateSight Mumbai: 3D and AR Menus and Hotel Food Waste Analytics",
});

const solutions = [
    {
        title: "Interactive previews for flagship Mumbai dining rooms",
        description:
            "Help guests across Bandra, BKC, Lower Parel, Worli, Juhu, and South Mumbai inspect plated textures, desserts, and sharing platters in 3D before ordering.",
    },
    {
        title: "App-free mobile QR and NFC menus",
        description:
            "Table QR codes and optional NFC stands open cleanly inside Safari and Chrome on iPhone and Android without forcing diners to download an app.",
    },
    {
        title: "AI food-waste analytics for airport, business & convention hotels",
        description:
            "Commercial hotel kitchens and event teams across Andheri, BKC, Powai, Juhu, Navi Mumbai, and Thane gain item-wise, meal-period, and event-wise waste visibility.",
    },
    {
        title: "Banquet and multi-outlet food-cost intelligence",
        description:
            "Compare hotel outlets or banquet functions, factor in guest counts and historical spreadsheets, and estimate associated food costs using verified cost data.",
    },
];

const MUMBAI_FAQS: FaqEntry[] = [
    {
        question: "How does PlateSight work with restaurants and hotels in Mumbai?",
        answer:
            "PlateSight schedules on-site capture and local deployment walkthroughs across Mumbai and MMR including Bandra, BKC, Lower Parel, Worli, Andheri, Powai, Juhu, Navi Mumbai, and Thane while operating from our nearby headquarters in Pune.",
    },
    {
        question: "Are 3D and AR menus practical for busy Mumbai cellular networks?",
        answer:
            "Yes. PlateSight prepares lightweight mobile-ready 3D dish models and progressive browser delivery so diners on crowded restaurant Wi-Fi or mobile data can inspect dishes cleanly.",
    },
    {
        question: "Can Mumbai convention hotels and wedding venues use PlateSight for banquet food waste?",
        answer:
            "Yes. PlateSight helps banquet, F&B, executive chef, and finance teams track leftovers event by event, compare consumption against guest counts, and spot recurring overproduction patterns.",
    },
];

export default function MumbaiPage() {
    return (
        <>
            <WebPageJsonLd
                name="3D & AR Menus and AI Kitchen Waste Analytics in Mumbai"
                description="Interactive 3D and AR restaurant menus alongside AI food-waste analytics for hotels and banquets across Mumbai and MMR."
                path="/mumbai"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Mumbai", path: "/mumbai" },
                ]}
            />
            <FaqJsonLd path="/mumbai" items={MUMBAI_FAQS} />

            <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Mumbai &amp; MMR, Maharashtra</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-[#1C241E] text-balance">
                            3D restaurant menus and hotel waste analytics for Mumbai hospitality.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[60ch]">
                            We collaborate with Mumbai restaurants, cocktail bars, hotel dining rooms, and banquet kitchens across Bandra, BKC, Lower Parel, Andheri, Powai, Navi Mumbai, and Thane on visual 3D/AR menus and back-of-house waste analytics.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {solutions.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 space-y-2"
                            >
                                <h2 className="font-serif text-2xl font-medium text-[#1C241E]">
                                    {item.title}
                                </h2>
                                <p className="text-sm text-[#4E564E] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/ar-menu-for-restaurants"
                            className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                        >
                            <span>Explore 3D &amp; AR Menus</span>
                            <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/ai-waste-management"
                            className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-semibold inline-flex items-center gap-2 hover:bg-white transition-colors"
                        >
                            <span>Explore AI Waste Management</span>
                            <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/contact?topic=mumbai"
                            className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                        >
                            Schedule a Mumbai inquiry
                        </Link>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-medium text-[#4E564E]">
                        <Link href="/product" className="hover:text-[#1C241E] underline underline-offset-4">
                            Try live 3D menu studio
                        </Link>
                        <Link href="/tools/food-waste-calculator" className="hover:text-[#1C241E] underline underline-offset-4">
                            Food waste cost calculator
                        </Link>
                        <Link href="/guides/banquet-buffet-food-waste-reduction-india" className="hover:text-[#1C241E] underline underline-offset-4">
                            Banquet waste reduction guide
                        </Link>
                        <Link href="/pune" className="hover:text-[#1C241E] underline underline-offset-4">
                            PlateSight in Pune (HQ)
                        </Link>
                    </div>
                </div>
            </section>

            <FaqSection
                eyebrow="Mumbai FAQ"
                heading="Frequently asked questions from Mumbai restaurants and hotels"
                items={MUMBAI_FAQS}
                tone="travertine"
            />
        </>
    );
}
