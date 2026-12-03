import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { FaqSection } from "@/components/seo/faq-accordion";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D Restaurant Menus and Visual Food Presentation",
    description:
        "Interactive 3D food previews built for restaurant, cafe, and hotel digital menus so guests can rotate dishes and inspect portions before ordering.",
    path: "/3d-restaurant-menu",
    keywords: [
        "3D restaurant menu",
        "interactive 3D food menu",
        "3D food visualisation",
        "3D menu solutions for hotels",
        "virtual food menu",
        "restaurant digital menu experience",
    ],
    ogImageAlt: "PlateSight Interactive 3D Restaurant Menus and Dish Visualization",
});

const benefits = [
    "Show real dish plating, bowl depth, and garnishes from every angle before ordering",
    "Runs directly inside modern mobile and desktop web browsers with zero app install",
    "Connects smoothly to optional QR codes, NFC table cards, or existing digital menus",
    "Prepared from your kitchen's actual plated dishes and calibrated crockery proportions",
];

const THREE_D_FAQS: FaqEntry[] = [
    {
        question: "How does a 3D restaurant menu work?",
        answer:
            "A 3D restaurant menu presents real plated dishes as interactive web-ready 3D models. Guests tap a link from a QR code, NFC card, or online menu to rotate the dish 360 degrees in their browser and check portion proportions before ordering.",
    },
    {
        question: "How does PlateSight create 3D dish models for restaurants?",
        answer:
            "PlateSight captures freshly plated dishes directly from your kitchen, prepares clean 3D representations calibrated to real plate dimensions, and delivers lightweight mobile-ready assets tailored for fast loading.",
    },
    {
        question: "Can a 3D restaurant menu work alongside an existing digital menu or POS?",
        answer:
            "Yes. Properties can link interactive 3D views next to selected signature dishes inside their existing web menu without changing billing, POS, or kitchen order ticket software.",
    },
    {
        question: "Does a 3D menu work on both mobile and desktop browsers?",
        answer:
            "Yes. Diners exploring your menu at home on a laptop or at a dining table on iPhone or Android can inspect every featured dish in interactive 3D directly inside Safari or Chrome.",
    },
];

export default function ThreeDMenuPage() {
    return (
        <>
            <WebPageJsonLd
                name="3D Restaurant Menus and Visual Food Presentation"
                description="Interactive 3D food previews built for restaurant websites, cafes, and hotel digital menus."
                path="/3d-restaurant-menu"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "3D Restaurant Menus", path: "/3d-restaurant-menu" },
                ]}
            />
            <FaqJsonLd path="/3d-restaurant-menu" items={THREE_D_FAQS} />

            <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-7xl mx-auto space-y-14">
                    <div className="max-w-3xl space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">
                            PlateSight Product 01: Interactive 3D Food Visualization
                        </p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Interactive 3D menu previews for your signature dishes.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            Give restaurant, cafe, and hotel guests a clear 360-degree view of plating, textures, and portions directly inside their browser before they order.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        <div className="lg:col-span-6">
                            <Link
                                href="/product?dish=penne-pomodoro"
                                className="group block rounded-[28px] bg-[#ECE5D8] border border-[#1C241E]/12 p-4 hover:border-[#8A612B]/50 transition-colors"
                            >
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5DDD0]">
                                    <Image
                                        src="/images/dishes/pasta-pomodoro.webp"
                                        alt="Penne Pomodoro interactive 3D dish model preview for restaurant menus"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 560px"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="pt-4 px-2 flex items-center justify-between text-sm">
                                    <span className="text-[#1C241E] font-medium">
                                        Explore the interactive demo: Penne Pomodoro in 3D
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                                </div>
                            </Link>
                        </div>

                        <div className="lg:col-span-6 space-y-6">
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-[#8A612B]">Direct answer</p>
                                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C241E]">
                                    How does a 3D restaurant menu help diners decide?
                                </h2>
                            </div>
                            <p className="text-base text-[#4E564E] leading-relaxed">
                                Written menu descriptions rarely convey portion depth, garnish height, or platter sharing size. Interactive 3D models allow diners to rotate actual restaurant dishes in the browser with no app required, and launch tabletop AR on supported devices.
                            </p>
                            <ul className="space-y-3">
                                {benefits.map((benefit) => (
                                    <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-[#1C241E]">
                                        <Check className="h-4 w-4 text-[#8A612B] shrink-0 mt-1" aria-hidden="true" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-2 flex flex-wrap gap-3">
                                <Link
                                    href="/product"
                                    className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                                >
                                    <span>Explore the interactive demo</span>
                                    <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/ar-menu-for-restaurants"
                                    className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                >
                                    Explore AR tabletop menus
                                </Link>
                                <Link
                                    href="/contact?topic=sample-menu"
                                    className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                >
                                    Discuss a sample menu
                                </Link>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-[#4E564E]">
                                <Link href="/how-it-works" className="hover:text-[#1C241E] underline underline-offset-4">
                                    5-stage dish capture workflow
                                </Link>
                                <Link href="/for-restaurants" className="hover:text-[#1C241E] underline underline-offset-4">
                                    Restaurant &amp; hotel deployment
                                </Link>
                                <Link href="/guides/ar-menu-benefits-for-restaurants" className="hover:text-[#1C241E] underline underline-offset-4">
                                    Guide: AR &amp; 3D menu benefits
                                </Link>
                                <Link href="/guides/qr-menu-vs-ar-menu" className="hover:text-[#1C241E] underline underline-offset-4">
                                    Guide: QR vs. AR menus
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FaqSection
                eyebrow="3D menu FAQ"
                heading="Common questions about interactive 3D menus"
                items={THREE_D_FAQS}
                tone="travertine"
            />
        </>
    );
}
