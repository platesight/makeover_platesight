import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    withGlow?: boolean;
}

export function Section({ children, className, withGlow = false, ...props }: SectionProps) {
    return (
        <section
            className={cn(
                "py-16 md:py-24 relative",
                withGlow && "overflow-hidden",
                className
            )}
            {...props}
        >
            {withGlow && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-[600px] bg-purple-glow/10 blur-[120px] rounded-full pointer-events-none -z-10 mix-blend-screen" />
            )}
            {children}
        </section>
    );
}
