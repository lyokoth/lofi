import { cn } from "../../lib/utils";

export function PixelCard({ children, className, variant = "dark" }) {
  const borderColor = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
    dark: "text-white/20",
  }[variant];

  const bgColor = {
    primary: "bg-primary/10",
    secondary: "bg-secondary/10",
    accent: "bg-accent/10",
    dark: "bg-black/80",
  }[variant];

  return (
    <div
      className={cn(
        "relative p-6 border-4 border-current",
        borderColor,
        bgColor,
        className
      )}
    >
      <div className="absolute -top-1 -left-1 w-2 h-2 bg-current" />
      <div className="absolute -top-1 -right-1 w-2 h-2 bg-current" />
      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-current" />
      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-current" />

      {children}
    </div>
  );
}
