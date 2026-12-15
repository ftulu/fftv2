import Image from "next/image";
import { profile } from "@/content/profile";
import { ShortcutHint } from "./ShortcutHint";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className="text-accent underline-offset-4 hover:underline">
    {children}
  </a>
);

/** 01 Overview: name, bio and education in one section. */
export function Hero() {
  return (
    <section id="overview" aria-labelledby="overview-h" className="pb-14 pt-6 lg:pt-16">
      <p className="mb-6 flex items-center gap-2 text-xs text-muted">
        <span className="font-semibold text-accent">01</span> Overview
      </p>
      {/* clamp keeps the full name on one line from 375px phones up */}
      <h1
        id="overview-h"
        className="whitespace-nowrap text-[clamp(1.75rem,8.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight"
      >
        {profile.name}.
      </h1>
      <div className="mt-6 space-y-6">
        <ShortcutHint />
        {/* photo beside the bio, top-aligned with the first paragraph; above the bio on mobile */}
        <div className="flex flex-col-reverse gap-8 sm:flex-row">
          <div className="min-w-0 flex-1 space-y-4 leading-relaxed hyphens-auto sm:text-justify">
            <p>
              I am a Senior IT Service Management professional with 8+ years of experience, currently at{" "}
              <A href="https://www.intertech.com.tr">Intertech</A>. Before that, I delivered enterprise-scale ITSM at{" "}
              <A href="https://www.mercedes-benz.com.tr/passengercars/the-brand/sdc-en.html">Mercedes-Benz Tech Turkey</A> and{" "}
              <A href="https://www.ing.com.tr/en">ING</A>, working with Development, Cloud, Infrastructure and Product teams
              on the governance and operational excellence of business-critical services.
            </p>
            <p>
              My career started during university with internships at <A href="https://www.leaseplan.com/">LeasePlan</A>,{" "}
              <A href="https://www.gtech.com.tr/en/">Gtech</A>, <A href="https://www.cimri.com">Cimri.com</A> and{" "}
              <A href="https://www.garantibbvateknoloji.com.tr">Garanti BBVA Technology</A>, across software development,
              business intelligence, quality assurance and Agile delivery. A mathematical engineering background still shapes
              how I approach complex operational problems.
            </p>
            <p className="text-left">
              Want to talk about a role or a project? Write to <A href={`mailto:${profile.email}`}>{profile.email}</A>.
            </p>
          </div>
          <Image
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width={864}
            height={864}
            sizes="(min-width: 640px) 208px, 224px"
            className="mt-1 h-auto w-56 shrink-0 self-start rounded-2xl border border-line object-cover grayscale-[15%] sm:w-52"
          />
        </div>
        <p className="text-xs text-muted">
          Education · <A href={profile.education.url}>{profile.education.school}</A> · {profile.education.degree} ·{" "}
          {profile.education.year}
        </p>
      </div>
    </section>
  );
}
