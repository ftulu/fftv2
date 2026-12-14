import { sections } from "@/content/profile";

type Id = (typeof sections)[number]["id"];

export function Section({ id, children, aside }: { id: Id; children: React.ReactNode; aside?: React.ReactNode }) {
  const i = sections.findIndex((s) => s.id === id);
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="reveal border-t border-line py-14 first:border-t-0">
      <header className="mb-8 flex items-baseline justify-between gap-4">
        <h2 id={`${id}-h`} className="flex items-baseline gap-3 text-sm font-medium uppercase tracking-[0.14em]">
          <span className="font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
          {sections[i].label}
        </h2>
        {aside && <div className="font-mono text-xs text-muted">{aside}</div>}
      </header>
      {children}
    </section>
  );
}

export function Chevron() {
  return (
    <svg className="chev size-3.5 shrink-0 text-muted transition-transform" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded border border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
