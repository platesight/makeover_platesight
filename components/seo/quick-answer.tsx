interface QuickAnswerProps {
    title?: string;
    answer: string;
    highlights?: string[];
}

export function QuickAnswer({ title = "Quick Answer", answer, highlights }: QuickAnswerProps) {
    return (
        <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-6 md:p-8 mb-12 max-w-4xl mx-auto backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-saffron" />
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-mono tracking-widest text-saffron uppercase font-semibold">
                        {title}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-saffron/40" />
                    <span className="text-xs font-mono text-muted-foreground">AI-Optimized Overview</span>
                </div>
                <p className="text-sm md:text-base text-bone font-medium leading-relaxed">
                    {answer}
                </p>
                {highlights && highlights.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 pt-4 border-t border-white/5">
                        {highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-saffron shrink-0" />
                                <span>{highlight}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
