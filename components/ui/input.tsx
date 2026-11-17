import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    "flex min-h-[48px] w-full rounded-xl border border-[#1C241E]/16 bg-white/85 px-4 py-3 text-base md:text-sm text-[#1C241E] ring-offset-[#F6F2EB] placeholder:text-[#4E564E]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A612B] focus-visible:border-[#8A612B] disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Input.displayName = "Input";

export { Input };
