import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { footer } from "@/lib/content";
import { navLinks, site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

/** Brand icons as inline SVG (lucide no longer ships brand logos). */
const socialIcons: Record<keyof typeof site.social, { label: string; path: ReactNode }> = {
  linkedin: {
    label: "LinkedIn",
    path: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.55h-4v-4.92c0-1.17-.02-2.68-1.66-2.68-1.66 0-1.9 1.3-1.9 2.6v5h-4z" />,
  },
  facebook: {
    label: "Facebook",
    path: <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.45A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21z" />,
  },
  x: {
    label: "X",
    path: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77zm-1.08 16.17h1.7L7.4 4.74H5.58z" />,
  },
  instagram: {
    label: "Instagram",
    path: (
      <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1zM16.9 6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 4.6c2.4 0 2.7 0 3.65.05 2.45.11 3.6 1.27 3.7 3.7.05.95.05 1.24.05 3.65s0 2.7-.05 3.65c-.11 2.43-1.25 3.59-3.7 3.7-.95.05-1.24.05-3.65.05s-2.7 0-3.65-.05c-2.46-.11-3.6-1.27-3.7-3.7C4.6 14.7 4.6 14.4 4.6 12s0-2.7.05-3.65c.11-2.43 1.25-3.59 3.7-3.7C9.3 4.6 9.6 4.6 12 4.6zM12 3c-2.44 0-2.75 0-3.71.05-3.27.15-5.09 1.96-5.24 5.24C3 9.25 3 9.56 3 12s0 2.75.05 3.71c.15 3.27 1.96 5.09 5.24 5.24.96.05 1.27.05 3.71.05s2.75 0 3.71-.05c3.27-.15 5.09-1.96 5.24-5.24.05-.96.05-1.27.05-3.71s0-2.75-.05-3.71c-.15-3.27-1.96-5.09-5.24-5.24C14.75 3 14.44 3 12 3z" />
    ),
  },
};

export function Footer() {
  const socials = (Object.keys(site.social) as (keyof typeof site.social)[]).filter((k) => site.social[k]);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-200">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/60 to-transparent" aria-hidden="true" />
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/#home" aria-label={`${site.name}, back to top`} className="inline-block rounded-lg">
            <Logo />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{footer.intro}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2.5" aria-label="Social media">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={site.social[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${socialIcons[k].label}`}
                    className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-navy-200 transition hover:-translate-y-0.5 hover:border-electric-400 hover:bg-electric-600 hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
                      {socialIcons[k].path}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-wide text-white">Navigation</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link href={`/#${l.id}`} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contact" className="transition hover:text-white">
                Book a Call
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Collaboration</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {footer.collaboration.map((c) => (
              <li key={c}>
                <Link href="/#collaboration" className="transition hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-electric-400" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all transition hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-electric-400" aria-hidden="true" />
              <span>
                {site.location.city}, {site.location.region}, {site.location.country}
              </span>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-navy-400">
            Opportunities depend on project availability. We never charge a fee to discuss or join a project.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-7 text-xs text-navy-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-white">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
