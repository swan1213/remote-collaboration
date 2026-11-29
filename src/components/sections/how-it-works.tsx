import { howItWorks } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section bg-white">
      <div className="container-page">
        <SectionHeading
          id="how-title"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          description={howItWorks.description}
        />

        <RevealGroup stagger={0.12} className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* connecting line (desktop) */}
          <div
            className="absolute top-9 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-electric-200 via-electric-400 to-electric-200 lg:block"
            aria-hidden="true"
          />
          {howItWorks.steps.map((step, i) => (
            <RevealItem key={step.title} className="group relative">
              <div className="flex flex-col items-start lg:items-center lg:text-center">
                <div className="relative">
                  <span className="relative z-10 flex size-[72px] items-center justify-center rounded-2xl border border-electric-100 bg-white text-electric-600 shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:border-electric-500 group-hover:bg-electric-600 group-hover:text-white group-hover:shadow-glow">
                    <Icon name={step.icon} className="size-7" />
                  </span>
                  <span className="absolute -top-2 -right-2 z-20 flex size-7 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                </div>
                <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-electric-600 uppercase">Step {i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-navy-600">{step.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
