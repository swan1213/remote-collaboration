import { bookCall } from "@/lib/content";
import { BookCallButton } from "@/components/booking/book-call-button";
import { CalendlyInline } from "@/components/booking/calendly-inline";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

export function BookCall() {
  return (
    <section
      id="contact"
      aria-labelledby="book-title"
      className="section relative overflow-hidden bg-gradient-to-br from-electric-50 via-white to-navy-50"
    >
      <div className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-electric-200/50 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -bottom-40 size-[520px] rounded-full bg-glow/15 blur-3xl" aria-hidden="true" />

      <div className="container-page relative grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <Eyebrow>{bookCall.eyebrow}</Eyebrow>
          <h2 id="book-title" className="mt-5 text-3xl leading-[1.15] font-bold text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            Let&apos;s Discuss Your <span className="text-gradient-dark">Collaboration Opportunities</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-600">{bookCall.description}</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {bookCall.features.map((f) => (
              <li key={f.label} className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white/80 px-4 py-3 text-[15px] font-medium text-navy-800 shadow-sm backdrop-blur">
                <Icon name={f.icon} className="size-5 shrink-0 text-electric-600" />
                {f.label}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <BookCallButton size="lg" href="#booking-calendar">
              {bookCall.cta}
            </BookCallButton>
            <p className="mt-3 text-sm text-navy-500">Pick a date and time in the calendar. It shows your local time zone.</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div id="booking-calendar" className="scroll-mt-24 overflow-hidden rounded-[28px] border border-navy-100 bg-white shadow-[0_30px_80px_-30px_rgb(11_26_61_/_0.35)]">
            <div className="flex items-center gap-2 border-b border-navy-100 bg-navy-50/70 px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-red-300" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-amber-300" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
              <span className="ml-3 text-sm font-medium text-navy-600">Free introductory call</span>
            </div>
            <CalendlyInline />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
