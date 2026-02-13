import { forwardRef } from "react";
import { cn } from "../../lib/utils";

export const PixelButton = forwardRef(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary:
        "bg-primary text-white border-b-4 border-r-4 border-primary-foreground/30 active:border-0 active:translate-y-1 active:translate-x-1",
      secondary:
        "bg-secondary text-black border-b-4 border-r-4 border-black/30 active:border-0 active:translate-y-1 active:translate-x-1",
      accent:
        "bg-accent text-black border-b-4 border-r-4 border-black/30 active:border-0 active:translate-y-1 active:translate-x-1",
      ghost: "bg-transparent text-current hover:bg-white/10 active:bg-white/20",
    };

    const sizes = {
      sm: "px-3 py-1 text-xs font-retro",
      md: "px-6 py-3 text-sm font-pixel tracking-tighter",
      lg: "px-8 py-4 text-base font-pixel",
      icon: "w-10 h-10 flex items-center justify-center",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "relative transition-all duration-75 ease-out select-none",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:active:border-b-4",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
PixelButton.displayName = "PixelButton";
