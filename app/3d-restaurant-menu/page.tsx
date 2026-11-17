import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { WebPageJsonLd } from "@/components/seo/webpage-json-ld";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
    title: "3D Restaurant Menus",
    description:
        "Interactive 3D food previews built for restaurant websites and digital menus so guests can inspect plating and portions before ordering.",
    path: "/3d-restaurant-menu",
    keywords: [
        "3D restaurant menu",
        "interactive restaurant menu",
        "3D food showcase",
        "digital menu visualization",
    ],
});

const benefits = [
    "Show actual dish plating, bowl depth, and garnishes from every angle",
    "Runs directly in modern mobile and desktop web browsers",
    "Helps unfamiliar guests and groups order with confidence",
    "Compressed 3D assets prepared from your kitchen's dishes",
];

export default function ThreeDMenuPage() {
    return (
        <>
            <WebPageJsonLd
                name="3D Restaurant Menus"
                description="Interactive 3D food previews built for restaurant websites and digital menus."
                path="/3d-restaurant-menu"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "3D Restaurant Menus", path: "/3d-restaurant-menu" },
                ]}
            />
            <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
                <div className="max-w-7xl mx-auto space-y-14">
                    <div className="max-w-3xl space-y-5">
                        <p className="text-sm font-medium text-[#8A612B]">3D Restaurant Menus</p>
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Interactive 3D previews for your signature dishes.
                        </h1>
                        <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed">
                            Give guests a clear 360-degree view of your food right in their browser before they order.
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
                                        alt="Penne Pomodoro 3D dish model preview"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 560px"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="pt-4 px-2 flex items-center justify-between text-sm">
                                    <span className="text-[#1C241E] font-medium">
                                        Inspect Penne Pomodoro in live 3D
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                                </div>
                            </Link>
                        </div>

                        <div className="lg:col-span-6 space-y-6">
                            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C241E]">
                                Why restaurants show food in 3D
                            </h2>
                            <p className="text-base text-[#4E564E] leading-relaxed">
                                Written menu lines rarely show portion scale or plating detail. Interactive 3D models let guests rotate dishes naturally in the browser without downloading an app.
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
                                    <span>Try live 3D dishes</span>
                                    <ArrowUpRight className="h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="min-h-[46px] px-5 rounded-full border border-[#1C241E]/20 bg-white/60 text-[#1C241E] text-sm font-medium inline-flex items-center hover:bg-white transition-colors"
                                >
                                    Contact us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
