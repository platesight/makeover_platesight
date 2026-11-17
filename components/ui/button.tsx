import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-[background-color,border-color,color,transform,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A612B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F2EB] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.985] touch-manipulation",
    {
        variants: {
            variant: {
                default:
                    "bg-[#1F3026] text-[#F6F2EB] font-semibold hover:bg-[#2A3F32] shadow-sm",
                champagne:
                    "bg-[#DFC295] text-[#18201B] font-semibold hover:bg-[#EAD2AB] shadow-sm",
                destructive:
                    "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline:
                    "border border-[#1C241E]/20 bg-white/60 text-[#1C241E] hover:bg-white hover:border-[#1C241E]/35",
                secondary:
                    "bg-[#ECE5D8] text-[#1C241E] hover:bg-[#E2D9C8] border border-[#1C241E]/10",
                ghost:
                    "text-[#1C241E] hover:bg-[#1C241E]/[0.06]",
                link: "text-[#8A612B] underline-offset-4 hover:underline",
            },
            size: {
                default: "min-h-[44px] px-6 py-2.5",
                sm: "min-h-[44px] px-4 py-2 text-xs",
                lg: "min-h-[48px] px-8 py-3 text-base",
                icon: "h-11 w-11",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };
