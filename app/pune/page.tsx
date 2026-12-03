import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/seo/faq-accordion";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D & AR Menus and Kitchen Waste Analytics in Pune",
    description:
        "Headquartered in Pune, PlateSight offers on-site 3D and AR restaurant menu capture plus AI food-waste analytics for Pune hotels and banquet kitchens.",
    path: "/pune",
    keywords: [
        "AR menu Pune",
        "3D restaurant menu Pune",
        "hotel food waste tracking Pune",
        "AI kitchen waste management Pune",
        "restaurant digital menu Koregaon Park Baner",
        "PlateSight Pune",
    ],
    ogImageAlt: "PlateSight Pune: 3D and AR Menus and AI Hotel Waste Analytics",
});

const solutions = [
    {
        title: "On-site dish capture across Pune dining hubs",
        description:
            "Our Pune team works directly with cafes, patisseries, cocktail bars, and restaurants across Koregaon Park, Kalyani Nagar, Baner, Balewadi, and Viman Nagar to capture freshly plated dishes cleanly.",
    },
    {
        title: "Zero-app 3D and tabletop AR menus",
        description:
            "Guests scan a table QR code or tap an optional NFC stand to rotate dishes in 360-degree browser 3D and launch real-scale AR on supported iPhones and Android phones.",
    },
    {
        title: "AI food-waste analytics for Pune hotels and IT corridors",
        description:
            "Hotels and corporate banquet venues in Viman Nagar, Kharadi, Hinjawadi, Wakad, and Magarpatta use PlateSight to identify high-waste dishes, track meal-period trends, and review verified food-cost impact.",
    },
    {
        title: "30-day Pune pilot onboarding and dashboards",
        description:
            "With direct headquarters support in Pune, culinary and finance teams can organize item-wise waste patterns, event leftovers, guest counts, and available operational spreadsheets.",
    },
];

const PUNE_FAQS: FaqEntry[] = [
    {
        question: "Does PlateSight capture 3D restaurant dishes on-site in Pune?",
        answer:
            "Yes. PlateSight is headquartered in Pune, Maharashtra, and collaborates directly with cafes, bakeries, fine dining venues, and hotels across Koregaon Park, Kalyani Nagar, Baner, Balewadi, and Viman Nagar to capture signature dishes on location.",
    },
    {
        question: "Can hotels and banquet halls in Kharadi or Hinjawadi pilot AI waste management?",
        answer:
            "Yes. Hotel general managers, executive chefs, and banquet teams across Pune IT and convention corridors including Viman Nagar, Kharadi, Hinjawadi, Wakad, and Magarpatta can discuss a structured kitchen waste analytics pilot directly with our Pune team.",
    },
    {
        question: "Do Pune diners need an app to open a PlateSight AR menu?",
        answer:
            "No. Dining guests scan a table QR code or tap an NFC card to inspect dishes directly inside Safari or Chrome without installing an app.",
    },
];

export default function PunePage() {
    return (
        <>
            <WebPageJsonLd
                name="3D & AR Menus and AI Kitchen Waste Analytics in Pune"
                description="PlateSight builds interactive 3D and AR restaurant menus and AI food-waste analytics from its headquarters in Pune, Maharashtra."
                path="/pune"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Pune", path: "/pune" },
                ]}
            />
            <FaqJsonLd path="/pune" items={PUNE_FAQS} />

            <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Pune, Maharashtra (Headquarters)</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-[#1C241E] text-balance">
                            3D restaurant menus and hotel waste analytics built in Pune.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[60ch]">
                            Headquartered in Pune, PlateSight supports two hospitality needs across the city: interactive 3D and AR menus for cafes and dining rooms, and AI-assisted food-waste analytics for hotels, buffets, and banquet kitchens.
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
                            href="/contact?topic=pune"
                            className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                        >
                            Book a Pune walkthrough
                        </Link>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-medium text-[#4E564E]">
                        <Link href="/product" className="hover:text-[#1C241E] underline underline-offset-4">
                            Try live 3D menu studio
                        </Link>
                        <Link href="/tools/food-waste-calculator" className="hover:text-[#1C241E] underline underline-offset-4">
                            Food waste cost calculator
                        </Link>
                        <Link href="/guides/local-seo-for-restaurants-india" className="hover:text-[#1C241E] underline underline-offset-4">
                            Local SEO guide for Indian hospitality
                        </Link>
                        <Link href="/mumbai" className="hover:text-[#1C241E] underline underline-offset-4">
                            PlateSight in Mumbai
                        </Link>
                    </div>
                </div>
            </section>

            <FaqSection
                eyebrow="Pune FAQ"
                heading="Frequently asked questions from Pune hospitality teams"
                items={PUNE_FAQS}
                tone="travertine"
            />
        </>
    );
}
