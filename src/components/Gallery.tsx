"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/content/hobbies";

export function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const go = (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length));

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) el.showModal();
    if (index === null && el.open) el.close();
  }, [index]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src}>
            <figure>
              <button onClick={() => setIndex(i)} className="block w-full overflow-hidden rounded-lg" aria-label={`Open: ${p.alt}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
              <figcaption className="mt-2 text-xs leading-snug text-muted">{p.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* Native dialog: Esc closes, focus is trapped by the browser */}
      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        aria-label={current?.alt}
        className="m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 open:animate-pop backdrop:animate-fade backdrop:bg-ink/85"
      >
        {current && (
          <figure className="flex flex-col items-center gap-3">
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="92vw"
              className="max-h-[80dvh] w-auto rounded-lg object-contain"
            />
            <figcaption className="flex w-full items-center justify-between gap-4 text-sm text-bone">
              <button onClick={() => go(-1)} className="rounded border border-white/30 px-3 py-1" aria-label="Previous photo">
                ←
              </button>
              <span className="text-center">
                {current.alt} <span className="font-mono text-xs text-white/60">{index! + 1}/{photos.length}</span>
              </span>
              <span className="flex gap-2">
                <button onClick={() => go(1)} className="rounded border border-white/30 px-3 py-1" aria-label="Next photo">
                  →
                </button>
                <button onClick={() => setIndex(null)} className="rounded border border-white/30 px-3 py-1" aria-label="Close">
                  ✕
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
