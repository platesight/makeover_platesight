import { ContactForm } from "@/components/sections/contact-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Tell us about your restaurant. We'll show you how AR menus and a high-performance website can increase orders. No commitment, no sales pitch.",
    openGraph: {
        title: "Contact | Platesight",
        description: "Tell us about your restaurant. We'll show you how AR menus and a high-performance website can increase orders.",
        url: "/contact",
    },
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <>
            <ContactForm />
        </>
    );
}
