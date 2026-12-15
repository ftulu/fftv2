import Image from "next/image";
import { projects, type Project } from "@/content/projects";
import { Chevron, Section, Tags } from "./Section";

/** Company logo when there is one, otherwise the two-letter monogram. */
function Mark({ p }: { p: Project }) {
  return (
    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-white p-1.5">
      {p.logo ? (
        <Image src={p.logo} alt="" width={64} height={64} unoptimized className="size-6 object-contain" />
      ) : (
        <span className="text-xs font-semibold text-ink">{p.monogram}</span>
      )}
    </span>
  );
}

export function Projects() {
  return (
    <Section id="projects" aside={`${projects.length} projects · newest first`}>
      <ol className="rows border-t border-line">
        {projects.map((p) => (
          <li key={p.title} className="border-b border-line">
            <details>
              <summary className="flex items-center gap-4 py-4">
                <Mark p={p} />
                <span className="min-w-0 flex-1">
                  <span className="row-title block font-semibold">{p.title}</span>
                  <span className="block truncate text-sm text-muted">{p.company}</span>
                </span>
                <Chevron />
              </summary>
              <div className="space-y-4 pb-6 pl-13">
                <p className="text-xs text-muted">
                  {p.role}
                  {p.collab && <> · {p.collab}</>}
                </p>
                {p.body.map((t) => (
                  <p key={t} className="max-w-2xl text-sm leading-relaxed">
                    {t}
                  </p>
                ))}
                {p.links && (
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {p.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener" className="text-accent underline-offset-4 hover:underline">
                          {l.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                <Tags items={p.tags} />
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}
