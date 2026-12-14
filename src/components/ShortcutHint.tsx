"use client";

import { downloadCv } from "./download-cv";
import { openCommandMenu } from "./Sidebar";

const key = "rounded border border-line px-1.5 py-0.5 text-ink transition-colors hover:border-accent hover:text-accent";

/** The shortcut hints double as buttons, so they also work on touch devices. */
export function ShortcutHint() {
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-xs text-muted">
      Press
      <button type="button" onClick={downloadCv} className={key} aria-label="Download CV (R)">
        R
      </button>
      for résumé ·
      <button type="button" onClick={openCommandMenu} className={key} aria-label="Open command menu (Ctrl+K)">
        ⌘K / Ctrl K
      </button>
      for everything
    </p>
  );
}
