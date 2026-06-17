import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-background border-t border-border/60">
            <div className="container py-12 md:py-20">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="text-lg font-bold tracking-tight text-foreground hover:opacity-70 transition-opacity">
                            PlateSight
                        </Link>
                        <p className="text-sm leading-6 text-muted-foreground max-w-xs">
                            We build AR menus and immersive restaurant websites that make customers order more.
                        </p>
                        <div className="text-sm text-muted-foreground space-y-2">
                            <p>Pune &amp; Sambhaji Nagar, Maharashtra</p>
                            <div className="flex flex-col space-y-1.5 pt-1">
                                <a
                                    href="https://wa.me/918669483266"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-foreground transition-colors inline-flex items-center gap-2 min-h-[24px]"
                                >
                                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                                    +91 86694 83266 (WhatsApp)
                                </a>
                                <a
                                    href="https://wa.me/917020990988"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-foreground transition-colors inline-flex items-center gap-2 min-h-[24px]"
                                >
                                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                                    +91 70209 90988 (WhatsApp)
                                </a>
                            </div>
                            <p className="pt-1">
                                <a
                                    href="mailto:platesight@gmail.com"
                                    className="hover:text-foreground transition-colors min-h-[44px] inline-flex items-center"
                                >
                                    platesight@gmail.com
                                </a>
                            </p>
                        </div>
                    </div>
                    <div className="mt-12 md:mt-16 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 xl:col-span-2 xl:mt-0">
                        <div>
                            <h3 className="text-sm font-semibold leading-6 text-foreground">Services</h3>
                            <ul role="list" className="mt-4 md:mt-6 space-y-1 md:space-y-3">
                                <li>
                                    <Link href="/ar-menu-for-restaurants" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        AR Menus
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/3d-restaurant-menu" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        3D Visualization
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Web Dev
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/pricing" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Pricing
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold leading-6 text-foreground">Locations</h3>
                            <ul role="list" className="mt-4 md:mt-6 space-y-1 md:space-y-3">
                                <li>
                                    <Link href="/pune" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Pune
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/mumbai" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Mumbai
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold leading-6 text-foreground">Studio</h3>
                            <ul role="list" className="mt-4 md:mt-6 space-y-1 md:space-y-3">
                                <li>
                                    <Link href="/work" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Work
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/demo" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Live Demo
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        About
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold leading-6 text-foreground">Legal</h3>
                            <ul role="list" className="mt-4 md:mt-6 space-y-1 md:space-y-3">
                                <li>
                                    <Link href="/privacy" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Privacy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/terms" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Terms
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold leading-6 text-foreground">Resources</h3>
                            <ul role="list" className="mt-4 md:mt-6 space-y-1 md:space-y-3">
                                <li>
                                    <Link href="/guides" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Guides
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/contact" className="text-sm leading-6 text-muted-foreground hover:text-foreground active:text-foreground transition-colors min-h-[44px] inline-flex items-center">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-10 md:mt-16 border-t border-border/40 pt-6 md:pt-8">
                    <p className="text-xs leading-5 text-muted-foreground">
                        &copy; {new Date().getFullYear()} PlateSight. All rights reserved. | AR &amp; 3D Restaurant Menu Studio — Maharashtra, India.
                    </p>
                </div>
            </div>
        </footer>
    );
}
