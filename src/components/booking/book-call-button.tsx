"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

/** Where every "Book a Call" button leads: the contact area, which opens with the booking calendar. */
export const BOOKING_HREF = "/#contact";

type Props = {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: "calendar" | "arrow" | "none";
  /** Override the target, e.g. to jump straight to the calendar. */
  href?: string;
  /** Called on click, e.g. to close the mobile menu. */
  onOpen?: () => void;
};

/**
 * Every "Book a Call" button on the site uses this component, so they all lead to the same place:
 * a smooth scroll to the contact section with the embedded booking calendar (no popup).
 * It uses next/link, so from other pages (e.g. /privacy) it navigates without a full page reload.
 */
export function BookCallButton({
  children = "Book a Call",
  variant = "primary",
  size = "md",
  className,
  icon = "calendar",
  onOpen,
  href = BOOKING_HREF,
}: Props) {
  return (
    <Link href={href} onClick={onOpen} className={buttonClasses({ variant, size, className })}>
      {icon === "calendar" && <CalendarDays className="size-[1.1em]" aria-hidden="true" />}
      <span>{children}</span>
      {icon === "arrow" && (
        <ArrowRight className="size-[1.1em] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </Link>
  );
}
