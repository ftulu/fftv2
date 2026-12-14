import { roles } from "@/content/experience";
import { Chevron, Section, Tags } from "./Section";

export function ChangeLog() {
  return (
    <Section id="experience" aside={`${roles.length} records · change_request`}>
      <ol className="overflow-hidden rounded-xl border border-line bg-paper">
        {roles.map((r) => (
          <li key={r.number} className="border-b border-line last:border-b-0">
            <details className="group">
              <summary className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 px-5 py-4 hover:bg-bone sm:grid-cols-[8.5rem_1fr_auto]">
                <span className="font-mono text-xs text-accent sm:pt-1">{r.number}</span>
                <span className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-1 sm:col-start-2">
                  <span className="block font-medium">{r.title}</span>
                  <span className="block text-sm text-muted">
                    {r.company} · {r.team}
                  </span>
                </span>
                <span className="flex items-center gap-3 justify-self-end sm:col-start-3">
                  <span className="hidden rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent sm:inline">
                    Closed · Successful
                  </span>
                  <Chevron />
                </span>
              </summary>
              <div className="space-y-4 px-5 pb-5 sm:pl-[10.25rem]">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-xs">
                  <dt className="text-muted">State</dt>
                  <dd>Closed · Successful</dd>
                  <dt className="text-muted">Assignment group</dt>
                  <dd>{r.company}</dd>
                  <dt className="text-muted">Planned start / end</dt>
                  <dd>{r.start ? `${r.start} → ${r.end}` : `until ${r.end}`}</dd>
                </dl>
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
