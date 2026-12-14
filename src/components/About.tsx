import { certifications, profile } from "@/content/profile";
import { Section } from "./Section";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className="text-accent underline-offset-4 hover:underline">
    {children}
  </a>
);

export function About() {
  return (
    <Section id="about">
      <div className="max-w-2xl space-y-4 leading-relaxed">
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

      <p className="mt-6 font-mono text-xs text-muted">
        Education · <A href={profile.education.url}>{profile.education.school}</A> · {profile.education.degree} ·{" "}
        {profile.education.year}
      </p>
    </Section>
  );
}
