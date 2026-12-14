import { profile, socials } from "@/content/profile";

export function Footer() {
  return (
    <footer className="no-print mt-10 flex flex-col gap-6 border-t border-line py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p className="font-medium text-ink">{profile.name}</p>
        <p className="font-mono text-xs">Govern · Resolve · Improve — {profile.location}</p>
      </div>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="hover:text-accent">
              {s.label}
            </a>
          </li>
        ))}
        <li>
          <a href={profile.cvPdf} download={profile.cvDownloadName} className="font-medium text-accent">
            Résumé (PDF)
          </a>
        </li>
      </ul>
    </footer>
  );
}
