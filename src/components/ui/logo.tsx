import { site } from "@/lib/site";

/**
 * Brand mark: a woven node, after "habi", the Filipino word for weaving.
 * The background gradient is CSS (not an SVG <linearGradient>), so the logo can appear several
 * times on a page without duplicate element IDs.
 */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-[28%] bg-gradient-to-br from-electric-400 to-electric-600 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="size-full">
        <path d="M12 11v18M28 11v18M12 20h16" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <circle cx="12" cy="11" r="2.6" fill="#fff" />
        <circle cx="28" cy="29" r="2.6" fill="#fff" />
        <circle cx="20" cy="20" r="3.4" fill="#38bdf8" stroke="#fff" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-lg font-bold tracking-tight ${tone === "dark" ? "text-white" : "text-navy-900"}`}>
        {site.name}
      </span>
    </span>
  );
}
