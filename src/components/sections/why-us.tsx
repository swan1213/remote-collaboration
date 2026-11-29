import { whyUs } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(51_102_255_/_0.3),transparent_70%),radial-gradient(ellipse_40%_40%_at_100%_100%,rgb(56_189_248_/_0.15),transparent_70%)]" />
      <div className="bg-grid mask-fade absolute inset-0 -z-10" />
      <div className="container-page">
        <SectionHeading id="why-title" tone="dark" eyebrow={whyUs.eyebrow} title={whyUs.title} description={whyUs.description} />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.features.map((f) => (
            <RevealItem
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-electric-400/50 hover:bg-white/[0.07]"
            >
              <div
                className="absolute -top-20 -right-20 size-48 rounded-full bg-electric-500/30 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <span className="relative flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-400/25 to-glow/10 text-electric-200 ring-1 ring-white/15 transition group-hover:from-electric-500 group-hover:to-electric-700 group-hover:text-white">
                <Icon name={f.icon} className="size-5" />
              </span>
              <h3 className="relative mt-6 text-lg font-semibold">{f.title}</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed text-navy-200">{f.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
