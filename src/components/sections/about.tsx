import { about } from "@/lib/content";
import { AboutVisual } from "./about-visual";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative overflow-hidden bg-white">
      <div className="bg-grid-light mask-fade pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* imagery */}
        <Reveal className="relative order-last lg:order-first">
          <AboutVisual />
          <div className="absolute -top-6 -left-6 -z-10 size-40 rounded-full bg-electric-100 blur-2xl" aria-hidden="true" />
        </Reveal>

        {/* copy */}
        <div>
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 id="about-title" className="mt-5 text-3xl leading-[1.15] font-bold text-navy-900 sm:text-4xl lg:text-[2.75rem]">
              An Experienced Technology Team. <span className="text-gradient-dark">A Global Collaboration Vision.</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-600">
              {about.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
            {about.pillars.map((p) => (
              <RevealItem
                key={p.title}
                className="group rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-electric-200 hover:shadow-card-hover"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-electric-50 text-electric-600 transition group-hover:bg-electric-600 group-hover:text-white">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <dl className="mt-10 grid grid-cols-3 divide-x divide-navy-100 rounded-2xl border border-navy-100 bg-navy-50/60">
              {about.stats.map((s) => (
                <div key={s.label} className="px-3 py-4 text-center sm:px-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-lg font-bold text-navy-900 sm:text-xl">{s.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-navy-500">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
