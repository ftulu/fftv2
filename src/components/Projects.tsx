"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { projects, type Project } from "@/content/projects";
import { Chevron, Section, Tags } from "./Section";

/** Company logo when there is one, otherwise the two-letter monogram. */
function Mark({ p, size }: { p: Project; size: "sm" | "lg" }) {
  const box = size === "sm" ? "size-9 rounded-md p-1.5" : "size-24 rounded-2xl p-4 shadow-xl animate-pop [--pop-from:0.92]";
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center border border-line bg-white ${box}`}>
      {p.logo ? (
        <Image src={p.logo} alt="" width={64} height={64} unoptimized className={`object-contain ${size === "sm" ? "size-6" : "size-16"}`} />
      ) : (
        <span className={`font-semibold text-ink ${size === "sm" ? "text-xs" : "text-3xl"}`}>{p.monogram}</span>
      )}
    </span>
  );
}

export function Projects() {
  const card = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Project | null>(null);

  // Cursor-following logo card; desktop pointer only, hidden from assistive tech.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    card.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 40}px)`;
  };

  return (
    <>
      <Section id="projects" aside={`${projects.length} projects · newest first`}>
        <ol className="rows border-t border-line" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          {projects.map((p) => (
            <li key={p.title} className="border-b border-line" onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p)}>
              <details>
                <summary className="flex items-center gap-4 py-4">
                  <Mark p={p} size="sm" />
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
      {/* outside Section: its reveal transform would become the containing block of this fixed card */}
      <div
        ref={card}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-20 hidden transition-opacity duration-200 [@media(hover:hover)]:block motion-reduce:hidden ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {hovered && <Mark p={hovered} size="lg" />}
      </div>
    </>
  );
}
