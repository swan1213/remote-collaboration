import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-navy-950 px-6 text-center text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_50%_30%,rgb(51_102_255_/_0.35),transparent_70%)]" />
      <div className="bg-grid mask-fade absolute inset-0 -z-10" />
      <Logo />
      <p className="mt-12 font-display text-7xl font-extrabold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page couldn&apos;t be found</h1>
      <p className="mt-3 max-w-md text-navy-200">The page you&apos;re looking for may have moved or no longer exists.</p>
      <Link href="/" className={buttonClasses({ className: "mt-8" })}>
        Back to the homepage
      </Link>
    </main>
  );
}
