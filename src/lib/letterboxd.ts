// Server-only, no Next imports (also used by scripts/check-apis.ts and the test).
export type Film = { title: string; year?: number; watched: string; href: string };

const field = (item: string, tag: string) => {
  const m = item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m?.[1].trim();
};

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'");

/**
 * Diary films from a Letterboxd RSS feed, newest first, one entry per film (rewatches dropped).
 * shortcut: regex over the fixed Letterboxd fields instead of an XML parser; switch to a parser if the feed format changes.
 */
export function parseLetterboxd(xml: string): Film[] {
  const seen = new Set<string>();
  const films: Film[] = [];
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = field(item, "letterboxd:filmTitle");
    const watched = field(item, "letterboxd:watchedDate");
    if (!title || !watched) continue; // lists and non-diary entries
    const year = Number(field(item, "letterboxd:filmYear")) || undefined;
    const key = `${title}|${year}`;
    if (seen.has(key)) continue;
    seen.add(key);
    films.push({ title: decode(title), year, watched, href: field(item, "link") ?? "" });
  }
  return films.sort((a, b) => b.watched.localeCompare(a.watched));
}

export async function fetchLetterboxdFilms(): Promise<Film[]> {
  const user = process.env.LETTERBOXD_USERNAME;
  if (!user) throw new Error("missing env");
  const res = await fetch(`https://letterboxd.com/${encodeURIComponent(user)}/rss/`, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-rss-reader)" },
  });
  if (!res.ok) throw new Error(`rss ${res.status}`);
  return parseLetterboxd(await res.text());
}
