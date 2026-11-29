export type ButtonVariant = "primary" | "glass" | "outline" | "white" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full text-center leading-tight font-semibold sm:whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-electric-600 to-electric-400 text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_16px_48px_-12px_rgb(51_102_255_/_0.75)] hover:brightness-110 focus-visible:outline-electric-400",
  glass:
    "border border-white/20 bg-white/5 text-white backdrop-blur hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 focus-visible:outline-white",
  outline:
    "border border-navy-200 bg-white text-navy-900 hover:-translate-y-0.5 hover:border-electric-400 hover:text-electric-600 focus-visible:outline-electric-500",
  white: "bg-white text-navy-900 shadow-lg hover:-translate-y-0.5 hover:bg-electric-50 focus-visible:outline-white",
  ghost: "text-navy-700 hover:text-electric-600",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-5 py-2 text-sm",
  md: "min-h-12 px-6 py-3 text-[15px]",
  lg: "min-h-14 px-8 py-3.5 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}
