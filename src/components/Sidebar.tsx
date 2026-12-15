"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile, sections, socials } from "@/content/profile";
import { ResumeLink } from "./ResumeDialog";
import { DownloadHint, openCommandMenu } from "./ShortcutHint";

const pad = (i: number) => String(i + 1).padStart(2, "0");

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: profile.timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono text-xs text-muted tabular-nums">
      Istanbul · {time || "--:--"} GMT+3
    </span>
  );
}

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(sections.findIndex((s) => s.id === e.target.id));
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

function NavList({ active, onPick }: { active: number; onPick?: () => void }) {
  return (
    <ol className="space-y-1">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`/#${s.id}`}
            onClick={onPick}
            aria-current={i === active ? "location" : undefined}
            className={`group relative flex items-baseline gap-3 py-0.5 text-sm transition-colors before:absolute before:-left-4 before:top-1/2 before:h-px before:w-3 before:origin-left before:bg-accent before:transition-transform ${
              i === active ? "text-accent before:scale-x-100" : "text-muted before:scale-x-0 hover:text-ink"
            }`}
          >
            <span className="font-mono text-xs">{pad(i)}</span>
            <span className={i === active ? "font-medium" : ""}>{s.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function Socials() {
  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener" aria-label={s.label}>
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny local svgs */}
            <img src={s.icon} alt="" width={18} height={18} className="opacity-60 transition-opacity hover:opacity-100" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Sidebar() {
  const onHome = usePathname() === "/";
  const active = useActiveSection(onHome);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop */}
      <aside className="no-print sticky top-0 hidden h-dvh w-72 shrink-0 flex-col justify-between border-r border-line px-8 py-10 lg:flex">
        <div className="space-y-8">
          <div className="space-y-2">
            <Link href="/" className="block text-xl font-semibold tracking-tight">
              {profile.name}
            </Link>
            <p className="text-sm text-muted">{profile.title}</p>
            <Clock />
          </div>
          <nav aria-label="Sections">
            <NavList active={onHome ? active : -1} />
          </nav>
        </div>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex gap-2">
              <ResumeLink className="flex h-9 flex-1 items-center justify-center rounded-md bg-accent px-3 text-sm font-medium text-white transition-opacity hover:opacity-90" />
              <button
                type="button"
                onClick={openCommandMenu}
                className="h-9 rounded-md border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                aria-label="Open command menu"
              >
                ⌘K
              </button>
            </div>
            <DownloadHint />
          </div>
          <Socials />
        </div>
      </aside>

      {/* Mobile */}
      <header className="no-print sticky top-0 z-30 border-b border-line bg-bone/90 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-5 py-3">
          <Link href="/" className="font-semibold tracking-tight">
            {profile.name}
          </Link>
          <div className="flex items-center gap-3">
            {onHome && <span className="font-mono text-xs text-accent">{pad(active)}</span>}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="rounded-md border border-line px-2.5 py-1 text-sm"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-nav" aria-label="Sections" className="animate-rise space-y-4 border-t border-line px-5 py-4">
            <NavList active={onHome ? active : -1} onPick={() => setMenuOpen(false)} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ResumeLink className="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white" />
              <Clock />
            </div>
            <DownloadHint />
          </nav>
        )}
      </header>
    </>
  );
}
