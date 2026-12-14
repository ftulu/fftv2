import type { ReadingYear } from "../content/reading.ts";
import type { Film } from "./letterboxd.ts";

export const LETTERBOXD_FROM = 2026;

/** Adds Letterboxd diary films (watched in LETTERBOXD_FROM or later) to the hand-kept years, newest year first. */
export function mergeReading(hand: ReadingYear[], films: Film[]): ReadingYear[] {
  const byYear = new Map(hand.map((y) => [y.year, { ...y, films: [...y.films] }]));
  for (const f of films) {
    const year = Number(f.watched.slice(0, 4));
    if (year < LETTERBOXD_FROM) continue;
    const y = byYear.get(year) ?? { year, films: [], series: [], books: [] };
    if (!y.films.some((m) => m.title === f.title)) y.films.push({ title: f.title, href: f.href });
    byYear.set(year, y);
  }
  return [...byYear.values()].sort((a, b) => b.year - a.year);
}
