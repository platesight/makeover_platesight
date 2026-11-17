import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL } from "@/lib/seo/site";

const lastUpdated = "17 November 2026";

const sections = [
    {
        title: "1. Scope of Services",
        content: [
            "PlateSight provides custom 3D dish capture and preparation, browser-based 3D and augmented reality menu experiences, optional QR/NFC table hardware, and AI-assisted kitchen food-waste tracking.",
            "Project scope, deliverables, timelines, and commercial terms are agreed directly in writing between PlateSight and each client prior to engagement.",
        ],
    },
    {
        title: "2. Client Materials & Ownership",
        content: [
            "Clients retain ownership of their brand marks, logos, menu copy, and restaurant photography supplied to PlateSight.",
            "PlateSight retains ownership of its underlying software, web tooling, and capture workflows unless otherwise agreed in a written statement of work.",
        ],
    },
    {
        title: "3. Client Responsibilities",
        content: [
            "Clients agree to provide accurate menu descriptions, dish availability for capture where applicable, and timely review approvals.",
        ],
    },
    {
        title: "4. Device & Browser Compatibility",
        content: [
            "3D previews run in modern web browsers. Augmented reality table placement depends on visitor device hardware and operating system support (such as Apple AR Quick Look on iOS and Google Scene Viewer or WebXR on supported Android devices).",
        ],
    },
    {
        title: "5. Limitation of Liability",
        content: [
            "Services are provided on a commercially reasonable best-effort basis. PlateSight is not liable for indirect or consequential losses or third-party browser/platform changes.",
        ],
    },
    {
        title: "6. Governing Jurisdiction",
        content: [
            "Any disputes arising under these terms are subject to the jurisdiction of courts in Pune, Maharashtra, India, unless mutually agreed otherwise in writing.",
        ],
    },
];

export function TermsContent() {
    return (
        <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="space-y-3">
                    <h1 className="font-serif font-medium text-4xl sm:text-5xl text-[#1C241E]">
                        Terms &amp; Conditions
                    </h1>
                    <p className="text-sm text-[#4E564E]">Last updated: {lastUpdated}</p>
                </div>

                <div className="divide-y divide-[#1C241E]/12 border-y border-[#1C241E]/12">
                    {sections.map((section) => (
                        <div key={section.title} className="py-7 space-y-3">
                            <h2 className="text-lg font-semibold text-[#1C241E]">{section.title}</h2>
                            {section.content.map((p, idx) => (
                                <p key={idx} className="text-sm sm:text-base text-[#4E564E] leading-relaxed">
                                    {p}
                                </p>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 space-y-2 text-sm text-[#4E564E]">
                    <p className="font-medium text-[#1C241E]">Questions about these terms?</p>
                    <p>
                        Reach us at{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#8A612B] font-medium hover:underline">
                            {CONTACT_EMAIL}
                        </a>{" "}
                        or via{" "}
                        <a
                            href={CONTACT_WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8A612B] font-medium hover:underline"
                        >
                            WhatsApp
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
}
