"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionMotion } from "@/lib/gsap-motion";
import { CONTACT_EMAIL, CONTACT_WHATSAPP_NUMBER, CONTACT_WHATSAPP_URL } from "@/lib/seo/site";
import { cn } from "@/lib/utils";

const interestOptions = [
    "AR Menu",
    "3D Menu",
    "AI Waste Management",
    "Other",
] as const;

interface FormErrors {
    name?: string;
    email?: string;
    business?: string;
}

export function ContactForm({ standalone = false }: { standalone?: boolean }) {
    const [name, setName] = useState("");
    const [business, setBusiness] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [interests, setInterests] = useState<string[]>([]);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

    const nameRef = useRef<HTMLInputElement>(null);
    const businessRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    const toggleInterest = (option: string) => {
        setInterests((prev) =>
            prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
        );
    };

    const validate = (): FormErrors => {
        const next: FormErrors = {};
        if (!name.trim()) next.name = "Please enter your name.";
        if (!business.trim()) next.business = "Please enter your restaurant or business name.";
        if (!email.trim()) {
            next.email = "Please enter your email address.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            next.email = "Please enter a valid email address (for example, name@restaurant.com).";
        }
        return next;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            if (nextErrors.name) nameRef.current?.focus();
            else if (nextErrors.business) businessRef.current?.focus();
            else if (nextErrors.email) emailRef.current?.focus();
            return;
        }

        const lines = [
            "Hi PlateSight,",
            "",
            `Name: ${name.trim()}`,
            `Restaurant / Business: ${business.trim()}`,
            `Email: ${email.trim()}`,
            phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
            `Interested in: ${interests.length > 0 ? interests.join(", ") : "General inquiry"}`,
            "",
            message.trim() ? `Message:\n${message.trim()}` : "I'd like to discuss PlateSight for our menu.",
        ].filter((line): line is string => line !== null);

        const whatsappUrl = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
            lines.join("\n")
        )}`;

        setSubmittedUrl(whatsappUrl);
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };

    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `PlateSight inquiry${business.trim() ? ` - ${business.trim()}` : ""}`
    )}`;

    return (
        <section
            id="contact"
            className={cn(
                "bg-[#F6F2EB] text-[#1C241E] px-4 sm:px-6 lg:px-10",
                standalone ? "pt-28 pb-20 sm:pt-32 sm:pb-24" : "py-16 sm:py-24"
            )}
        >
            <SectionMotion className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Left: Direct Channels & Warm Interior Frame */}
                <div data-reveal="" className="lg:col-span-5 space-y-6">
                    <p className="text-sm font-medium text-[#8A612B]">Contact</p>
                    {standalone ? (
                        <h1 className="font-serif font-medium text-[clamp(2.25rem,4.3vw,3.6rem)] leading-[1.04] tracking-[-0.025em] text-[#1C241E] text-balance">
                            Let&apos;s talk about your menu.
                        </h1>
                    ) : (
                        <h2 className="font-serif font-medium text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-[#1C241E] text-balance">
                            Let&apos;s talk about your menu.
                        </h2>
                    )}
                    <p className="text-base sm:text-lg text-[#4E564E] leading-relaxed max-w-[44ch]">
                        Tell us what you serve and what you want to test, whether that is a handful of signature 3D dishes, table-side AR, or kitchen waste tracking.
                    </p>

                    <div className="pt-1 space-y-3">
                        <a
                            href={CONTACT_WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[56px] px-5 py-3 rounded-2xl bg-[#ECE5D8] border border-[#1C241E]/12 flex items-center justify-between gap-4 hover:border-[#8A612B]/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <MessageCircle className="h-5 w-5 text-[#1F3026] shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="text-sm font-medium text-[#1C241E]">WhatsApp</p>
                                    <p className="text-xs text-[#4E564E]">+91 8669483266</p>
                                </div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                        </a>

                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="min-h-[56px] px-5 py-3 rounded-2xl bg-[#ECE5D8] border border-[#1C241E]/12 flex items-center justify-between gap-4 hover:border-[#8A612B]/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-[#1F3026] shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="text-sm font-medium text-[#1C241E]">Email</p>
                                    <p className="text-xs text-[#4E564E]">{CONTACT_EMAIL}</p>
                                </div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-[#8A612B]" aria-hidden="true" />
                        </a>
                    </div>

                    <div className="relative aspect-[3/2] rounded-[24px] overflow-hidden border border-[#1C241E]/10 shadow-xs mt-4">
                        <Image
                            data-parallax-media=""
                            src="/images/env/warm-bistro-interior.webp"
                            alt="Daylight across dining tables inside a calm hospitality room"
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover scale-[1.04]"
                        />
                    </div>
                </div>

                {/* Right: Accessible Form on Soft Travertine */}
                <div data-reveal="" className="lg:col-span-7">
                    <div className="rounded-[28px] bg-[#ECE5D8] border border-[#1C241E]/12 p-6 sm:p-8 md:p-10 shadow-xs space-y-6">
                        {standalone ? (
                            <h2 className="font-serif font-medium text-2xl sm:text-3xl text-[#1C241E]">
                                Send an enquiry
                            </h2>
                        ) : null}
                        <form onSubmit={handleSubmit} noValidate className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#1C241E]">
                                        Your name
                                    </label>
                                    <Input
                                        ref={nameRef}
                                        id="contact-name"
                                        name="name"
                                        autoComplete="name"
                                        placeholder="Rohan Kulkarni…"
                                        value={name}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                                        }}
                                        aria-invalid={Boolean(errors.name)}
                                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                                        required
                                    />
                                    {errors.name && (
                                        <p id="contact-name-error" className="text-xs font-medium text-[#9E2A1C]" role="alert">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="contact-business" className="block text-sm font-medium text-[#1C241E]">
                                        Business or restaurant name
                                    </label>
                                    <Input
                                        ref={businessRef}
                                        id="contact-business"
                                        name="organization"
                                        autoComplete="organization"
                                        placeholder="Cafe Verandah…"
                                        value={business}
                                        onChange={(e) => {
                                            setBusiness(e.target.value);
                                            if (errors.business) setErrors((p) => ({ ...p, business: undefined }));
                                        }}
                                        aria-invalid={Boolean(errors.business)}
                                        aria-describedby={errors.business ? "contact-business-error" : undefined}
                                        required
                                    />
                                    {errors.business && (
                                        <p id="contact-business-error" className="text-xs font-medium text-[#9E2A1C]" role="alert">
                                            {errors.business}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#1C241E]">
                                        Email
                                    </label>
                                    <Input
                                        ref={emailRef}
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        inputMode="email"
                                        autoComplete="email"
                                        spellCheck={false}
                                        placeholder="team@restaurant.com…"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                                        }}
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                                        required
                                    />
                                    {errors.email && (
                                        <p id="contact-email-error" className="text-xs font-medium text-[#9E2A1C]" role="alert">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#1C241E]">
                                        Phone or WhatsApp <span className="text-[#4E564E] font-normal">(optional)</span>
                                    </label>
                                    <Input
                                        id="contact-phone"
                                        name="tel"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        placeholder="+91 98…"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>
                            </div>

                            <fieldset className="space-y-2.5">
                                <legend className="text-sm font-medium text-[#1C241E]">
                                    Interested in <span className="text-[#4E564E] font-normal">(optional)</span>
                                </legend>
                                <div className="flex flex-wrap gap-2">
                                    {interestOptions.map((option) => {
                                        const active = interests.includes(option);
                                        return (
                                            <button
                                                key={option}
                                                type="button"
                                                aria-pressed={active}
                                                onClick={() => toggleInterest(option)}
                                                className={cn(
                                                    "min-h-[44px] px-4 py-2 rounded-full border text-sm font-medium transition-colors",
                                                    active
                                                        ? "bg-[#1F3026] text-[#F6F2EB] border-[#1F3026]"
                                                        : "bg-white/75 text-[#1C241E] border-[#1C241E]/18 hover:border-[#1C241E]/40"
                                                )}
                                            >
                                                {option}
                                            </button>
                                        );
                                    })}
                                </div>
                            </fieldset>

                            <div className="space-y-2">
                                <label htmlFor="contact-message" className="block text-sm font-medium text-[#1C241E]">
                                    Message <span className="text-[#4E564E] font-normal">(optional)</span>
                                </label>
                                <Textarea
                                    id="contact-message"
                                    name="message"
                                    placeholder="Share how many signature dishes you have in mind, your city, or any questions…"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                <Button type="submit" size="lg" className="flex-1 sm:flex-none">
                                    Send message via WhatsApp
                                    <ArrowUpRight className="ml-2 h-4 w-4 text-[#DFC295]" aria-hidden="true" />
                                </Button>

                                <a
                                    href={mailtoHref}
                                    className="min-h-[48px] px-6 rounded-full border border-[#1C241E]/22 bg-white/70 text-sm font-medium text-[#1C241E] hover:bg-white transition-colors inline-flex items-center justify-center"
                                >
                                    Email instead
                                </a>
                            </div>

                            {submittedUrl && (
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className="rounded-2xl bg-[#F6F2EB] border border-[#1F3026]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                                >
                                    <div className="flex items-start gap-2.5">
                                        <CheckCircle2 className="h-5 w-5 text-[#1F3026] shrink-0 mt-0.5" aria-hidden="true" />
                                        <p className="text-[#1C241E]">
                                            Your inquiry is ready for WhatsApp. If a new tab did not open automatically, use the direct link.
                                        </p>
                                    </div>
                                    <a
                                        href={submittedUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="min-h-[44px] px-4 rounded-full bg-[#1F3026] text-[#F6F2EB] font-semibold inline-flex items-center justify-center shrink-0"
                                    >
                                        Open WhatsApp
                                    </a>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </SectionMotion>
        </section>
    );
}
