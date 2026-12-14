import Image from "next/image";
import { kpis, profile } from "@/content/profile";
import { CountUp } from "./CountUp";

export function Hero() {
  return (
    <section id="overview" aria-labelledby="overview-h" className="pb-14 pt-6 lg:pt-16">
      <p className="mb-6 flex items-center gap-2 font-mono text-xs text-muted">
        <span className="font-medium text-accent">01</span> Overview
      </p>
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl space-y-5">
          <h1 id="overview-h" className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.name}.
          </h1>
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>
          <p className="font-mono text-xs text-muted">
            Press <kbd className="rounded border border-line px-1">R</kbd> for résumé ·{" "}
            <kbd className="rounded border border-line px-1">⌘K</kbd> /{" "}
            <kbd className="rounded border border-line px-1">Ctrl K</kbd> for everything
          </p>
        </div>
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          width={772}
          height={839}
          priority
          sizes="160px"
          className="h-auto w-32 rounded-xl border border-line object-cover grayscale-[15%] sm:w-40"
        />
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="flex flex-col-reverse gap-1 bg-paper p-5">
            <dt className="text-xs leading-snug text-muted">{k.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight">
              <CountUp value={k.value} />
              <span className="text-accent">{k.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
