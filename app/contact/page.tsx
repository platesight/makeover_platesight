import { ContactForm } from "@/components/sections/contact-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact | Platesight",
    description: "Tell us about your restaurant. We'll show you how AR menus and a high-performance website can increase orders.",
};

export default function ContactPage() {
    return (
        <>
            <ContactForm />
        </>
    );
}
