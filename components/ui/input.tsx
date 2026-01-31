import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          [
            "flex h-9 w-full rounded-xl px-3 text-sm",
            "border border-slate-200/70",
            "bg-white/60 backdrop-blur-md",
            "text-slate-900 placeholder:text-slate-400",
            "shadow-[0_1px_1px_rgba(15,23,42,0.04),0_10px_18px_rgba(15,23,42,0.06)]",
            "transition-all duration-300 ease-out",
            "hover:bg-white/70 hover:border-slate-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/70 focus-visible:ring-offset-0",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "file:border-0 file:bg-transparent file:text-sm file:font-medium",
          ].join(" "),
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
