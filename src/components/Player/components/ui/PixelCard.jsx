import { cn } from "../../lib/utils";

export function PixelCard({ children, className, variant = "dark" }) {
  const borderColor = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
    dark: "text-white/20",
  }[variant];

  const bgColor = {
    primary: "var(--background-primary)",
    secondary: "var(--background-secondary)",
    accent: "var(--background-accent)",
    dark: "var(--background-dark)",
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
