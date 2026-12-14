import type { Metadata } from "next";
import { certifications, languages, profile, toolkit } from "@/content/profile";
import { roles } from "@/content/experience";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae of ${profile.name}.`,
};

export default function CvPage() {
  return (
    <article className="cv mx-auto max-w-[210mm] bg-paper px-8 py-10 text-[13px] leading-relaxed shadow-sm print:p-0 print:shadow-none my-8 print:my-0">
      <style>{`@media print { @page { size: A4; margin: 14mm; } }`}</style>
      <header className="flex items-start justify-between gap-6 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="text-muted">{profile.title}</p>
        </div>
        <p className="text-right font-mono text-xs text-muted">
          {profile.email}
          <br />
          {profile.siteUrl.replace("https://", "")}
          <br />
          linkedin.com/in/fftulu
        </p>
      </header>

      <p className="mt-5">{profile.summary}</p>

      <h2 className="mt-7 mb-3 font-mono text-xs uppercase tracking-wider text-accent">Experience</h2>
      <div className="space-y-5">
        {roles.map((r) => (
          <section key={r.title} className="break-inside-avoid">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-semibold">{r.title}</h3>
              <span className="shrink-0 font-mono text-xs text-muted">{r.start ? `${r.start} – ${r.end}` : `until ${r.end}`}</span>
            </div>
            <p className="text-muted">
              {r.company} · {r.team}
            </p>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
              {r.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2 print:grid-cols-2">
        <section className="break-inside-avoid">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Certifications</h2>
          <ul className="space-y-0.5">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <h2 className="mt-5 mb-2 font-mono text-xs uppercase tracking-wider text-accent">Education</h2>
          <p>
            {profile.education.school} · {profile.education.degree} · {profile.education.year}
          </p>
          <h2 className="mt-5 mb-2 font-mono text-xs uppercase tracking-wider text-accent">Languages</h2>
          <p>{languages.map((l) => `${l.name} (${l.level})`).join(" · ")}</p>
        </section>
        <section className="break-inside-avoid">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Toolkit</h2>
          <dl className="space-y-1">
            {toolkit
              .filter((t) => t.key !== "languages")
              .map((t) => (
                <div key={t.key}>
                  <dt className="inline font-mono text-xs text-muted">{t.key}: </dt>
                  <dd className="inline">{t.values.join(", ")}</dd>
                </div>
              ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
