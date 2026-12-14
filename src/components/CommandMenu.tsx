"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { profile, sections, socials } from "@/content/profile";
import { downloadCv } from "./download-cv";

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));

/** ⌘K / Ctrl+K command menu and the global R = download CV shortcut. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      // plain R only: Ctrl/⌘+R must still reload
      if (e.key.toLowerCase() === "r" && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target) && !open) {
        e.preventDefault();
        downloadCv();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-menu", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", onOpen);
    };
  }, [open]);

  const run = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };

  const item =
    "flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm data-[selected=true]:bg-accent-soft data-[selected=true]:text-accent";
  const group = "px-1 py-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted";

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      overlayClassName="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[18vh] z-50 w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-paper shadow-2xl"
    >
      <Command.Input
        placeholder="Type a command or search…"
        className="w-full border-b border-line bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
      />
      <Command.List className="max-h-[50vh] overflow-y-auto p-1">
        <Command.Empty className="px-4 py-6 text-center text-sm text-muted">No results.</Command.Empty>
        <Command.Group heading="Résumé" className={group}>
          <Command.Item className={item} onSelect={run(downloadCv)}>
            Download CV (PDF) <kbd className="font-mono text-xs text-muted">R</kbd>
          </Command.Item>
          <Command.Item className={item} onSelect={run(() => router.push("/cv"))}>
            View CV online
          </Command.Item>
        </Command.Group>
        <Command.Group heading="Go to" className={group}>
          {sections.map((s, i) => (
            <Command.Item key={s.id} className={item} onSelect={run(() => router.push(`/#${s.id}`))}>
              {s.label} <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            </Command.Item>
          ))}
          <Command.Item className={item} onSelect={run(() => router.push("/hobbies"))}>
            Photo gallery
          </Command.Item>
        </Command.Group>
        <Command.Group heading="Contact" className={group}>
          <Command.Item className={item} onSelect={run(() => navigator.clipboard?.writeText(profile.email))}>
            Copy email <span className="font-mono text-xs text-muted">{profile.email}</span>
          </Command.Item>
          {socials
            .filter((s) => s.href.startsWith("http"))
            .map((s) => (
              <Command.Item key={s.label} className={item} onSelect={run(() => window.open(s.href, "_blank", "noopener"))}>
                {s.label}
              </Command.Item>
            ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
