import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-background border-t border-border/60">
            <div className="container py-16 md:py-20">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="text-lg font-bold tracking-tight text-foreground hover:opacity-70 transition-opacity">
                            Platesight
                        </Link>
                        <p className="text-sm leading-6 text-muted-foreground max-w-xs">
                            AR-first digital studio for restaurants and food brands.
                        </p>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-foreground">Services</h3>
                                <ul role="list" className="mt-6 space-y-3">
                                    <li>
                                        <Link href="/services" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            AR Menus
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            Web Development
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            SEO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            3D Visualization
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-foreground">Studio</h3>
                                <ul role="list" className="mt-6 space-y-3">
                                    <li>
                                        <Link href="/work" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            Work
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/about" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            About
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/contact" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                            Contact
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold leading-6 text-foreground">Legal</h3>
                            <ul role="list" className="mt-6 space-y-3">
                                <li>
                                    <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors">
                                        Terms of Service
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-border/40 pt-8">
                    <p className="text-xs leading-5 text-muted-foreground">
                        &copy; {new Date().getFullYear()} Platesight. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
