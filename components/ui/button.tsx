import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center whitespace-nowrap",
    "rounded-xl text-sm font-medium",
    "transition-all duration-300 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/70 focus-visible:ring-offset-0",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:translate-y-[1px]",
    "select-none",
  ].join(" "),
  {
    variants: {
      variant: {
        /**
         * Aurora primary:
         * - subtle gradient
         * - soft glow on hover
         * - still readable + professional
         */
        default:
          [
            "text-white",
            "bg-gradient-to-r from-sky-600 via-indigo-600 to-violet-600",
            "shadow-[0_1px_1px_rgba(15,23,42,0.08),0_10px_24px_rgba(59,130,246,0.18)]",
            "hover:-translate-y-0.5",
            "hover:shadow-[0_1px_1px_rgba(15,23,42,0.10),0_18px_40px_rgba(99,102,241,0.25)]",
            "hover:brightness-[1.03]",
          ].join(" "),

        destructive:
          [
            "text-destructive-foreground",
            "bg-destructive",
            "shadow-sm",
            "hover:-translate-y-0.5 hover:bg-destructive/90 hover:shadow-md",
          ].join(" "),

        /**
         * Glass outline:
         * - translucent surface
         * - looks good on aurora background
         */
        outline:
          [
            "border border-slate-200/70",
            "bg-white/60 backdrop-blur-md",
            "text-slate-800",
            "shadow-[0_1px_1px_rgba(15,23,42,0.04),0_10px_18px_rgba(15,23,42,0.06)]",
            "hover:-translate-y-0.5",
            "hover:bg-white/70 hover:border-slate-200",
            "hover:shadow-[0_1px_1px_rgba(15,23,42,0.05),0_16px_30px_rgba(15,23,42,0.10)]",
          ].join(" "),

        secondary:
          [
            "bg-slate-100/80 text-slate-900",
            "border border-slate-200/70",
            "hover:bg-slate-100 hover:-translate-y-0.5",
            "shadow-sm hover:shadow-md",
          ].join(" "),

        /**
         * Ghost:
         * - no border by default
         * - becomes glassy on hover
         */
        ghost:
          [
            "text-slate-700",
            "bg-transparent",
            "hover:bg-white/50 hover:backdrop-blur-md",
            "hover:text-slate-900",
          ].join(" "),

        link: "text-slate-900 underline-offset-4 hover:underline",

        /**
         * Success:
         * - emerald gradient + glow
         */
        success:
          [
            "text-white",
            "bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600",
            "shadow-[0_1px_1px_rgba(15,23,42,0.08),0_10px_24px_rgba(16,185,129,0.18)]",
            "hover:-translate-y-0.5",
            "hover:shadow-[0_1px_1px_rgba(15,23,42,0.10),0_18px_40px_rgba(16,185,129,0.22)]",
            "hover:brightness-[1.02]",
          ].join(" "),
      },

      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3 text-xs rounded-lg",
        lg: "h-10 px-5 text-sm",
        icon: "h-9 w-9 p-0",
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
