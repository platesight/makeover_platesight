import Link from "next/link";
import { ArrowUpRight, QrCode, Smartphone, Utensils } from "lucide-react";
import { FaqSection } from "@/components/seo/faq-accordion";
import { FaqJsonLd, type FaqEntry } from "@/components/seo/faq-json-ld";
import { VideoJsonLd } from "@/components/seo/video-json-ld";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "AR Menu for Restaurants and Hotels",
    description:
        "Browser-based augmented reality restaurant menus using Apple Quick Look and Google Scene Viewer directly from a QR code or NFC stand, with no app download.",
    path: "/ar-menu-for-restaurants",
    keywords: [
        "AR menu for restaurants",
        "augmented reality food menu",
        "restaurant menu augmented reality",
        "QR code restaurant menu with 3D previews",
        "WebAR restaurant menu",
        "zero app AR menu",
    ],
    ogImageAlt: "PlateSight Interactive 3D and AR Menu for Restaurants",
});

const highlights = [
    {
        icon: QrCode,
        title: "QR and NFC table entry",
        description:
            "Guests scan a table QR code or tap an NFC stand where provided. Menus open straight inside Safari or Chrome without an app install.",
    },
    {
        icon: Smartphone,
        title: "iPhone and Android mobile support",
        description:
            "Compatible iPhones and iPads open native Apple AR Quick Look, while supported Android phones open Google Scene Viewer or WebXR, with browser 3D fallback everywhere.",
    },
    {
        icon: Utensils,
        title: "True-to-scale dish proportions",
        description:
            "Every dish is captured from real kitchen plating and calibrated to actual crockery dimensions so guests can judge portion size on their table.",
    },
];

const AR_COMPARISON = [
    {
        feature: "App installation required",
        pdfMenu: "No app required, often opens a static zoomed PDF",
        platesightAr: "No app required, opens interactive 3D and mobile AR directly in the browser",
    },
    {
        feature: "Portion and plating clarity",
        pdfMenu: "Limited to flat photos or text descriptions",
        platesightAr: "Full 360-degree 3D rotation plus real-world table scale on supported AR phones",
    },
    {
        feature: "QR and NFC table access",
        pdfMenu: "QR link to static page or document",
        platesightAr: "QR codes and optional NFC table stands launch the visual menu in seconds",
    },
    {
        feature: "Existing digital menu integration",
        pdfMenu: "Standalone file, hard to update cleanly",
        platesightAr: "Can link directly beside existing restaurant digital menus for signature dishes",
    },
];

const AR_FAQS: FaqEntry[] = [
    {
        question: "What is an augmented reality restaurant menu?",
        answer:
            "An augmented reality restaurant menu is an interactive digital menu that lets diners view 3D representations of real dishes on their smartphone screen and place them on their dining table at realistic physical scale using supported mobile cameras, directly from a web browser without installing a separate app.",
    },
    {
        question: "Can customers view dishes in real-world scale?",
        answer:
            "Yes. Each PlateSight dish is prepared using calibrated physical measurements from the restaurant's actual crockery and plating so supported iOS and Android devices display portions at true tabletop proportions.",
    },
    {
        question: "Do customers need to download an app?",
        answer:
            "No. Diners inspect dishes in 360-degree browser 3D right away and launch table AR natively through Apple AR Quick Look on iOS or Google Scene Viewer and WebXR on supported Android devices.",
    },
    {
        question: "How do QR codes and NFC work with AR menus?",
        answer:
            "Table tents or cards carry a standard QR code or optional NFC tag mapped to a fast web link. Scanning the code or tapping a phone opens the restaurant menu page immediately inside the mobile browser.",
    },
    {
        question: "Does the experience work on iPhones and Android phones?",
        answer:
            "Yes. Interactive 360-degree 3D dish previews run across modern iPhones, iPads, Android devices, and laptops, while native tabletop AR works on compatible iOS and Android smartphones.",
    },
    {
        question: "How does a 3D restaurant menu work if a device does not support AR?",
        answer:
            "Every guest still gets the full interactive 360-degree 3D viewer right inside the browser, so older phones or desktop visitors can rotate dishes, check textures, and inspect portion depth smoothly.",
    },
    {
        question: "How are restaurant dishes converted into 3D models?",
        answer:
            "PlateSight captures signature dishes freshly plated by your kitchen, prepares mobile-ready 3D assets, optimizes visual fidelity and load performance, and delivers shareable web and AR links.",
    },
    {
        question: "Can a 3D menu integrate with an existing digital menu?",
        answer:
            "Yes. Restaurants and hotels can embed PlateSight 3D and AR preview links directly on selected signature dishes within an existing digital menu or QR ordering page without replacing billing or POS software.",
    },
];

