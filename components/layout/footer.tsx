import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL, FOUNDERS, SOCIAL_PROFILES } from "@/lib/seo/site";

export function Footer() {
    return (
        <footer className="surface-cinema bg-[#18201B] border-t border-white/10 text-[#F6F2EB]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                    {/* Brand & Direct Contact */}
                    <div className="lg:col-span-5 space-y-4">
                        <Logo href="/" tone="light" />
                        <p className="text-sm text-[#C9C4BA] leading-relaxed max-w-sm">
                            Browser-based 3D dish previews, mobile AR menus, 3D food capture, and AI-assisted kitchen food-waste tracking. Built in Pune, India.
                        </p>
                        <div className="pt-1 flex flex-col gap-1 text-sm text-[#C9C4BA]">
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="min-h-[44px] inline-flex items-center hover:text-[#DFC295] transition-colors w-fit"
                            >
                                {CONTACT_EMAIL}
                            </a>
                            <a
                                href={CONTACT_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[44px] inline-flex items-center hover:text-[#DFC295] transition-colors w-fit"
                            >
                                +91 8669483266 (WhatsApp)
                            </a>
                        </div>
                    </div>

                    {/* Balanced Multi-Page Footer Columns */}
                    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
                        <nav aria-label="Product links">
                            <h3 className="text-sm font-semibold text-[#F6F2EB] mb-3">Platform</h3>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        href="/product"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Interactive 3D &amp; AR Menu
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/how-it-works"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        How it works
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/for-restaurants"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        For restaurants
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/ai-waste-management"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        AI Waste Management
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        <nav aria-label="Explore links">
                            <h3 className="text-sm font-semibold text-[#F6F2EB] mb-3">Resources</h3>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        href="/3d-restaurant-menu"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        3D Menus
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/ar-menu-for-restaurants"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        AR Menus
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/tools/food-waste-calculator"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Waste Cost Calculator
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/guides"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Hospitality Guides
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/pune"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Restaurants in Pune
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/mumbai"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Restaurants in Mumbai
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        <nav aria-label="Company and legal links">
                            <h3 className="text-sm font-semibold text-[#F6F2EB] mb-3">Company</h3>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        href="/about"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        About &amp; Founders
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/contact"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Contact us
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href={SOCIAL_PROFILES[0]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Instagram
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={SOCIAL_PROFILES[1]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        LinkedIn
                                    </a>
                                </li>
                                <li>
                                    <Link
                                        href="/privacy"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/terms"
                                        className="min-h-[44px] inline-flex items-center text-sm text-[#C9C4BA] hover:text-[#DFC295] transition-colors"
                                    >
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C9C4BA]">
                    <p>
                        &copy; {new Date().getFullYear()} PlateSight. Co-founded by{" "}
                        <a
                            href={FOUNDERS[0].profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F6F2EB] hover:text-[#DFC295] underline underline-offset-4"
                        >
                            Aditya Raj
                        </a>{" "}
                        and{" "}
                        <a
                            href={FOUNDERS[1].profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F6F2EB] hover:text-[#DFC295] underline underline-offset-4"
                        >
                            Gandhaar Joshi
                        </a>
                        .
                    </p>
                    <p>Pune, Maharashtra, India</p>
                </div>
            </div>
        </footer>
    );
}
