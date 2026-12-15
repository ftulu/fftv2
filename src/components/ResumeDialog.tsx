"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { downloadCv } from "./download-cv";

/**
 * Shows the CV PDF over the page. Phones and tablets get the PDF itself:
 * iOS embeds only its first page, Android often nothing.
 */
export function viewResume() {
  const isIos = CSS.supports("-webkit-touch-callout", "none"); // only iOS and iPadOS know it
  if (navigator.pdfViewerEnabled && !isIos && matchMedia("(min-width: 1024px)").matches) {
    window.dispatchEvent(new Event("open-resume"));
  } else {
    window.location.assign(profile.cvPdf);
  }
}

/** A real link, so it also works without JS and with middle click. */
export function ResumeLink({ className }: { className?: string }) {
  return (
    <a
      href={profile.cvPdf}
      className={className}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        viewResume();
      }}
    >
      View Resume
    </a>
  );
}

export function ResumeDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener("open-resume", onOpen);
    return () => window.removeEventListener("open-resume", onOpen);
  }, []);

  const close = () => dialog.current?.close();
  const button = "rounded-md border border-line px-3 py-1.5 text-sm hover:border-accent hover:text-accent";

  return (
    // Native dialog: Esc closes, focus is trapped by the browser
    <dialog
      ref={dialog}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="resume-h"
      className="m-auto h-[92dvh] w-[92vw] max-w-4xl overflow-hidden rounded-xl border border-line bg-paper p-0 text-ink shadow-2xl open:animate-pop backdrop:animate-fade backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
          <h2 id="resume-h" className="text-sm font-semibold">
            Resume
          </h2>
          <div className="flex gap-2">
            <button type="button" onClick={downloadCv} className={button}>
              Download
            </button>
            <button type="button" onClick={close} className={button} aria-label="Close Resume">
              ✕
            </button>
          </div>
        </div>
        {/* loaded only while open; the bar above replaces the viewer's own toolbar */}
        {open && <iframe src={`${profile.cvPdf}#toolbar=0&navpanes=0&view=FitH`} title={`Resume of ${profile.name}`} className="w-full flex-1" />}
      </div>
    </dialog>
  );
}
