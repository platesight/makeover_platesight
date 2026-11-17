import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D & AR Menus for Restaurants in Mumbai",
    description:
        "Interactive 3D food previews, browser-based table AR menus, and kitchen waste tracking for restaurants and hotels across Mumbai.",
    path: "/mumbai",
    keywords: [
        "AR menu Mumbai",
        "3D restaurant menu Mumbai",
        "restaurant web development Mumbai",
        "digital menu Mumbai",
    ],
});

const solutions = [
    {
        title: "Interactive previews for dining rooms",
        description:
            "Help guests across Bandra, Juhu, Lower Parel, and South Mumbai inspect signature plates and desserts in 3D before ordering.",
    },
    {
        title: "Zero-app table AR",
        description:
            "Works directly from a table QR code or NFC stand inside Safari on iPhone and Chrome on Android with no separate download.",
    },
    {
        title: "3D food capture & optimization",
        description:
            "We handle dish capture, 3D cleanup, and mobile compression so models load cleanly across mobile data networks.",
    },
    {
        title: "AI kitchen waste tracking",
        description:
            "For hotel properties and large kitchens, our secondary computer-vision and weight-logging tool tracks post-service leftovers.",
    },
];

export default function MumbaiPage() {
    return (
        <>
            <WebPageJsonLd
                name="3D & AR Menus for Restaurants in Mumbai"
                description="Interactive 3D and AR restaurant menu experiences for hospitality venues in Mumbai."
                path="/mumbai"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Mumbai", path: "/mumbai" },
                ]}
            />
            <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="space-y-4">
                        <p className="text-sm font-medium text-[#8A612B]">Mumbai, Maharashtra</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04] tracking-[-0.02em] text-[#1C241E] text-balance">
                            3D and AR menus for Mumbai hospitality.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[58ch]">
                            We collaborate with Mumbai restaurants, cocktail bars, and hotel dining teams to present signature dishes clearly in browser 3D and table-side AR.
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

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/product"
                            className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                        >
                            <span>Explore the 3D menu studio</span>
                            <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/contact"
                            className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                        >
                            Schedule a Mumbai inquiry
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
