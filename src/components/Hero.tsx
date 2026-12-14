import Image from "next/image";
import { certifications, profile } from "@/content/profile";
import { ShortcutHint } from "./ShortcutHint";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className="text-accent underline-offset-4 hover:underline">
    {children}
  </a>
);

/** 01 Overview: intro, bio, certifications and education in one section. */
export function Hero() {
  return (
    <section id="overview" aria-labelledby="overview-h" className="pb-14 pt-6 lg:pt-16">
      <p className="mb-6 flex items-center gap-2 text-xs text-muted">
        <span className="font-semibold text-accent">01</span> Overview
      </p>
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl space-y-5">
          <h1 id="overview-h" className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.name}.
          </h1>
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>
          <ShortcutHint />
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

      <div className="mt-12 max-w-2xl space-y-4 leading-relaxed">
        <p>
          I am an IT Service Management professional who has delivered enterprise-scale ITSM at{" "}
          <A href="https://www.mercedes-benz.com.tr/passengercars/the-brand/sdc-en.html">Mercedes-Benz Tech Turkey</A> and{" "}
          <A href="https://www.ing.com.tr/en">ING</A>, working with Development, Cloud, Infrastructure and Product teams on
          the governance and operational excellence of business-critical services.
        </p>
        <p>
          My career started during university with internships at <A href="https://www.leaseplan.com/">LeasePlan</A>,{" "}
          <A href="https://www.gtech.com.tr/en/">Gtech</A>, <A href="https://www.cimri.com">Cimri.com</A> and{" "}
          <A href="https://www.garantibbvateknoloji.com.tr">Garanti BBVA Technology</A>, across software development,
          business intelligence, quality assurance and Agile delivery. A mathematical engineering background still shapes how
          I approach complex operational problems.
        </p>
        <p>
          Want to talk about a role or a project? Write to <A href={`mailto:${profile.email}`}>{profile.email}</A>.
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Certifications">
        {certifications.map((c) => (
          <li
            key={c}
            className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-sm text-accent"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {c}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs text-muted">
        Education · <A href={profile.education.url}>{profile.education.school}</A> · {profile.education.degree} ·{" "}
        {profile.education.year}
      </p>
    </section>
  );
}
