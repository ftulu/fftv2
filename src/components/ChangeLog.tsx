import Image from "next/image";
import { roles, type Role } from "@/content/experience";
import { Chevron, Section, Tags } from "./Section";

function RowHead({ r }: { r: Role }) {
  const dates = r.start ? `${r.start} – ${r.end}` : r.end;
  return (
    <>
      <span className="min-w-0 flex-1">
        <span className="row-title block font-semibold">{r.title}</span>
        <span className="block text-xs tabular-nums text-muted sm:hidden">{dates}</span>
        <span className="block text-sm text-muted">{[r.company, r.team].filter(Boolean).join(" · ")}</span>
      </span>
      {r.logo && (
        // negative margin: the card must not make the row taller
        <span aria-hidden="true" className="-my-1.5 hidden shrink-0 self-center sm:block">
          <span className="grid size-14 scale-90 place-items-center rounded-xl border border-line bg-white opacity-0 shadow-md transition duration-200 group-hover:scale-100 group-hover:opacity-100">
            <Image src={r.logo} alt="" width={64} height={64} unoptimized className="size-9 object-contain" />
          </span>
        </span>
      )}
      <span className="flex shrink-0 items-center gap-3 pt-0.5">
        <span className="hidden text-xs tabular-nums text-muted sm:inline">{dates}</span>
        {/* empty box keeps the dates aligned when there is nothing to open */}
        {r.bullets.length > 0 ? <Chevron /> : <span className="size-3.5" />}
      </span>
    </>
  );
}

export function ChangeLog() {
  return (
    <Section id="experience">
      <ol className="rows overflow-hidden rounded-xl border border-line bg-paper">
        {roles.map((r) => (
          <li key={r.title} className="border-b border-line last:border-b-0">
            {r.bullets.length > 0 ? (
              <details>
                <summary className="group flex items-start gap-4 px-5 py-4 hover:bg-bone">
                  <RowHead r={r} />
                </summary>
                <div className="space-y-4 px-5 pb-5">
                  <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-accent">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {r.tech.length > 0 && <Tags items={r.tech} />}
                </div>
              </details>
            ) : (
              <div className="row-static group flex items-start gap-4 px-5 py-4">
                <RowHead r={r} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
