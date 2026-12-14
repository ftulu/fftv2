import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { readingYears } from "@/content/reading";
import { offShiftPicks, photos } from "@/content/hobbies";
import { fetchSpotifyTrack } from "@/lib/spotify";
import { fetchLetterboxdFilms } from "@/lib/letterboxd";
import { fetchGithubContributions } from "@/lib/github";
import { mergeReading } from "@/lib/merge-reading";
import { ReadingList } from "./ReadingList";
import { Section } from "./Section";

// Every API call is cached and swallows errors: a missing key or a failing API hides its card.
async function getTrack() {
  "use cache";
  cacheLife("minutes");
  return fetchSpotifyTrack().catch(() => null);
}
async function getFilms() {
  "use cache";
  cacheLife("hours");
  return fetchLetterboxdFilms().catch(() => []);
}
async function getContributions() {
  "use cache";
  cacheLife("hours");
  return fetchGithubContributions().catch(() => null);
}

export async function Reading() {
  const years = mergeReading(readingYears, await getFilms());
  return (
    <Section id="reading" aside="films · series · books">
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted">
        What I&apos;ve been watching and reading, by year. Films from 2026 on sync from my Letterboxd diary.
      </p>
      <ReadingList years={years} />
    </Section>
  );
}

async function SpotifyCard() {
  const t = await getTrack();
  if (!t) return null;
  return (
    <a
      href={t.url}
      target="_blank"
      rel="noopener"
      className="flex items-center gap-4 rounded-xl border border-line bg-paper p-4 transition-colors hover:border-accent/50"
    >
      {t.cover && <Image src={t.cover} alt="" width={64} height={64} className="size-16 rounded-md" />}
      <span className="min-w-0 space-y-1">
        <span className="flex items-center gap-2 font-mono text-xs text-muted">
          {t.isPlaying && (
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
          )}
          {t.isPlaying ? "Now playing on Spotify" : "Last played on Spotify"}
        </span>
        <span className="block truncate font-medium">{t.title}</span>
        <span className="block truncate text-sm text-muted">{t.artist}</span>
      </span>
    </a>
  );
}

export function OffShift() {
  const strip = offShiftPicks.map((f) => photos.find((p) => p.src.endsWith(`/${f}`))!).filter(Boolean);
  return (
    <Section id="off-shift" aside="when the pager is quiet">
      <div className="space-y-6">
        <SpotifyCard />
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {strip.map((p) => (
            <li key={p.src}>
              <Link href="/hobbies" className="block overflow-hidden rounded-lg">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 640px) 120px, 30vw"
                  className="aspect-square object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/hobbies" className="inline-block text-sm text-accent underline-offset-4 hover:underline">
          See all {photos.length} photos →
        </Link>
        <GithubGrid />
      </div>
    </Section>
  );
}

const LEVELS = ["bg-line", "bg-[#b9dccd]", "bg-[#7fbfa5]", "bg-[#3f9479]", "bg-accent"];
const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4);

/** GitHub contribution grid, shown at the end of Off-shift. */
async function GithubGrid() {
  const c = await getContributions();
  if (!c) return null;
  return (
    <div className="space-y-3">
      <p className="flex items-baseline justify-between gap-4 text-xs text-muted">
        <span className="font-medium text-ink">On GitHub</span>
        <span>{c.total} contributions · last 12 months</span>
      </p>
      <div className="overflow-x-auto">
        <div
          role="img"
          aria-label={`GitHub contribution calendar: ${c.total} contributions in the last year`}
          className="flex w-max gap-[3px]"
        >
          {c.weeks.map((w, i) => (
            // phones only fit ~24 weeks: show the latest ones, not the oldest
            <div key={w[0]?.date} className={`flex-col gap-[3px] ${i < c.weeks.length - 24 ? "hidden sm:flex" : "flex"}`}>
              {w.map((d) => (
                <span key={d.date} title={`${d.count} on ${d.date}`} className={`size-2.5 rounded-[2px] ${LEVELS[level(d.count)]}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <a
        href="https://github.com/ftulu"
        target="_blank"
        rel="noopener"
        className="inline-block text-sm text-accent underline-offset-4 hover:underline"
      >
        github.com/ftulu ↗
      </a>
    </div>
  );
}
