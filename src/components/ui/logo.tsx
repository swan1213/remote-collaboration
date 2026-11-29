import { site } from "@/lib/site";

/** Brand mark: a woven node, after "habi", the Filipino word for weaving. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5b8cff" />
          <stop offset="1" stopColor="#1f4ff0" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#logo-g)" />
      <path
        d="M12 11v18M28 11v18M12 20h16"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="12" cy="11" r="2.6" fill="#fff" />
      <circle cx="28" cy="29" r="2.6" fill="#fff" />
      <circle cx="20" cy="20" r="3.4" fill="#38bdf8" stroke="#fff" strokeWidth="1.6" />
    </svg>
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
