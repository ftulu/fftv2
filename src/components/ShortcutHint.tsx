"use client";

import { downloadCv } from "./download-cv";

export const openCommandMenu = () => window.dispatchEvent(new Event("open-command-menu"));

/** Highlighted "Press R" pill; it is also a button, so it works on touch devices. */
export function DownloadHint({ compact = false }: { compact?: boolean }) {
  return (
    <button
      type="button"
      onClick={downloadCv}
      aria-label="Download résumé (PDF), shortcut R"
      className={`group inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent-soft py-1 pl-1 pr-3.5 font-medium text-accent transition-colors hover:border-accent hover:bg-accent hover:text-white whitespace-nowrap ${compact ? "text-xs" : "text-sm"}`}
    >
      <kbd className="grid size-6 place-items-center rounded-full bg-accent text-xs font-bold text-white transition-colors group-hover:bg-white group-hover:text-accent">
        R
      </kbd>
      Press R to download résumé
    </button>
  );
}

export function ShortcutHint() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <DownloadHint />
      <button
        type="button"
        onClick={openCommandMenu}
        className="text-xs text-muted transition-colors hover:text-accent"
        aria-label="Open command menu (Ctrl+K)"
      >
        <kbd className="rounded border border-line px-1.5 py-0.5">⌘K / Ctrl K</kbd> for everything
      </button>
    </div>
  );
}
