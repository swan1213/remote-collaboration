import { Check, Info } from "lucide-react";
import { collaboration } from "@/lib/content";
import { BookCallButton } from "@/components/booking/book-call-button";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Collaboration() {
  return (
    <section
      id="collaboration"
      aria-labelledby="collaboration-title"
      className="section relative overflow-hidden bg-gradient-to-b from-navy-50 to-white"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-electric-200/40 blur-3xl" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          id="collaboration-title"
          eyebrow={collaboration.eyebrow}
          title={collaboration.title}
          description={collaboration.description}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* activities */}
          <div className="min-w-0">
            <Reveal className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-navy-900">{collaboration.activitiesTitle}</h3>
              <p className="text-sm text-navy-500">{collaboration.activitiesNote}</p>
            </Reveal>
            <RevealGroup className="grid gap-4 sm:grid-cols-2">
              {collaboration.activities.map((a, i) => (
                <RevealItem
                  key={a.title}
                  className={`group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-electric-200 hover:shadow-card-hover ${
                    i === collaboration.activities.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="absolute -top-12 -right-12 size-32 rounded-full bg-electric-100/60 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" aria-hidden="true" />
                  <span className="relative flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-glow">
                    <Icon name={a.icon} className="size-5" />
                  </span>
                  <h4 className="relative mt-5 text-lg font-semibold text-navy-900">{a.title}</h4>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-navy-600">{a.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* benefits */}
          <Reveal delay={0.15} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy-950 p-7 text-white shadow-2xl sm:p-9">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgb(51_102_255_/_0.45),transparent_55%)]" aria-hidden="true" />
              <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
              <div className="relative flex h-full flex-col">
                <h3 className="text-xl font-semibold">{collaboration.benefitsTitle}</h3>
                <ul className="mt-7 space-y-4">
                  {collaboration.benefits.map((b) => (
                    <li key={b.label} className="flex items-center gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                        <Icon name={b.icon} className="size-[18px] text-electric-200" />
                      </span>
                      <span className="font-medium">{b.label}</span>
                      <Check className="ml-auto size-4 shrink-0 text-emerald-300" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-9">
                  <BookCallButton size="lg" icon="arrow" className="w-full">
                    {collaboration.cta}
                  </BookCallButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* transparency notice */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex gap-4 rounded-2xl border border-electric-100 bg-electric-50/70 p-5 sm:items-center sm:p-6">
            <Info className="mt-0.5 size-5 shrink-0 text-electric-600 sm:mt-0" aria-hidden="true" />
            <p className="text-[15px] leading-relaxed text-navy-700">
              <strong className="font-semibold text-navy-900">Transparency first. </strong>
              {collaboration.disclaimer}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
