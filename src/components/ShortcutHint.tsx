"use client";

import { downloadCv } from "./download-cv";

export const openCommandMenu = () => window.dispatchEvent(new Event("open-command-menu"));

/** Looks like a keyboard key. */
const key = "rounded border border-b-2 border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink";

/** Sidebar download button; it names the R shortcut and also works by click or tap. */
export function DownloadHint() {
  return (
    <button
      type="button"
      onClick={downloadCv}
      aria-label="Download Resume (PDF), shortcut R"
      className="flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-accent/40 bg-accent-soft px-3 text-sm font-medium text-accent transition-colors hover:border-accent"
    >
      Press <kbd className={key}>R</kbd> to download Resume
    </button>
  );
}

const hint = "text-xs text-muted transition-colors hover:text-accent";

/** Quiet hints under the name; both double as buttons for touch devices. */
export function ShortcutHint() {
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
      <button type="button" onClick={downloadCv} className={hint} aria-label="Download Resume (PDF), shortcut R">
        Press <kbd className={key}>R</kbd> to download Resume
      </button>
      <span className="text-xs text-muted" aria-hidden="true">·</span>
      <button type="button" onClick={openCommandMenu} className={hint} aria-label="Open command menu (Ctrl+K)">
        <kbd className={key}>⌘K / Ctrl K</kbd> for everything
      </button>
    </p>
  );
}
