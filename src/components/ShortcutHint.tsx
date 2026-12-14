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

const hint = "text-xs text-muted transition-colors hover:text-accent";
const key = "rounded border border-line px-1.5 py-0.5";

/** Quiet hints under the name; both double as buttons for touch devices. */
export function ShortcutHint() {
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
      <button type="button" onClick={downloadCv} className={hint} aria-label="Download résumé (PDF), shortcut R">
        Press <kbd className={key}>R</kbd> to download résumé
      </button>
      <span className="text-xs text-muted" aria-hidden="true">·</span>
      <button type="button" onClick={openCommandMenu} className={hint} aria-label="Open command menu (Ctrl+K)">
        <kbd className={key}>⌘K / Ctrl K</kbd> for everything
      </button>
    </p>
  );
}
