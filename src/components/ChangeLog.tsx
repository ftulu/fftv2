import { roles } from "@/content/experience";
import { Chevron, Section, Tags } from "./Section";

export function ChangeLog() {
  return (
    <Section id="experience">
      <ol className="rows overflow-hidden rounded-xl border border-line bg-paper">
        {roles.map((r) => (
          <li key={r.title} className="border-b border-line last:border-b-0">
            <details>
              <summary className="flex items-start gap-4 px-5 py-4 hover:bg-bone">
                <span className="min-w-0 flex-1">
                  <span className="row-title block font-semibold">{r.title}</span>
                  <span className="block text-xs tabular-nums text-muted sm:hidden">
                    {r.start ? `${r.start} – ${r.end}` : `until ${r.end}`}
                  </span>
                  <span className="block text-sm text-muted">
                    {r.company} · {r.team}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-3 pt-0.5">
                  <span className="hidden text-xs tabular-nums text-muted sm:inline">
                    {r.start ? `${r.start} – ${r.end}` : `until ${r.end}`}
                  </span>
                  <Chevron />
                </span>
              </summary>
              <div className="space-y-4 px-5 pb-5">
                <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-accent">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <Tags items={r.tech} />
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}
