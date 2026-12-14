"use client";

import { useRef, useState } from "react";
import { projects } from "@/content/projects";
import { Chevron, Section, Tags } from "./Section";

export function Projects() {
  const card = useRef<HTMLDivElement>(null);
  const [mono, setMono] = useState<string | null>(null);

  // Cursor-following monogram card; desktop pointer only, hidden from assistive tech.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    card.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 40}px)`;
  };

  return (
    <Section id="projects" aside={`${projects.length} projects · newest first`}>
      <ol className="border-t border-line" onPointerMove={onMove} onPointerLeave={() => setMono(null)}>
        {projects.map((p) => (
          <li key={p.title} className="border-b border-line" onPointerEnter={(e) => e.pointerType === "mouse" && setMono(p.monogram)}>
            <details>
              <summary className="flex items-center gap-4 py-4 transition-colors hover:text-accent">
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-paper font-mono text-xs font-medium text-ink"
                >
                  {p.monogram}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{p.title}</span>
                  <span className="block truncate text-sm text-muted">{p.company}</span>
                </span>
                <Chevron />
              </summary>
              <div className="space-y-4 pb-6 pl-13">
                <p className="font-mono text-xs text-muted">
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
      <div
        ref={card}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-20 hidden size-24 place-items-center rounded-2xl bg-accent font-mono text-3xl font-semibold text-white shadow-xl transition-opacity duration-200 [@media(hover:hover)]:grid motion-reduce:hidden ${
          mono ? "opacity-100" : "opacity-0"
        }`}
      >
        {mono}
      </div>
    </Section>
  );
}
