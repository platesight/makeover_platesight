"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Mail, CheckCircle2, ArrowUpRight, Camera } from "lucide-react";

export function ContactFormSection() {
    const [formData, setFormData] = useState({
        name: "",
        restaurantName: "",
        email: "",
        phone: "",
        city: "Pune",
        dishCount: "10-20 Signature Dishes",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const whatsappText = encodeURIComponent(
            `Hi PlateSight! I'd like to book an on-site kitchen scan demo.\n\n` +
            `• Contact: ${formData.name}\n` +
            `• Restaurant: ${formData.restaurantName}\n` +
            `• City: ${formData.city}\n` +
            `• Estimated Dishes: ${formData.dishCount}\n` +
            `• Phone: ${formData.phone}\n` +
            `• Email: ${formData.email}\n` +
            `• Notes: ${formData.message || "None"}`
        );

        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
            window.open(`https://wa.me/918669483266?text=${whatsappText}`, "_blank");
        }, 600);
    };

    return (
        <section className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 border-b border-studio-hairline bg-studio-canvas">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left Col: Contact Info & Field Ops (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                    <div className="flex flex-col gap-5">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-studio-stone border border-studio-copper/30 font-mono text-xs text-studio-copper w-fit">
                            <Camera className="w-3.5 h-3.5" />
                            <span>FIELD DISPATCH // DIRECT ONBOARDING</span>
                        </div>

                        <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-studio-cream leading-tight">
                            Schedule an <span className="italic text-studio-copper">on-site kitchen scan.</span>
                        </h1>

                        <p className="text-sm text-studio-oyster font-sans leading-relaxed">
                            Have questions regarding lighting, delicate soufflés, micro-herbs, or 3D menu setup? Talk directly with our technical founders.
                        </p>

                        <div className="flex flex-col gap-4 font-mono text-xs text-studio-oyster pt-4 border-t border-studio-hairline">
                            <div className="flex items-start gap-3 p-3.5 rounded bg-studio-stone border border-studio-hairline">
                                <Phone className="w-4 h-4 text-studio-copper flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-studio-cream">Direct Founder WhatsApp / Call:</strong>
                                    <p className="mt-0.5 text-studio-copper font-semibold">+91 8669483266</p>
                                    <span className="text-[10px] text-studio-oyster">Mon–Sun • 9:00 AM – 9:00 PM IST</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3.5 rounded bg-studio-stone border border-studio-hairline">
                                <Mail className="w-4 h-4 text-studio-copper flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-studio-cream">Studio Email:</strong>
                                    <p className="mt-0.5 text-studio-copper font-semibold">platesight@gmail.com</p>
                                    <span className="text-[10px] text-studio-oyster">Typical response within 2 hours</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3.5 rounded bg-studio-stone border border-studio-hairline">
                                <MapPin className="w-4 h-4 text-studio-copper flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-studio-cream">Primary Studio:</strong>
                                    <p className="mt-0.5 text-studio-cream">Kothrud, Pune, MH 411038</p>
                                    <span className="text-[10px] text-studio-oyster">Secondary Atelier: Chhatrapati Sambhaji Nagar, MH</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 rounded bg-studio-stone border border-studio-hairline font-mono text-[11px] text-studio-oyster">
                        ⚡ Quick Scan Protocol: We arrive with a self-powered optical rig. Zero kitchen rewiring or downtime required.
                    </div>
                </div>

                {/* Right Col: Interactive Booking Form (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-10 rounded-lg border border-studio-copper/40 bg-studio-stone shadow-2xl">
                    {submitted ? (
                        <div className="py-12 flex flex-col items-center text-center gap-4 font-mono">
                            <div className="w-12 h-12 rounded-full border border-studio-copper bg-studio-surface flex items-center justify-center text-studio-copper">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <h3 className="font-editorial text-3xl text-studio-cream">
                                Dispatch Request Received
                            </h3>
                            <p className="text-xs text-studio-oyster max-w-md font-sans">
                                We have routed your kitchen scan request to WhatsApp. If the chat window didn't open automatically, click the button below:
                            </p>
                            <a
                                href={`https://wa.me/918669483266?text=Hi%20PlateSight!%20I%20just%20submitted%20a%20request%20for%20${encodeURIComponent(formData.restaurantName || "my restaurant")}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 px-6 py-3 rounded bg-studio-copper text-studio-canvas text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-colors"
                            >
                                OPEN WHATSAPP CHAT (+91 8669483266)
                            </a>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5 font-mono text-xs">
                            <div className="flex flex-col gap-1 border-b border-studio-hairline pb-3">
                                <span className="text-studio-copper font-bold tracking-mono-code uppercase">
                                    // KITCHEN SCAN INTAKE FORM
                                </span>
                                <span className="text-[11px] text-studio-oyster">
                                    Fill in your restaurant details to schedule a live photogrammetry demonstration.
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="name" className="text-studio-cream font-medium">Your Name / Title *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Chef / GM / Owner Name"
                                        className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream placeholder:text-studio-oyster/50 focus:border-studio-copper focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="restaurantName" className="text-studio-cream font-medium">Restaurant / Brand *</label>
                                    <input
                                        type="text"
                                        id="restaurantName"
                                        name="restaurantName"
                                        required
                                        value={formData.restaurantName}
                                        onChange={handleChange}
                                        placeholder="e.g. The Truffle Bistro"
                                        className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream placeholder:text-studio-oyster/50 focus:border-studio-copper focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="phone" className="text-studio-cream font-medium">WhatsApp / Mobile Number *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210"
                                        className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream placeholder:text-studio-oyster/50 focus:border-studio-copper focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="email" className="text-studio-cream font-medium">Work Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="contact@restaurant.com"
                                        className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream placeholder:text-studio-oyster/50 focus:border-studio-copper focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="city" className="text-studio-cream font-medium">Location / City *</label>
                                    <select
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream focus:border-studio-copper focus:outline-none"
                                    >
                                        <option value="Pune">Pune (Baner, KP, Viman Nagar, etc.)</option>
                                        <option value="Mumbai">Mumbai (Bandra, Juhu, BKC, etc.)</option>
                                        <option value="Bangalore">Bangalore (Indiranagar, Koramangala)</option>
                                        <option value="Delhi NCR">Delhi NCR (CP, Gurgaon, HKV)</option>
                                        <option value="Sambhaji Nagar">Chhatrapati Sambhaji Nagar</option>
                                        <option value="Other">Other Location in India</option>
                                    </select>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="dishCount" className="text-studio-cream font-medium">Estimated Dishes to Scan</label>
                                    <select
                                        id="dishCount"
                                        name="dishCount"
                                        value={formData.dishCount}
                                        onChange={handleChange}
                                        className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream focus:border-studio-copper focus:outline-none"
                                    >
                                        <option value="5-10 Signature Dishes">5–10 Signature Dishes (Trial)</option>
                                        <option value="10-20 Signature Dishes">10–20 Dishes (Growth Plan)</option>
                                        <option value="20-50 Full Menu">20–50 Dishes (Full Menu)</option>
                                        <option value="50+ Multi-Outlet">50+ Dishes (Multi-Outlet Chain)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="message" className="text-studio-cream font-medium">Additional Notes / Plating Specifics</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={3}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your cuisine, signature dishes, or ideal scanning date..."
                                    className="p-3 rounded bg-studio-canvas border border-studio-hairline text-studio-cream placeholder:text-studio-oyster/50 focus:border-studio-copper focus:outline-none resize-none font-sans text-xs"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-2 py-3.5 rounded bg-studio-copper text-studio-canvas font-mono text-xs font-bold tracking-loose-spec hover:bg-studio-copper-light transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(217,121,56,0.25)]"
                            >
                                <span>{loading ? "TRANSMITTING..." : "SUBMIT KITCHEN INTAKE & OPEN WHATSAPP"}</span>
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    )}
                </div>

            </div>
        </section>
    );
}