export default function ARMenuPage() {
    return (
        <>
            <WebPageJsonLd
                name="AR Menu for Restaurants and Hotels"
                description="Browser-based augmented reality restaurant menus using QR codes, NFC stands, and real-scale mobile dish previews."
                path="/ar-menu-for-restaurants"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "AR Menus", path: "/ar-menu-for-restaurants" },
                ]}
            />
            <VideoJsonLd
                path="/ar-menu-for-restaurants"
                name="PlateSight Table-Side AR Menu Experience"
                description="Guest scanning a table QR code, rotating a dish in browser 3D, and placing the dish on the table in native mobile AR."
                contentPath="/videos/platesight-ar-menu-reel.mp4"
                thumbnailPath="/videos/posters/platesight-reel-poster.webp"
                duration="PT39S"
                uploadDate="2026-11-17"
                transcript="A restaurant guest scans a table QR code to open the PlateSight AR Menu directly in a mobile web browser without installing an app. The dish renders as an interactive 3D model so guests can inspect portion size and plating. Tapping View in AR places the true-to-scale 3D dish on the dining table using native device WebAR."
            />
            <FaqJsonLd path="/ar-menu-for-restaurants" items={AR_FAQS} />

            <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="max-w-3xl space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">
                            PlateSight Product 01: Interactive 3D &amp; AR Menu
                        </p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Let restaurant guests place signature dishes on their table before ordering.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            Browser-based augmented reality menus and 360-degree 3D food previews accessible via QR codes or NFC stands, with zero app installation required.
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/product"
                                className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                            >
                                <span>Explore the interactive demo</span>
                                <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/contact?topic=3d-ar-menu"
                                className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/70 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                            >
                                Request a restaurant walkthrough
                            </Link>
                            <Link
                                href="/3d-restaurant-menu"
                                className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1C241E] hover:underline underline-offset-4"
                            >
                                Compare with browser 3D menus
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {highlights.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-7 space-y-3"
                                >
                                    <span className="h-10 w-10 rounded-xl bg-[#F6F2EB] border border-[#1C241E]/10 inline-flex items-center justify-center text-[#1F3026]">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <h2 className="font-serif text-2xl font-medium text-[#1C241E]">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm text-[#4E564E] leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Answer-First Definition & Comparison Table */}
                    <div className="rounded-[28px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 sm:p-10 space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-5 space-y-3">
                                <p className="text-sm font-medium text-[#8A612B]">Direct answer</p>
                                <h2 className="font-serif text-3xl font-medium text-[#1C241E] leading-[1.1]">
                                    What is an augmented reality restaurant menu?
                                </h2>
                                <p className="text-sm sm:text-base text-[#1C241E] leading-relaxed">
                                    An augmented reality restaurant menu transforms dishes into interactive 3D models that diners rotate in their mobile browser and view at actual tabletop proportions on supported phones. It helps restaurants, cafes, and luxury hotels show real plating and portion size before a guest orders.
                                </p>
                                <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold">
                                    <Link
                                        href="/how-it-works"
                                        className="min-h-[40px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                                    >
                                        <span>See how dish capture works</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                    </Link>
                                    <Link
                                        href="/for-restaurants"
                                        className="min-h-[40px] px-4 rounded-full bg-[#F6F2EB] border border-[#1C241E]/15 text-[#1C241E] inline-flex items-center gap-1.5 hover:border-[#1C241E]/40 transition-colors"
                                    >
                                        <span>Restaurant &amp; hotel solutions</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8A612B]" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-7 overflow-x-auto rounded-[20px] border border-[#1C241E]/12 bg-[#F6F2EB]">
                                <table className="w-full text-left border-collapse min-w-[520px]">
                                    <thead>
                                        <tr className="border-b border-[#1C241E]/12 bg-[#E5DDD0]/60">
                                            <th className="py-3.5 px-4 text-xs sm:text-sm font-semibold text-[#1C241E]">
                                                Criteria
                                            </th>
                                            <th className="py-3.5 px-4 text-xs sm:text-sm font-semibold text-[#4E564E]">
                                                Static PDF or text QR menu
                                            </th>
                                            <th className="py-3.5 px-4 text-xs sm:text-sm font-semibold text-[#1F3026]">
                                                PlateSight 3D &amp; AR Menu
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#1C241E]/10 text-xs sm:text-sm">
                                        {AR_COMPARISON.map((row) => (
                                            <tr key={row.feature} className="align-top">
                                                <th className="py-3.5 px-4 font-medium text-[#1C241E]">
                                                    {row.feature}
                                                </th>
                                                <td className="py-3.5 px-4 text-[#4E564E]">{row.pdfMenu}</td>
                                                <td className="py-3.5 px-4 text-[#1C241E]">{row.platesightAr}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="surface-cinema rounded-[28px] bg-[#18201B] text-[#F6F2EB] border border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7 space-y-5">
                            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#DFC295]">
                                Table demonstration
                            </p>
                            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F6F2EB]">
                                See a calibrated dish on a real dining table.
                            </h2>
                            <p className="text-base text-[#C9C4BA] leading-relaxed">
                                Watch how a diner scans a table card, inspects the 3D dish from every angle in the browser, and places it directly in AR without leaving the website.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/product"
                                    className="min-h-[46px] px-6 rounded-full bg-[#DFC295] text-[#18201B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EAD2AB] transition-colors"
                                >
                                    <span>Explore the interactive demo</span>
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/contact?topic=sample-menu"
                                    className="min-h-[46px] px-5 rounded-full border border-white/18 text-[#F6F2EB] text-sm font-medium inline-flex items-center hover:bg-white/[0.08] transition-colors"
                                >
                                    Discuss a sample menu
                                </Link>
                                <Link
                                    href="/pune"
                                    className="min-h-[46px] px-4 inline-flex items-center text-sm font-medium text-[#DFC295] hover:underline underline-offset-4"
                                >
                                    Pune on-site capture
                                </Link>
                                <Link
                                    href="/mumbai"
                                    className="min-h-[46px] px-4 inline-flex items-center text-sm font-medium text-[#DFC295] hover:underline underline-offset-4"
                                >
                                    Mumbai rollout
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="relative aspect-[9/16] max-w-[300px] mx-auto rounded-2xl overflow-hidden bg-black border border-white/10">
                                <video
                                    controls
                                    playsInline
                                    preload="none"
                                    poster="/videos/posters/platesight-reel-poster.webp"
                                    className="w-full h-full object-cover"
                                    aria-label="PlateSight AR menu walkthrough video"
                                >
                                    <source src="/videos/platesight-ar-menu-reel.mp4" type="video/mp4" />
                                    <track
                                        kind="captions"
                                        src="/videos/platesight-ar-menu-reel.vtt"
                                        srcLang="en"
                                        label="English"
                                        default
                                    />
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FaqSection
                eyebrow="3D & AR menu FAQ"
                heading="Answers for restaurants, cafes, and hotel dining teams"
                intro="Everything operators ask about browser 3D dish previews, tabletop AR compatibility, QR/NFC table stands, and digital menu integration."
                items={AR_FAQS}
                tone="travertine"
            />
        </>
    );
}
