import { useEffect, useState } from "react";

/** True when the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

/** Returns the id of the section currently in the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join(",");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    key.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [key]);
  return active;
}

/**
 * Our office hours (9:00–18:00 in Manila, UTC+8, no daylight saving)
 * expressed in the visitor's own time zone.
 */
export function useOfficeHoursForVisitor() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const now = new Date();
    // today's date in Manila
    const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila", year: "numeric", month: "2-digit", day: "2-digit" })
      .format(now).split("-").map(Number);
    const start = new Date(Date.UTC(y, m - 1, d, 1, 0)); // 09:00 PHT
    const end = new Date(Date.UTC(y, m - 1, d, 10, 0));  // 18:00 PHT

    const time = (date) => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: visitorTz }).format(date);
    const day = (date, tz) => new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: tz }).format(date);
    const sameAsManila = time(start) === new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" }).format(start);

    const city = visitorTz.split("/").pop().replace(/_/g, " ");
    setInfo({
      sameAsManila,
      city,
      from: time(start),
      to: time(end),
      dayShift: day(start, visitorTz) !== day(start, "Asia/Manila"), // e.g. our morning is your previous evening
      fromDay: day(start, visitorTz),
      manilaDay: day(start, "Asia/Manila"),
    });
  }, []);
  return info;
}
