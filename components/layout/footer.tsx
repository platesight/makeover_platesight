import Link from "next/link";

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
                            AR &amp; 3D website development for restaurants, cafes, and local businesses.
                        </p>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p>Pune &amp; Sambhaji Nagar, India</p>
                            <a
                                href="https://wa.me/918669483266"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-foreground transition-colors inline-block min-h-[44px] flex items-center"
                            >
                                +91 8669483266 (WhatsApp)
                            </a>
                            <p>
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
                        &copy; {new Date().getFullYear()} PlateSight. All rights reserved. | AR &amp; 3D Website Development Studio — Pune, India.
                    </p>
                </div>
            </div>
        </footer>
    );
}
