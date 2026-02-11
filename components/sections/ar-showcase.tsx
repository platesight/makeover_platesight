"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const clients = [
    "BrewBurg",
    "Terra Café",
    "Urban Bistro",
    "Roots & Co.",
    "The Daily Grind",
    "Saffron",
    "Olive & Fig",
    "Coastal",
];

export function ArShowcase() {
    return (
        <Section className="py-10 border-y border-border/40">
            <Container>
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest shrink-0">
                        Clients
                    </p>
                    <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                        {clients.map((client) => (
                            <span key={client} className="text-sm font-medium text-muted-foreground/70">
                                {client}
                            </span>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
