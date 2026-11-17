import { CONTACT_EMAIL } from "@/lib/seo/site";

const lastUpdated = "17 November 2026";

const sections = [
    {
        title: "1. Overview",
        content: [
            "Welcome to PlateSight. This Privacy Policy explains how information is handled when you browse platesight.in or contact us about our 3D, AR, or kitchen software offerings.",
        ],
    },
    {
        title: "2. Inquiry Details",
        content: [
            "We do not operate public user accounts, login dashboards, or online payment checkouts on this website.",
            "When you use our contact form, the details you enter (such as your name, business name, email address, optional phone number, and message) are composed into a direct WhatsApp message or email draft sent by your own device so our team can respond to your inquiry.",
        ],
    },
    {
        title: "3. Technical & Search Analytics",
        content: [
            "We may use privacy-conscious web hosting logs and Google Search Console to monitor site reliability and search visibility. These tools report aggregated technical metrics such as page requests, browser types, and search impressions.",
        ],
    },
    {
        title: "4. External Links & Media",
        content: [
            "Our website links to external resources such as founder websites (adityaraj.platesight.in, gandhaar.platesight.in), WhatsApp, Instagram, and LinkedIn. External sites are governed by their own privacy policies.",
        ],
    },
    {
        title: "5. Updates",
        content: [
            "We may revise this policy occasionally. Updates will be reflected by the Last Updated date above.",
        ],
    },
];

export function PrivacyContent() {
    return (
        <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[#F6F2EB] text-[#1C241E]">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="space-y-3">
                    <h1 className="font-serif font-medium text-4xl sm:text-5xl text-[#1C241E]">
                        Privacy Policy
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

                <div className="rounded-[24px] bg-[#ECE5D8] border border-[#1C241E]/10 p-6 space-y-1.5 text-sm text-[#4E564E]">
                    <p className="font-medium text-[#1C241E]">Contact Information</p>
                    <p>
                        Email:{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#8A612B] font-medium hover:underline">
                            {CONTACT_EMAIL}
                        </a>
                    </p>
                    <p>Pune, Maharashtra, India</p>
                </div>
            </div>
        </section>
    );
}
