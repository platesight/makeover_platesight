import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
    return (
        <section className="min-h-[70vh] pt-28 pb-20 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E] flex items-center">
            <div className="max-w-2xl mx-auto text-center space-y-6">
                <p className="text-sm font-medium text-[#8A612B]">404</p>
                <h1 className="font-serif font-medium text-4xl sm:text-5xl text-[#1C241E]">
                    Page not found.
                </h1>
                <p className="text-base text-[#4E564E] leading-relaxed">
                    The page you requested has moved or is no longer available. Explore our interactive 3D menu showcase or get in touch directly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Link
                        href="/"
                        className="min-h-[46px] px-6 rounded-full bg-[#1F3026] text-[#F6F2EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#2A3F32] transition-colors"
                    >
                        <span>Back to homepage</span>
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
        </section>
    );
}
