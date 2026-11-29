import type { ReactNode } from "react";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main">
        <div className="relative isolate overflow-hidden bg-navy-950 pt-[72px] text-white">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_70%_0%,rgb(51_102_255_/_0.35),transparent_70%)]" />
          <div className="bg-grid mask-fade absolute inset-0 -z-10" />
          <div className="container-page py-16 sm:py-20">
            <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
            <p className="mt-4 text-navy-200">Last updated: {updated}</p>
          </div>
        </div>
        <article className="container-page max-w-3xl py-16 sm:py-20 [&_a]:font-medium [&_a]:text-electric-600 [&_a:hover]:underline [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-navy-700 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-navy-700">
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
