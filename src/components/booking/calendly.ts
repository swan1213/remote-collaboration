"use client";

import { site } from "@/lib/site";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";
const STYLE_HREF = "https://assets.calendly.com/assets/external/widget.css";

type CalendlyApi = {
  initInlineWidget(opts: { url: string; parentElement: HTMLElement; resize?: boolean }): void;
};

declare global {
  interface Window {
    Calendly?: CalendlyApi;
  }
}

/** The booking link with embed options that match the site's colours. */
export function bookingEmbedUrl() {
  try {
    const u = new URL(site.bookingUrl);
    u.searchParams.set("hide_gdpr_banner", "1");
    u.searchParams.set("primary_color", "3366ff");
    u.searchParams.set("text_color", "0b1a3d");
    u.searchParams.set("background_color", "ffffff");
    return u.toString();
  } catch {
    return site.bookingUrl;
  }
}

export const isCalendlyUrl = /^https:\/\/(www\.)?calendly\.com\//.test(site.bookingUrl);

let loading: Promise<CalendlyApi> | null = null;

/** Loads Calendly's widget once, when the booking calendar scrolls into view, so it never slows down the first page load. */
export function loadCalendly(): Promise<CalendlyApi> {
  if (typeof window === "undefined") return Promise.reject(new Error("Calendly needs a browser"));
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (loading) return loading;

  loading = new Promise<CalendlyApi>((resolve, reject) => {
    if (!document.querySelector(`link[href="${STYLE_HREF}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = STYLE_HREF;
      document.head.appendChild(link);
    }
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error("Calendly unavailable")));
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new Error("Calendly failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}
