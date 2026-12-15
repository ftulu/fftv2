"use client";

import { useState } from "react";
import type { MediaItem, ReadingYear } from "@/content/reading";
import { Chevron } from "./Section";

const KINDS = ["all", "films", "series", "books"] as const;
type Kind = (typeof KINDS)[number];

function Items({ items }: { items: MediaItem[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
      {items.map((m) => (
        <li key={m.title}>
          {m.href ? (
            <a href={m.href} target="_blank" rel="noopener" className="hover:text-accent hover:underline underline-offset-4">
              {m.title}
            </a>
          ) : (
            m.title
          )}
        </li>
      ))}
    </ul>
  );
}

export function ReadingList({ years }: { years: ReadingYear[] }) {
  const [kind, setKind] = useState<Kind>("all");
  const kinds: Exclude<Kind, "all">[] = kind === "all" ? ["films", "series", "books"] : [kind];

  return (
    <div>
      <div role="group" aria-label="Filter" className="mb-6 flex flex-wrap gap-1.5">
        {KINDS.map((k) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={`rounded-full border px-3 py-1 text-sm capitalize transition-colors ${
              kind === k ? "border-accent bg-accent text-white" : "border-line text-muted hover:text-ink"
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="rows border-t border-line">
        {years.map((y, i) => {
          const total = kinds.reduce((n, k) => n + y[k].length, 0);
          if (!total) return null;
          return (
            <details key={y.year} open={i === 0} className="border-b border-line">
              <summary className="flex items-center gap-4 py-3.5">
                <span className="row-title font-mono text-sm font-medium">{y.year}</span>
                <span className="flex-1 font-mono text-xs text-muted">{total} {total === 1 ? "title" : "titles"}</span>
                <Chevron />
              </summary>
              <div className="space-y-5 pb-6">
                {kinds.map(
                  (k) =>
                    y[k].length > 0 && (
                      <div key={k} className="space-y-2">
                        <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{k}</h3>
                        <Items items={y[k]} />
                      </div>
                    ),
                )}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
