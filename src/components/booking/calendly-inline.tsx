"use client";

import { CalendarDays, ExternalLink, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { bookingEmbedUrl, isCalendlyUrl, loadCalendly } from "./calendly";

/**
 * The embedded booking calendar. It loads when it scrolls near the viewport, so it doesn't
 * delay the rest of the page. Calendly handles available dates and times, time-zone detection,
 * the booking form (name, email, notes), confirmation emails and calendar invitations.
 */
export function CalendlyInline() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || !isCalendlyUrl) return;

    let cancelled = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        setState("loading");
        loadCalendly()
          .then((calendly) => {
            if (cancelled) return;
            el.innerHTML = "";
            calendly.initInlineWidget({ url: bookingEmbedUrl(), parentElement: el });
            const iframe = el.querySelector("iframe");
            iframe?.setAttribute("title", `Book a call with ${site.name}`);
            iframe?.addEventListener("load", () => !cancelled && setState("ready"), { once: true });
            // Don't keep the spinner forever if the load event was missed.
            fallbackTimer = setTimeout(() => !cancelled && setState((s) => (s === "loading" ? "ready" : s)), 5000);
          })
          .catch(() => !cancelled && setState("error"));
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  if (!isCalendlyUrl || state === "error") {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center gap-4 p-8 text-center">
        <CalendarDays className="size-10 text-electric-500" aria-hidden="true" />
        <p className="max-w-sm text-navy-600">
          The calendar couldn&apos;t be shown here. You can book directly on our scheduling page.
        </p>
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-electric-600 hover:text-electric-700"
        >
          Open the booking page <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[700px] sm:h-[680px]">
      {state !== "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-navy-500" role="status">
          <LoaderCircle className="size-8 animate-spin text-electric-500" aria-hidden="true" />
          <span className="text-sm">Loading available times…</span>
        </div>
      )}
      <div ref={ref} className="relative h-full w-full [&_iframe]:h-full [&_iframe]:w-full" />
    </div>
  );
}
